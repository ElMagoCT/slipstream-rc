# Slipstream RC

[Play in your browser](https://elmagoct.github.io/slipstream-rc/) · [Download Windows x64](https://github.com/ElMagoCT/slipstream-rc/releases/latest/download/Slipstream-RC-Windows.zip)

Drive around Alpine Park, Amber Cove, Red Quarry or North Reach. Crawl Hall 02 adds an indoor land course. Custom land vehicles and the Vector boat have three sizes and four power setups. Choose Free drive for practice drills and ramps or Time trial for timed gates, split times and ghosts.

On Windows, extract the whole ZIP and run **Slipstream RC.exe** from its folder. The desktop build works offline. The browser build needs WebGL 2 and a keyboard or controller. Progress stays local to each browser or desktop profile.

## First session

Start with a 2S buggy and press V to watch it from a stationary position. Drive away, turn and bring it back. Switch to the truck to practice gradual launches. A sudden throttle input can lift its front wheels. Ease off to bring them down. Choose the crawler in Free drive to start at the rock trail. The orange marks on the map show ramps. A boat that runs onto the shore can usually reverse back into deeper water.

| Action | Keyboard | Xbox mapping |
| --- | --- | --- |
| Drive and steer | WASD or arrows | Triggers and left stick |
| Handbrake | Space | A |
| Brake, release and press again for reverse | S or down arrow | Left trigger twice |
| Low gear | L | Left bumper |
| Fine throttle and steering | Hold Shift | Use proportional input |
| Start outdoor rock trail in Free drive | P | |
| Camera | C | Y |
| Zoom | Scroll or + and − | D-pad up and down |
| Reset zoom | 0 | |
| Place driver stand | V | |
| Recover in Free drive | F | B |
| Restart | R | X |
| Pause | Esc | Menu |

Zoom is remembered separately for each camera. In Time trial, recovery restarts the run. Alpine Park and Amber Cove have pace ghosts recorded with a 3S truck or the original Vector. The other courses use your personal ghost after your first lap. Records are separate for each park, vehicle, size and power setup.

## Precision driving

**Pause → Replay** shows the last 30 seconds without changing your live position. Use Space to play or pause, the arrow keys to step through the run, C to switch camera and Esc to return. The three traces show throttle, steering and estimated slip. A replay stays in memory until the next restart.

**Garage → Compare runs** runs the stock and current setups through the same simulated launch, braking and cornering tests. The launch lasts 12 seconds. The braking test starts from a common speed for each vehicle, capped at 36 km/h. The turn lasts two seconds with 45% steering and 38% throttle. The results describe this simulation only. The straight-line targets for the MT14R, Mini-B and [Blackjack 24 V2](https://www.horizonhobby.com/product/pro-boat-blackjack-24-v2-catamaran-brushless-rtr-heat-wave-visual/PRB08049.html) are based on published speeds. They cannot verify the rest of the handling.

Choose Truck → Brophy · MT14R for the club setup. For a first precision lap, select Crawl Hall 02, Free drive and Chase. Low range engages automatically indoors. Follow the gates over the bridge, rollers, side slopes and rocks. Each contact adds two seconds, with a brief cooldown.

All cars can crawl. Tap L below 5 km/h to change range. Watch the slip indicator on loose ground. Ease off and try a different line if the tires spin. Shift reduces keyboard throttle to 55% and steering to 65%. Garage lets you set front weight bias, added weight and shock damping.

The first negative car input applies the brake. Release to neutral and press again within 0.82 seconds to engage reverse. Under Settings, choose Immediate reverse for one continuous input. Boats keep direct reverse. Fixed driver stand zoom keeps the viewing angle constant as the vehicle moves away.

### Reference cars

| Class | Reference | Wheelbase |
| --- | --- | --- |
| Truck | [Brophy RC Club Jyscend 1/14 4WD on the JIUSI MT14R platform](https://github.com/ElMagoCT/brophy-rc-club/blob/main/car/index.html) | 195 mm |
| Buggy | [Losi Mini-B brushless 2WD](https://www.losi.com/product/losi-1-16-mini-b-2s-2wd-rtr-brushless-buggy-battery-and-charger-included-red/LOS01024T1.html) | 191 mm |
| Crawler | [Axial SCX24 Deadbolt](https://www.axialadventure.com/product/axial-1-24-scx24-deadbolt-4wd-rock-crawler-brushed-rtr/AXI90081.html) | 133.5 mm |

Only the MT14R is listed as a shared club vehicle. These are unofficial approximations using original geometry. Mass distribution, suspension, tire response and performance are estimated.

At speed the cars use a [single-track model](https://optimal-control-ad-personal-repos-bb7de67c51e7f51ec3bda98b62f32.pages.gitlab.lrz.de/explanations/vehicle_dynamics/db/) with separate axle slip angles and a simplified [combined tire force limit](https://openengineering.ca/race-vehicle-dynamics/modules/m02-tires/l3-combined-slip.html). At crawling speeds the steering blends into a wheelbase-based model. The trail surface and tire contacts use the same obstacle heights.

Driver feedback on [stand cameras](https://www.reddit.com/r/rccars/comments/16ssqwc) and [off-throttle steering](https://steamcommunity.com/app/335070/discussions/0/2985287984619691899/) motivated adjustable framing and load-sensitive steering. The [crawler setup discussion](https://naughtyboyrc.com/blogs/news/how-to-set-up-your-rc-crawler-for-maximum-traction) and [boat handling discussion](https://www.intlwaters.com/threads/deep-vee-chine-walking-question.44807/) informed the practice scenarios. These are qualitative references.

The new environments use [Drackenstein Quarry](https://polyhaven.com/a/drackenstein_quarry) and [Radkow Lake](https://polyhaven.com/a/radkow_lake), both CC0 from Poly Haven.

## Boat presets

Bow trim is neutral at 50%. Moving it higher raises the bow on plane. Water chop changes surface shading, pitch and roll input, and simulated propeller thrust. Payload affects acceleration and speed. The water model approximates these effects without solving fluid flow.

Choose Boat, then use the model selector. Each preset remembers its color, tuning, self-righting assist and best laps. Vector keeps the adjustable hull sizes and simulated power choices. Catamarans have a tunnel between the two running surfaces and a flatter cornering response than the V hulls.

In Free drive, press **T** to practice a capsize. With **Self-righting** enabled, release the throttle and let the boat settle. The assist rolls it upright in place, without resetting the lap clock. The assist is a simulator feature. Its operation can differ from the real model. Press F for manual recovery. On shore, back into deeper water first.

| Reference | Length × beam used in game | Assist default |
| --- | --- | --- |
| [Pro Boat Blackjack 24](https://www.horizonhobby.com/on/demandware.static/Sites-horizon-us-Site/Sites-horizon-master/default/Manuals/PRB08007_Manual_EN.pdf#page=4) | 609 × 222.2 mm | Off |
| [Pro Boat Blackjack 24 V2](https://www.horizonhobby.com/on/demandware.static/-/Sites-horizon-master/default/dwf72b32ef/Manuals/PRB08049_MANUAL_MULTI.pdf#page=4) | 603.25 × 213.74 mm | Off |
| [Pro Boat Blackjack 42](https://www.horizonhobby.com/on/demandware.static/-/Sites-horizon-master/default/dw0b733106/Manuals/PRB08043-Manual-EN.pdf#page=3) | 1086 × 387 mm | Off |
| [Pro Boat Recoil 2 18](https://www.horizonhobby.com/on/demandware.static/-/Sites-horizon-master/default/Manuals/PRB08053_Recoil_2_Brushless_RTR_Manual_EN.pdf#page=4) | 454 × 123 mm | On |
| [DEERC DE128](https://store.deerc.com/products/deerc-de128-rc-speed-boat) | 350 × 88 mm, based on listed item dimensions | On |
| [DEERC 2008](https://store.deerc.com/collections/rc-boats) | 356 × 98 mm, estimated beam | On |

The dimensions guide the visual models and contact points. The power profiles, stability thresholds and turning response are estimates. The presets are unofficial and are not endorsed by the manufacturers.

## Transmitters

Select joystick mode on the radio, focus the game and press a controller button. In Radio, select the device and choose Map channels. Record neutral, then hold each requested direction while selecting the prompt. Check both meters before driving. Profiles save by device name. Only controllers exposed by the browser Gamepad API are supported.

## Development

Run **npm run measure** for the reference performance table and response checks across 57 configurations. The automated route tests use scripted steering and throttle. They cover four outdoor circuits on land and water and all six land presets in the hall.

Use Node.js 24 and npm on Windows. Run **npm ci**, then **npm start**. Use **npm test** for motion checks and a desktop smoke test with simulated radio input. **npm run package** builds the Windows folder. **npm run build** refreshes the browser bundle under docs for GitHub Pages.

The motion model runs at 120 Hz. It approximates grip limits, steering response, weight transfer, hull roll, terrain contact and suspension. The vehicle physics, motor response and graphics are original approximations. Their performance has not been measured against physical RC models, and simulated cell counts do not establish battery compatibility with real hardware.

## Credits

[Alps Field](https://polyhaven.com/a/alps_field), [Lakeside Sunrise](https://polyhaven.com/a/lakeside_sunrise), [Gravel](https://polyhaven.com/a/gravel) and [Grass Path 2](https://polyhaven.com/a/grass_path_2) are CC0 assets from Poly Haven. The bundled Barlow fonts use the [SIL Open Font License](docs/font-license.txt). Three.js uses the [MIT license](docs/three-license.txt). The Windows package includes Electron and Chromium notices.
