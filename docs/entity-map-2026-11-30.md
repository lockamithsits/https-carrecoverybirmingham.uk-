# Entity Map — Car Recovery Birmingham
Date: 2026-11-30. Branch: `gsc/semantic-entity-pass`. Method: Leicester semantic playbook (foundation → per-page briefs → link map), adapted to this site. No Leicester content copied — separate brand, zero shared copy.

## 1. Core business entity (verified facts only)

| Attribute | Value |
|---|---|
| Business name | Car Recovery Birmingham |
| Website | https://carrecoverybirmingham.uk (apex canonical) |
| Phone | +44 7725 943641 (short form 07725 943641) — shared with IM Logistics / Manchester Breakdown Recovery / Breakdown Recovery Stockport; separate brands, never named on site |
| Opening hours | Open 24 hours, every day (nights, weekends, bank holidays) |
| Contact model | Phone only — no form, no account, no WhatsApp, no online booking |
| Street address / email / GBP / reviews / prices / response times / technician | NONE on file — gated, never invented |
| Prices | "Call for a fixed quote" — no £ figures anywhere |

## 2. Entity universe

### Service entities (the 10 services)
- Breakdown recovery — car that has stopped and cannot be driven; fault, flat battery, burst tyre, warning light
- Flatbed and wheel-lift towing — flatbed (whole vehicle off the road), wheel-lift (one end raised, other end rolls), recovery truck, tow service
- Accident recovery — collision damage, broken wheel, damaged bumper, leaking fluid, door that will not close; road cleared
- Jump start — flat battery, jump leads, jump pack, 12-volt battery, starter motor, alternator, battery warning light
- Tyre change — puncture, flat tyre, damaged tyre, spare wheel, space-saver spare, wheel damage, tyre size
- Fuel delivery — empty tank, petrol, diesel, wrong fuel (petrol in a diesel car, diesel in a petrol car), fuel to reach a petrol station
- Vehicle lockout — roadside entry assistance ONLY; flat car battery, central locking failure, broken door handle; key work is the locksmith business and is never mentioned
- Motorway recovery — M6, M5, M42, M54; emergency area, hard shoulder, smart motorway, junction number, direction of travel
- Vehicle transport — car that cannot be driven (no MOT, bought car, project car), two addresses, pick-up and drop-off
- Scrap and non-runner collection — scrap car, non-runner, failed MOT, seized engine, car that has stood too long, keys missing

### Vehicle entities
- Car (make, model, colour, registration) · van (small van, larger van, loaded van, electric/hybrid van) · motorbike (make, model, dropped/fallen over, upright loading) · 4x4 (heavier, taller, stuck off the road, winch) · electric vehicle / hybrid vehicle (high-voltage battery, never jump started like a petrol car, different handling) · 4x4, scooter (named on lockout page via motorbike family — keep to motorbike)

### Location entities (11 areas + roads)
- Birmingham (home city, city centre, outer districts) · Solihull (M42 j4–6, Birmingham Airport, NEC, A41 Warwick Road, A34 Stratford Road, Touchwood, station) · Sutton Coldfield (Sutton Park, A5127 Lichfield Road, A453, M6 Toll, Four Oaks, station) · Edgbaston (cricket ground, University of Birmingham, Bristol Road A38, Queen Elizabeth Hospital, Botanical Gardens, Westbourne Road) · Erdington (High Street, A5127 Lichfield Road, M6 j5, Gravelly Hill Interchange / Spaghetti Junction j6, A38(M), Fort Shopping Park, station) · Handsworth (Soho Road, A41, Handsworth Park, Soho Loop canal, Perry Barr, A34) · Smethwick (M5 j1, A457 Dudley Road, Galton Bridge, station, High Street) · Dudley (Black Country, Dudley Castle, Dudley Zoo, A461, M5 j2, Dudley Port station) · Walsall (M6 j7 and j9, A34, town centre market, shopping centres, station, leather trade) · Wolverhampton (M6 j10, 10a, 11, M54 from j10a, A41, A449, Molineux Stadium, station) · West Bromwich (M5 j1, A41, The Hawthorns, town centre, High Street, Midland Metro)
- Motorways: M6, M5, M42, M54 · A-roads: A38, A38(M), A41, A34, A45 (not named on site — do not add), A461, A457, A449, A5127, A453 · Places: car park, side street, driveway, petrol station, garage, home

### Situation / problem entities
- Breakdown (fault, warning light, overheating, car will not start, car will not move, car stuck, wheel will not turn, soft verge) · accident / collision (damage, blocked road, 999) · flat battery (lights left on, left standing, cold weather, old battery) · flat tyre / puncture · empty tank · wrong fuel · locked out · no MOT · keys missing · car at end of life

### Related / supporting entities
- Roadside assistance · recovery operator / recovery driver · recovery vehicle / recovery truck · flatbed truck · jump leads / jump pack · hazard lights · warning triangle (45 metres, not on motorways) · emergency area · barrier · 999 (emergency) · Highway Code rules 274–287 · insurance details / insurer / policy · garage · police (report within 24 hours) · fixed quote (on the phone, before agreeing)

## 3. Per-page entity sets (32 content pages)

| Page | Target queries | Entity set (attributes + relationships) |
|---|---|---|
| / | car recovery birmingham, car recovery birmingham uk, 24/7, reliable, vehicle recovery, recovery birmingham, car recovery in birmingham, emergency vehicle recovery, recovery companies, car stuck | All 10 services; all 11 areas; all vehicle types; motorways M6/M5/M42/M54; situations (breakdown, accident, stuck); process (call → tell us where → arrange); 24 hours; fixed quote; roadside assistance; recovery truck |
| /about/ | about, car recovery company birmingham | Business entity; 10 services; 11 areas; vehicles; process; phone-only model; 24 hours; fixed quote |
| /contact/ | contact, car recovery birmingham phone | Phone; hours; what to tell us (location, make/model/colour, what happened, destination); areas; no form; no street address; situations (breakdown, accident, flat battery, flat tyre, out of fuel, locked out) |
| /services/ | recovery services near me, car recovery services birmingham | All 10 services grouped (emergency / cannot move / roadside / end of life); near-me intent; guides; areas |
| /areas-we-cover/ | areas, car recovery near me | 11 areas; Birmingham home city; motorways M6/M5/M42; near-me intent; recovery truck; motorway recovery |
| /services/breakdown-recovery/ | car recovery breakdown, car stuck recovery birmingham | Breakdown; stuck car (wheel will not turn, soft verge, will not move); flat battery; burst tyre; warning light; vehicles (car, van, motorbike, EV/hybrid); car park; towing; jump start; tyre change; fuel delivery |
| /services/flatbed-wheel-lift-towing/ | tow service, birmingham recovery truck service, birmingham towing service, recovery trucks near me | Flatbed; wheel-lift; recovery truck; tow service; damaged wheels; car that will not start; EV/hybrid; non-runner; vans; motorbikes; destination (garage, home) |
| /services/accident-recovery/ | emergency vehicle recovery, accident recovery birmingham | Accident; collision; damage (wheel, bumper, fluid, door); 999; road blocked; flatbed; destination (garage, home); after-accident guide; vehicles (car, van, motorbike, EV/hybrid) |
| /services/jump-start/ | jump start birmingham, flat battery | Flat battery; jump leads; jump pack; 12-volt; starter; alternator; battery warning light; clicking sound; lights left on; cold weather; old battery; vehicles; jump-start guide |
| /services/tyre-change/ | tyre change birmingham, puncture | Puncture; flat tyre; damaged tyre; spare wheel; space-saver; wheel damage; tyre size; motorway; recovery instead; vehicles |
| /services/fuel-delivery/ | fuel delivery birmingham, out of fuel | Empty tank; petrol; diesel; wrong fuel; petrol station; fuel light; vehicles (car, van, motorbike); petrol-in-diesel guide |
| /services/lockout/ | lockout birmingham, locked out of car | Locked out; flat car battery; central locking; broken door handle; roadside entry; home / work / roadside locations; vehicles; recovery instead (if car will not start) |
| /services/motorway-recovery/ | motorway recovery birmingham, M6 recovery | M6, M5, M42, M54; smart motorway; emergency area; hard shoulder; hazard lights; barrier; junction number; direction of travel; 999; vehicles; safety guide; area pages with motorway junctions |
| /services/vehicle-transport/ | vehicle recovery birmingham, vehicle transport birmingham | Vehicle transport; no MOT; bought car; project car; two addresses; rolls / steering / keys; garage / home; vans; motorbikes; EV/hybrid; flatbed |
| /services/scrap-non-runner-collection/ | scrap car collection birmingham, non-runner | Scrap car; non-runner; failed MOT; seized engine; stood too long; damage vs repair cost; rolls; keys; driveway; collection truck; vehicles |
| /van-recovery-birmingham/ | van recovery service, van recovery birmingham | Van; loaded van; van will not start; flat battery; flat tyre; accident; winch; rolls; make/model; EV/hybrid van; garage/home; motorways; town centres |
| /motorcycle-and-4x4-recovery/ | motorcycle recovery birmingham, 4x4 recovery | Motorbike; upright loading; dropped/fallen over; helmet; 4x4; heavier/taller; stuck off road; winch; EV/hybrid; make/model; rolls/steers |
| /areas/solihull/ | car recovery solihull | Solihull; M42 j4–6; Birmingham Airport; NEC; A41; A34; Touchwood; station; town centre; motorway recovery; breakdown recovery |
| /areas/sutton-coldfield/ | car recovery sutton coldfield | Sutton Coldfield; Sutton Park; A5127; A453; M6 Toll; Four Oaks; station; town centre; towing; breakdown recovery |
| /areas/edgbaston/ | car recovery edgbaston | Edgbaston; cricket ground; university; Bristol Road A38; Queen Elizabeth Hospital; Botanical Gardens; accident recovery; breakdown recovery |
| /areas/erdington/ | car recovery erdington | Erdington; High Street; A5127; M6 j5; Spaghetti Junction j6; A38(M); Fort Shopping Park; station; motorway recovery; jump start |
| /areas/handsworth/ | car recovery handsworth | Handsworth; Soho Road; A41; Handsworth Park; Soho Loop; Perry Barr; A34; tyre change; breakdown recovery |
| /areas/smethwick/ | car recovery smethwick | Smethwick; M5 j1; A457; Galton Bridge; station; High Street; fuel delivery; motorway recovery |
| /areas/dudley/ | breakdown recovery dudley, car recovery dudley | Dudley; Black Country; Dudley Castle; Dudley Zoo; A461; M5 j2; Dudley Port station; breakdown recovery; motorway recovery |
| /areas/walsall/ | breakdown recovery walsall, car recovery walsall | Walsall; M6 j7, j9; A34; town centre market; station; leather trade; breakdown recovery; motorway recovery |
| /areas/wolverhampton/ | recovery truck wolverhampton, car recovery wolverhampton | Wolverhampton; M6 j10, 10a, 11; M54; A41; A449; Molineux; station; recovery truck; towing; vehicle transport |
| /areas/west-bromwich/ | car recovery west bromwich | West Bromwich; M5 j1; A41; The Hawthorns; town centre; High Street; Midland Metro; scrap collection; breakdown recovery |
| /breakdown-safety-guide/ | what to do if car breaks down, breakdown safety | Motorway vs city breakdown; emergency area; hard shoulder; hazard lights; barrier; warning triangle 45m; 999; Highway Code 274–287; children and pets; phone; checklist |
| /how-to-jump-start-a-car/ | how to jump start a car | Jump leads; red/black leads; positive/negative terminals; 12-volt; jump pack; starter; alternator; EV high-voltage warning; wet weather; HowTo steps |
| /how-to-prepare-for-safe-recovery/ | prepare for car recovery, what to do while waiting | Details ready (location, make/model/colour, what happened, destination); while waiting; when the vehicle arrives; rolls/steering/keys; belongings; children and pets |
| /petrol-in-a-diesel-car/ | petrol in diesel car, wrong fuel | Petrol in diesel; diesel in petrol; do not start; tank drain; garage; engine damage; fuel delivery vs recovery |
| /what-to-do-after-a-car-accident/ | what to do after a car accident | Scene safety; 999; exchange details (name, address, registration, insurance); photos; witnesses; police within 24 hours; Highway Code 274–287; recovery; belongings |

## 4. Relationships (how entities connect — the semantic web)

- Breakdown → breakdown recovery → flatbed/wheel-lift towing (if the car cannot be driven) → garage or home
- Flat battery → jump start (fix) → breakdown recovery (if it will not hold a charge)
- Puncture → tyre change (if a spare exists) → breakdown recovery (if no spare / wheel damaged)
- Empty tank → fuel delivery (fix) → recovery (if wrong fuel went in)
- Wrong fuel → recovery to a garage (tank drain) — never fuel delivery
- Accident → 999 (if hurt) → accident recovery → garage or home
- Locked out → lockout help (roadside entry) → recovery (if the car still will not start)
- Motorway breakdown → emergency area / hard shoulder → motorway recovery → area page for that junction's town
- No MOT / bought car / project car → vehicle transport (not recovery)
- End of life / non-runner → scrap collection (not recovery)
- Every service → the 11 areas; every area → the services that fit its roads (motorway areas → motorway recovery; town centres → breakdown, lockout, tyre change)
- Every guide → its service page; every service page → its guide

## 5. Entities NOT on this site (gated — never add)

- Prices / £ figures / "cheap" · response times / arrival times · reviews / ratings / GBP · street address / postcode districts (do not guess) · technician / owner names · email · GTM · video · competitor names (Jackson Recovery) · Chipping Norton (out of scope) · "engineering breakdown company" · key replacement / programming / fob work (locksmith business) · "best / fastest / guaranteed / damage-free" claims
