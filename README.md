# Solar system now

A real-time map of the solar system: orbits, planet globes, a detailed map of Earth made from open imagery, live clouds, satellites, the aurora forecast and the sky over your place. Latest opens the newest satellite picture of any place and compares it with earlier years. Mars has its own detailed map with the positions and paths of Curiosity and Perseverance. Webcams shows public cameras, with their latest picture where the owner allows it. Everything is calculated in the browser, no server is needed.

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

## Rover positions and webcams

`.github/workflows/rovers.yml` runs on GitHub twice a day. It reads NASA's two lists of rover stops and the four webcam lists, makes two files of them and saves them in a separate branch called `data`, which the page reads. The site itself is not touched. If the repository gets another owner or name, change the `mirror` and `cams` addresses in `config.js`. GitHub pauses such jobs after 60 days without changes in the repository: open the Actions tab, choose Rovers and webcams and press Enable. Without the copy there are no webcams, and for the rovers the page asks NASA directly, and if that fails too, it shows the last position saved in `config.js` with its date.

## Finland

Aerial photos from Maanmittauslaitos are open but need a free key. Put it in `MML_KEY` at the top of `config.js`. In a public repository everyone can see the key, so if it gets abused, delete it and create a new one.

## What is real and what is schematic

- Planet positions, the lit side of every planet, axis tilt and rotation are calculated for the chosen moment.
- The background shows real stars down to magnitude 8 and the outline of the Milky Way.
- Planet and Sun sizes on the overview are enlarged so they can be seen. The asteroid belt is drawn schematically.
- Latest shows single Sentinel-2 pictures, 10 m per pixel, each with its own date. The newest one usually appears in the archive a few hours after the satellite passes. The page uses the cloud map that comes with every picture to find the newest pass that is clear over your view; that map is good but not perfect, thin haze and bright snow can fool it. Brightness is evened out for every date, so small colour differences between dates mean little.
- The Mars map is a set of mosaics made over many years: Viking colour at 230 m per pixel, then the grey CTX mosaic at 5 m per pixel, tinted with the Viking colours, and the rover teams' colour maps at 25 to 30 cm per pixel around Curiosity and Perseverance. Beyond those two areas the zoom stops at the CTX level, and the poles are less sharp.
- Rover positions and paths are NASA's published lists of stops, usually a few days behind. Between two stops the path is a straight line. Local time on Mars is true solar time, calculated for the rover's position.
- Webcams are only cameras whose owners publish them. Pictures are shown for MeteoSwiss, foto-webcam.eu and the Finnish road cameras; all other cameras open on the owner's page. Addresses from OpenStreetMap can be out of date, and addresses that are only an IP number are left out, because those cameras are often public by mistake.
- Live clouds are infrared pictures from five geostationary weather satellites, usually 20 to 60 minutes old, turned into temperature. Low warm cloud can be missed and very cold ground can pass for cloud. The polar regions and other dates use the NOAA-20 satellite's last full UTC day.
- Satellites are shown only if the public tracking catalogue has a recent orbit measurement for them: within 3 days for low orbits, 14 days for high ones. Between measurements the position is calculated with SGP4, normally good to a few kilometres.
- The aurora layer is NOAA's OVATION forecast for the next hour or so. The glow is smooth, real curtains are not.
- My sky and the ISS passes are calculated for the chosen place. Times are in the time zone of your device. Passes are predictions, check them again on the day.

## Limits of the live sources

- CelesTrak allows one download of each group every 2 hours. The page keeps the data in the browser cache and never asks more often. If several devices share one internet address, some of them may be refused for a while.
- EUMETSAT's map service is for personal and non-commercial use unless you agree otherwise with them. To turn it off, delete the two Meteosat entries in `liveClouds` in `config.js`.

- Latest reads the picture files directly from the public archive. One screen is roughly 5 to 25 MB, Compare doubles that, so mind it on mobile data. Around Helsinki the archive was checked back to the summer of 2018, other places may start later.

## Sources and terms

| What | Source | Terms |
| --- | --- | --- |
| Planet positions | Astronomy Engine 2.1.19 | MIT |
| Stars, constellation lines, Milky Way outline | d3-celestial by Olaf Frohn | BSD 3-Clause, notice below |
| Imagery, 10 m | EOxCloudless 2025, EOX IT Services | CC BY-NC-SA 4.0, non-commercial use only |
| Newest pictures and past dates | Copernicus Sentinel-2 L2A, open archive on AWS, catalogue Earth Search by Element 84 | free and open, credit "contains modified Copernicus Sentinel data" required |
| Reader for the picture files | geotiff.js 3.0.5 with pako, @petamoriken/float16 and xml-utils | MIT, MIT and Zlib, MIT, CC0 |
| Aerial photos | IGN France, swisstopo, basemap.at, PNOA/IGN España, USGS, GSI Japan | source credit required |
| Street map and address search | OpenStreetMap, Nominatim | ODbL, OSMF server usage policies |
| Labels on the imagery | EOX, OpenStreetMap data | source credit required |
| Mars, colour mosaic | Viking MDIM 2.1 coloured by NASA Ames, tiles by Esri, spare copy at NASA Mars Trek | credit NASA/JPL/USGS/Esri |
| Mars, 5 m mosaic | Global CTX Mosaic by the Murray Lab at Caltech, tiles by Esri, spare copy at NASA Mars Trek | credit NASA/JPL/MSSS/Caltech Murray Lab/Esri |
| Rover maps, positions and paths | NASA/JPL-Caltech, University of Arizona (HiRISE), from the public rover maps at mars.nasa.gov | credit required |
| Webcams, Switzerland | MeteoSwiss weather cameras, list from data.geo.admin.ch | open data, source required |
| Webcams, Alps | www.foto-webcam.eu and the camera operators | current picture may be embedded uncropped when it links to the camera's page |
| Webcams, Finland | Fintraffic / digitraffic.fi | CC BY 4.0 |
| Webcams, world | OpenStreetMap contributors, through the Overpass API | ODbL, links only |
| Live clouds | GOES (NOAA) and Himawari-9 (JMA) through NASA GIBS | open data |
| Live clouds, Europe, Africa, Indian Ocean | Meteosat-12 and Meteosat-9, EUMETSAT EUMETView | credit "© EUMETSAT" required, personal and non-commercial use |
| Temperature scale of the Meteosat pictures | Hurrix by aunai-org | MIT |
| Clouds of past days and polar regions | NASA GIBS, NOAA-20 and Suomi NPP satellites | open data |
| Satellite orbits | CelesTrak, from the US Space Force catalogue | CelesTrak usage policy |
| Orbit model | satellite.js 7.2.0 | MIT |
| Spare source for the ISS | wheretheiss.at | free, no key |
| Aurora and Kp index | NOAA Space Weather Prediction Center | public domain |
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

### satellite.js licence

```
MIT License

Copyright (C) 2013 Shashwat Kandadai, UCSC Jack Baskin School of Engineering

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

### geotiff.js, pako and float16 licences

geotiff.js: Copyright (c) 2015 EOX IT Services GmbH. pako: Copyright (C) 2014-2017 by Vitaly Puzrin and Andrei Tuputcyn, its zlib part Copyright (C) 1995-2013 Jean-loup Gailly and Mark Adler. float16: Copyright (c) 2017-2025 Kenta Moriuchi. All three under the MIT License, whose text is the same as under satellite.js above.
