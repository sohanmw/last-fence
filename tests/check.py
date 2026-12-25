"""Balance and scavenging checks for Last Fence: Settlement.

Runs the game headless with simulated players, so a change that makes the
camp trivially easy or impossible fails the build.
Usage: python3 tests/check.py [base_url]   (default http://localhost:8000)
"""
import asyncio, statistics, sys
from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8000'

PLAY = '''(smart) => {
  const s = __s; s.start(s.freshState());
  const plan = ['bench','tower','shack','farm','well','clinic','tower','farm','shack','well','scrap','tower','farm','shack','well','farm','tower'];
  let pi = 0, day = 1;
  while (day <= 25) {
    const S = s.S; day = S.day;
    if (smart) {
      const has = t => S.buildings.some(b => b.type == t && b.done >= 1);
      const want = ['farm','water','build','guard','guard', has('bench') ? 'craft' : 'wood','wood','scrap','farm','water','guard', has('clinic') ? 'medic' : 'guard','farm','water','guard','wood','farm','water','guard','guard'];
      S.people.forEach((p, i) => p.job = want[i % want.length]);
      if (pi < plan.length) { if (s.build(plan[pi])) pi++; }
      else if (S.size < 3) s.expand();
    }
    for (let n = 0; n < 100 && !s.asking && s.S === S; n++) s.step(.05);
    if (s.asking) { if (!S.people.length) return day; s.answer(0); }
  }
  return 25;
}'''

TRIP = '''() => {
  const s = __s; s.start(s.freshState());
  const names = s.S.people.filter(p => p.job != 'guard').map(p => p.name);
  const who = names[0];
  s.sendTrip(who, 'farm');
  const away = s.S.people.find(p => p.name == who).away;
  const trips = s.S.trips.length;
  for (let n = 0; n < 4000 && !s.asking; n++) s.step(.05);
  const p = s.S.people.find(q => q.name == who);
  return {away, trips, returned: p ? p.away : null, tripsAfter: s.S.trips.length, alive: !!p};
}'''

async def main():
    failures = []
    async with async_playwright() as pw:
        b = await pw.chromium.launch(args=['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--no-sandbox'])
        pg = await b.new_page(viewport={'width': 600, 'height': 600})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(BASE + '/settlement.html')
        await pg.wait_for_function('window.__s', timeout=120000)
        await pg.evaluate('__s.stop()')
        await pg.wait_for_timeout(1000)

        idle = [await pg.evaluate(PLAY, False) for _ in range(3)]
        smart = [await pg.evaluate(PLAY, True) for _ in range(3)]
        print('idle camp, day reached:', idle)
        print('simulated good play, day reached:', smart)
        if statistics.median(idle) > 8:
            failures.append('idle camp survives too long (median %s)' % statistics.median(idle))
        if statistics.median(smart) < 10:
            failures.append('good play dies too early (median %s)' % statistics.median(smart))

        t = await pg.evaluate(TRIP)
        print('scavenge run:', t)
        if t['away'] != 'farm' or t['trips'] != 1:
            failures.append('send to scavenge did not register')
        if t['tripsAfter'] != 0:
            failures.append('scavenge run did not resolve at dawn')
        if errs:
            failures.append('page errors: ' + '; '.join(errs[:3]))
        await b.close()
    if failures:
        print('FAILED:\n - ' + '\n - '.join(failures)); sys.exit(1)
    print('all checks passed')

asyncio.run(main())
