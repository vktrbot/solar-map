# Solar system now

A real-time map of the solar system: orbits, planet globes and a detailed map of Earth made from open imagery. Everything is calculated in the browser, no server is needed.

## Publishing on GitHub Pages

1. Create an empty public repository on GitHub, for example `solar-map`.
2. In the folder with these files run:

   ```
   git init -b main
   git add .
   git commit -m "Solar map"
   git remote add origin https://github.com/YOUR-LOGIN/solar-map.git
   git push -u origin main
   ```

3. In the repository open Settings -> Pages, choose Deploy from a branch, the `main` branch and the `/ (root)` folder, then press Save.
4. In a minute or two the site opens at `https://YOUR-LOGIN.github.io/solar-map/`.

To update the site later, replace the files and run `git add .`, `git commit -m "Update"`, `git push`.

## Running it locally

Opening `index.html` with a double click will not work, because the browser does not let the page read the files next to it. Run `python3 -m http.server` in the folder and open http://localhost:8000.

## If the imagery does not load

A "Not responding" line with the name of the source appears under the map. The map keeps working on the built-in NASA mosaic (1.2 km per pixel). All source addresses are in `config.js`.

## Finland

Aerial photos from Maanmittauslaitos are open but need a free key. Put it in `MML_KEY` at the top of `config.js`. In a public repository everyone can see the key, so if it gets abused, delete it and create a new one.

## What is real and what is schematic

- Planet positions, the lit side of every planet, axis tilt and rotation are calculated for the chosen moment.
- The background shows real stars down to magnitude 8 and the outline of the Milky Way.
- Planet and Sun sizes on the overview are enlarged so they can be seen. The asteroid belt is drawn schematically.
- Clouds are from the last full UTC day. In daylight they are photographed. Where there was no daylight they are worked out from infrared temperature, so low warm cloud can be missed and very cold ground can pass for cloud.

## Sources and terms

| What | Source | Terms |
| --- | --- | --- |
| Planet positions | Astronomy Engine 2.1.19 | MIT |
| Stars and Milky Way outline | d3-celestial by Olaf Frohn | BSD 3-Clause, notice below |
| Imagery, 10 m | EOxCloudless 2025, EOX IT Services | CC BY-NC-SA 4.0, non-commercial use only |
| Aerial photos | IGN France, swisstopo, basemap.at, PNOA/IGN España, USGS, GSI Japan | source credit required |
| Street map and address search | OpenStreetMap, Nominatim | ODbL, OSMF server usage policies |
| Labels on the imagery | EOX, OpenStreetMap data | source credit required |
| Clouds, photographed and infrared | NASA GIBS, NOAA-20 and Suomi NPP satellites | open data |
| Built-in mosaic and city lights | NASA Blue Marble, NASA GIBS | open data |
| Borders and cities | Natural Earth | public domain |
| Sun and planet maps | Solar System Scope; Neptune: ItzImcool, Celestia, NASA/JPL | CC BY 4.0, scaled down, Mars colour corrected |

The credits under the map are required, please keep them. For a commercial project switch the mosaic to the 2016 version (CC BY 4.0) as described in `config.js`.

### d3-celestial licence

```
Copyright (c) 2015, Olaf Frohn
All rights reserved.

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
```
