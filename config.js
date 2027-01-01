// Map sources. Change addresses here, the rest of the code can stay as it is.
// {z}, {x}, {y} are the zoom level and tile numbers, {date} is the image date.

// Aerial photos of Finland (0.5 m per pixel) are open but need a free key:
// https://www.maanmittauslaitos.fi/en/node/13473
// Note: in a public repository everyone can see the key. If it gets abused, delete it and create a new one.
const MML_KEY = '';

window.MAP = {
  // Cloud-free Sentinel-2, 10 m per pixel. CC BY-NC-SA 4.0, non-commercial use only.
  // For a commercial project replace s2cloudless-2025_3857 with s2cloudless_3857 (the 2016 mosaic, CC BY 4.0).
  satellite: {
    name: 'Sentinel-2', max: 14,
    url: 'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2025_3857/default/g/{z}/{y}/{x}.jpg',
    credit: 'Imagery: <a href="https://cloudless.eox.at">EOxCloudless</a> by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2025)'
  },
  // Street map. Policy: https://operations.osmfoundation.org/policies/tiles/
  scheme: {
    name: 'OpenStreetMap', max: 19,
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    credit: 'Map: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
  },
  // Roads and names on top of the imagery
  labels: {
    name: 'EOX labels', max: 14,
    url: 'https://tiles.maps.eox.at/wmts/1.0.0/overlay_bright_3857/default/g/{z}/{y}/{x}.png',
    credit: 'Labels: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, rendering by <a href="https://maps.eox.at">EOX</a>'
  },
  // Daily photos of the whole Earth: clouds of past dates and of the polar regions
  clouds: {
    name: 'NASA GIBS', max: 9,
    url: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_NOAA20_CorrectedReflectance_TrueColor/default/{date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg',
    archive: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_SNPP_CorrectedReflectance_TrueColor/default/{date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg',
    credit: '<a href="https://www.earthdata.nasa.gov/gibs">NASA GIBS</a>, NOAA-20 satellite,'
  },
  // Infrared temperature, used for clouds where there was no daylight, such as the polar night
  nightClouds: {
    name: 'NASA infrared', max: 9,
    url: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_NOAA20_Brightness_Temp_BandI5_Night/default/{date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.png',
    archive: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_SNPP_Brightness_Temp_BandI5_Night/default/{date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.png'
  },
  // Live clouds: infrared pictures from geostationary satellites. lon is where each one hangs over the equator, step the minutes between pictures.
  // kelvin turns the grey levels 0, 15, 30 ... 255 of the EUMETSAT pictures back into temperature. The numbers are from
  // https://github.com/aunai-org/Hurrix (MIT), fitted there against the calibrated GOES-19 and Himawari-9.
  liveClouds: [
    { name: 'GOES-West', source: 'NASA GIBS live', lon: -137.2, step: 10, max: 6,
      tiles: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/GOES-West_ABI_Band13_Clean_Infrared/default/{time}/GoogleMapsCompatible_Level6/{z}/{y}/{x}.png',
      times: ['https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/1.0.0/GOES-West_ABI_Band13_Clean_Infrared/default/GoogleMapsCompatible_Level6/all/{from}--{to}.xml'] },
    { name: 'GOES-East', source: 'NASA GIBS live', lon: -75.2, step: 10, max: 6,
      tiles: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/GOES-East_ABI_Band13_Clean_Infrared/default/{time}/GoogleMapsCompatible_Level6/{z}/{y}/{x}.png',
      times: ['https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/1.0.0/GOES-East_ABI_Band13_Clean_Infrared/default/GoogleMapsCompatible_Level6/all/{from}--{to}.xml'] },
    { name: 'Himawari-9', source: 'NASA GIBS live', lon: 140.7, step: 10, max: 6,
      tiles: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/Himawari_AHI_Band13_Clean_Infrared/default/{time}/GoogleMapsCompatible_Level6/{z}/{y}/{x}.png',
      times: ['https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/1.0.0/Himawari_AHI_Band13_Clean_Infrared/default/GoogleMapsCompatible_Level6/all/{from}--{to}.xml'] },
    { name: 'Meteosat-12', source: 'EUMETSAT', lon: 0, step: 10, raw: true, reach: 70,
      wms: 'https://view.eumetsat.int/geoserver/ows', layer: 'mtg_fd:ir105_hrfi',
      times: ['https://view.eumetsat.int/geoserver/gwc/service/wmts?service=WMTS&version=1.0.0&request=DescribeDomains&layer=mtg_fd:ir105_hrfi',
        'https://view.eumetsat.int/geoserver/mtg_fd/ir105_hrfi/ows?service=WMS&version=1.3.0&request=GetCapabilities'],
      kelvin: [195, 201.9, 210, 217, 223.1, 228.4, 234.4, 240.9, 247.5, 254.5, 260.8, 267.1, 273.1, 278.7, 284.4, 290.8, 300.1, 307.6] },
    { name: 'Meteosat-9', source: 'EUMETSAT', lon: 45.5, step: 15, reach: 77,
      wms: 'https://view.eumetsat.int/geoserver/ows', layer: 'msg_iodc:ir108',
      times: ['https://view.eumetsat.int/geoserver/gwc/service/wmts?service=WMTS&version=1.0.0&request=DescribeDomains&layer=msg_iodc:ir108',
        'https://view.eumetsat.int/geoserver/msg_iodc/ir108/ows?service=WMS&version=1.3.0&request=GetCapabilities'],
      kelvin: [299.7, 296.2, 291.4, 285.8, 281.3, 277, 271.9, 266, 260.5, 254.9, 249.5, 244.6, 239.7, 234.4, 228.1, 221.4, 213.8, 199.1] }
  ],
  liveCredit: ['GOES (NOAA) and Himawari (JMA) via <a href="https://www.earthdata.nasa.gov/gibs">NASA GIBS</a>', 'Meteosat © <a href="https://view.eumetsat.int">EUMETSAT</a> 2026'],
  // Orbits. Policy: https://celestrak.org/usage-policy.php (one download per group every 2 hours, the page keeps them in the browser cache).
  satellites: {
    url: 'https://celestrak.org/NORAD/elements/gp.php?GROUP={group}&FORMAT=csv',
    iss: 'https://api.wheretheiss.at/v1/satellites/25544/tles', // spare source for the ISS alone
    credit: 'Satellites: <a href="https://celestrak.org">CelesTrak</a>'
  },
  // Aurora forecast and the Kp index from NOAA's Space Weather Prediction Center
  aurora: {
    name: 'NOAA aurora', credit: 'Aurora: <a href="https://www.swpc.noaa.gov/products/aurora-30-minute-forecast">NOAA SWPC</a>',
    url: 'https://services.swpc.noaa.gov/json/ovation_aurora_latest.json',
    kp: 'https://services.swpc.noaa.gov/products/noaa-planetary-k-index-forecast.json'
  },
  // Aerial photos sharp enough to show single houses. zone is the country outline in e/zones.json
  aerial: [
    { zone: 'fr', name: 'IGN France', max: 19, credit: 'Aerial photos: © IGN',
      url: 'https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&FORMAT=image/jpeg' },
    { zone: 'ch', name: 'swisstopo', max: 20, credit: 'Aerial photos: © swisstopo',
      url: 'https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/{z}/{x}/{y}.jpeg' },
    { zone: 'at', name: 'basemap.at', max: 19, credit: 'Aerial photos: <a href="https://basemap.at">basemap.at</a>',
      url: 'https://mapsneu.wien.gv.at/basemap/bmaporthofoto30cm/normal/google3857/{z}/{y}/{x}.jpeg' },
    { zone: 'es', name: 'PNOA', max: 19, credit: 'Aerial photos: PNOA © IGN España',
      url: 'https://www.ign.es/wmts/pnoa-ma?request=GetTile&service=WMTS&VERSION=1.0.0&Layer=OI.OrthoimageCoverage&Style=default&Format=image/jpeg&TileMatrixSet=GoogleMapsCompatible&TileMatrix={z}&TileRow={y}&TileCol={x}' },
    { zone: 'us', name: 'USGS', max: 16, credit: 'Aerial photos: USGS The National Map',
      url: 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}' },
    { zone: 'jp', name: 'GSI Japan', max: 18, credit: 'Aerial photos: GSI Japan',
      url: 'https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg' },
    ...(MML_KEY ? [{ zone: 'fi', name: 'Maanmittauslaitos', max: 18, credit: 'Aerial photos: © Maanmittauslaitos, CC BY 4.0',
      url: 'https://avoin-karttakuva.maanmittauslaitos.fi/avoin/wmts/1.0.0/ortokuva/default/WGS84_Pseudo-Mercator/{z}/{y}/{x}.jpg?api-key=' + MML_KEY }] : [])
  ],
  // The newest Sentinel-2 pictures: a free catalogue by Element 84 and the open archive on AWS
  latest: {
    search: 'https://earth-search.aws.element84.com/v1/search',
    credit: 'Latest: contains modified <a href="https://dataspace.copernicus.eu">Copernicus Sentinel data</a>, via <a href="https://registry.opendata.aws/sentinel-2-l2a-cogs/">AWS Open Data</a> and Element 84'
  },
  // Mars: two global mosaics with a spare server each, and the maps and positions published by the rover teams
  mars: {
    color: { name: 'Mars colour mosaic', max: 7, url: 'https://astro.arcgis.com/arcgis/rest/services/OnMars/MDIM/MapServer/tile/{z}/{y}/{x}',
      spare: { name: 'NASA Mars Trek', url: 'https://trek.nasa.gov/tiles/Mars/EQ/Mars_Viking_MDIM21_ClrMosaic_global_232m/1.0.0/default/default028mm/{z}/{y}/{x}.jpg' },
      credit: 'Mars: Viking colour mosaic, NASA/JPL/USGS/Esri' },
    sharp: { name: 'Mars CTX mosaic', max: 12, url: 'https://astro.arcgis.com/arcgis/rest/services/OnMars/CTX1/MapServer/tile/{z}/{y}/{x}',
      spare: { name: 'NASA Mars Trek CTX', url: 'https://trek.nasa.gov/tiles/Mars/EQ/CTX_beta01_uncontrolled_5m_Caltech/1.0.0/default/default028mm/{z}/{y}/{x}.png' },
      credit: '<a href="https://murray-lab.caltech.edu/CTX/">Global CTX Mosaic</a>, NASA/JPL/MSSS/Caltech Murray Lab/Esri' },
    // A compact copy of the rover files, refreshed twice a day by .github/workflows/rovers.yml in this repository
    mirror: 'https://raw.githubusercontent.com/vktrbot/solar-map/data/rovers.json',
    rovers: [
      { id: 'msl', name: 'Curiosity', place: 'Gale crater', tint: '#ffd447', landed: Date.UTC(2012, 7, 6, 5, 17, 57), sol0: Date.UTC(2012, 7, 5, 13, 49, 51),
        data: 'https://mars.nasa.gov/mmgis-maps/MSL/Layers/json/MSL_waypoints.json', page: 'https://science.nasa.gov/mission/msl-curiosity/location-map/',
        last: { la: -4.829149, lo: 137.389694, sol: 5109, km: 38.58 },
        tiles: { url: 'https://mars.nasa.gov/mmgis-maps/MSL/Layers/MSL_Gale_HiRISE-LRGB_78quads/{z}/{x}/{y}.png', min: 10, max: 18, box: [137.3267, -4.8756, 137.4786, -4.5551] } },
      { id: 'm20', name: 'Perseverance', place: 'Jezero crater', tint: '#7fe0ff', landed: Date.UTC(2021, 1, 18, 20, 55), sol0: Date.UTC(2021, 1, 18, 4, 24, 10),
        data: 'https://mars.nasa.gov/mmgis-maps/M20/Layers/json/M20_waypoints.json', page: 'https://science.nasa.gov/mission/mars-2020-perseverance/location-map/',
        last: { la: 18.435564, lo: 77.232744, sol: 2072, km: 45.28 },
        tiles: { url: 'https://mars.nasa.gov/mmgis-maps/M20/Layers/M20_HiRISE_RGB_CTX_mosaic_25cm_v7_Merge_LERC_clip/{z}/{x}/{y}.png', min: 10, max: 19, box: [77.1575, 18.2371, 77.5115, 18.5205] } }
    ],
    credit: 'Rover maps and positions: NASA/JPL-Caltech/University of Arizona'
  },
  // Public webcams: one list made twice a day by .github/workflows/rovers.yml in this repository
  cams: {
    list: 'https://raw.githubusercontent.com/vktrbot/solar-map/data/cams.json',
    credit: 'Webcams: MeteoSwiss, <a href="https://www.foto-webcam.eu">www.foto-webcam.eu</a>, Fintraffic / <a href="https://www.digitraffic.fi">digitraffic.fi</a> (<a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>), OpenStreetMap contributors'
  },
  // Address search. Policy: https://operations.osmfoundation.org/policies/nominatim/
  search: { url: 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&accept-language=en&q=' }
};
