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
  // Daily photos of the whole Earth, the daytime clouds come from here
  clouds: {
    name: 'NASA GIBS', max: 9,
    url: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_NOAA20_CorrectedReflectance_TrueColor/default/{date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg',
    archive: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_SNPP_CorrectedReflectance_TrueColor/default/{date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg',
    credit: 'Clouds: <a href="https://www.earthdata.nasa.gov/gibs">NASA GIBS</a>, NOAA-20 satellite,'
  },
  // Infrared temperature, used for clouds where there was no daylight, such as the polar night
  nightClouds: {
    name: 'NASA infrared', max: 9,
    url: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_NOAA20_Brightness_Temp_BandI5_Night/default/{date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.png',
    archive: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_SNPP_Brightness_Temp_BandI5_Night/default/{date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.png'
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
  // Address search. Policy: https://operations.osmfoundation.org/policies/nominatim/
  search: { url: 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&accept-language=en&q=' }
};
