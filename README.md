# Slipstream RC

[Play in your browser](https://elmagoct.github.io/slipstream-rc/) · [Download Windows x64](https://github.com/ElMagoCT/slipstream-rc/releases/latest/download/Slipstream-RC-Windows.zip)

Drive a trophy truck, buggy, crawler or deep-V boat around Alpine Park and Amber Cove. Each class has three sizes and four simulated power setups from 2S through 6S. Choose Free drive for practice drills and ramps or Time trial for timed gates, split times and ghosts.

On Windows, extract the whole ZIP and run **Slipstream RC.exe** from its folder. The desktop build works offline. The browser build needs WebGL 2 and a keyboard or controller. Progress stays local to each browser or desktop profile.

## First session

Start with a 2S buggy and press V to watch it from a stationary position. Drive away, turn and bring it back. Switch to the truck to practice gradual launches. A sudden throttle input can lift its front wheels. Ease off to bring them down. Choose the crawler in Free drive to start at the rock trail. The orange marks on the map show ramps. A boat that runs onto the shore can usually reverse back into deeper water.

| Action | Keyboard | Xbox mapping |
| --- | --- | --- |
| Drive and steer | WASD or arrows | Triggers and left stick |
| Handbrake | Space | A |
| Camera | C | Y |
| Zoom | Scroll or + and − | D-pad up and down |
| Reset zoom | 0 | |
| Place driver stand | V | |
| Recover in Free drive | F | B |
| Restart | R | X |
| Pause | Esc | Menu |

Zoom is remembered separately for each camera. In Time trial, recovery restarts the run. The pace ghost is a reference lap recorded with a 3S truck or boat. Personal records are separate for each park, vehicle class, size and power setup.

## Transmitters

Select joystick mode on the radio, focus the game and press a controller button. In Radio, select the device and choose Map channels. Record neutral, then hold each requested direction while selecting the prompt. Check both meters before driving. Profiles save by device name. Only controllers exposed by the browser Gamepad API are supported.

## Development

Use Node.js 24 and npm on Windows. Run **npm ci**, then **npm start**. Use **npm test** for motion checks and a desktop smoke test with simulated radio input. **npm run package** builds the Windows folder. **npm run build** refreshes the browser bundle under docs for GitHub Pages.

The motion model runs at 120 Hz. It approximates grip limits, steering response, weight transfer, hull roll, terrain contact and suspension. The vehicle profiles are fictional. Their performance has not been measured against physical RC models, and simulated cell counts do not establish battery compatibility with real hardware.

## Credits

[Alps Field](https://polyhaven.com/a/alps_field), [Lakeside Sunrise](https://polyhaven.com/a/lakeside_sunrise), [Gravel](https://polyhaven.com/a/gravel) and [Grass Path 2](https://polyhaven.com/a/grass_path_2) are CC0 assets from Poly Haven. The bundled Barlow fonts use the [SIL Open Font License](docs/font-license.txt). Three.js uses the [MIT license](docs/three-license.txt). The Windows package includes Electron and Chromium notices.
