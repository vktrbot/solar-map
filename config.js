// Источники карт. Адреса можно менять здесь, остальной код трогать не нужно.
// {z}, {x}, {y} это уровень приближения и номер квадрата, {date} дата снимка.

// Аэросъёмка Финляндии (0,5 м на пиксель) открыта, но просит бесплатный ключ:
// https://www.maanmittauslaitos.fi/en/node/13473
// Учтите: в публичном репозитории ключ увидят все. Если им начнут злоупотреблять, удалите его и создайте новый.
const MML_KEY = '';

window.MAP = {
  // Sentinel-2 без облаков, 10 м на пиксель. Лицензия CC BY-NC-SA 4.0, только некоммерческое использование.
  // Для коммерческого проекта замените s2cloudless-2025_3857 на s2cloudless_3857 (мозаика 2016 года, CC BY 4.0).
  satellite: {
    name: 'Sentinel-2', max: 14,
    url: 'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2025_3857/default/g/{z}/{y}/{x}.jpg',
    credit: 'Снимок: <a href="https://cloudless.eox.at">EOxCloudless</a> by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2025)'
  },
  // Схема улиц. Правила: https://operations.osmfoundation.org/policies/tiles/
  scheme: {
    name: 'OpenStreetMap', max: 19,
    url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
    credit: 'Карта: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'
  },
  // Дороги и названия поверх снимка
  labels: {
    name: 'подписи EOX', max: 14,
    url: 'https://tiles.maps.eox.at/wmts/1.0.0/overlay_bright_3857/default/g/{z}/{y}/{x}.png',
    credit: 'Подписи: © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>, rendering by <a href="https://maps.eox.at">EOX</a>'
  },
  // Ежедневные снимки всей Земли, отсюда берутся облака
  clouds: {
    name: 'NASA GIBS', max: 9,
    url: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_NOAA20_CorrectedReflectance_TrueColor/default/{date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg',
    archive: 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/VIIRS_SNPP_CorrectedReflectance_TrueColor/default/{date}/GoogleMapsCompatible_Level9/{z}/{y}/{x}.jpg',
    credit: 'Облака: <a href="https://www.earthdata.nasa.gov/gibs">NASA GIBS</a>, снимок'
  },
  // Аэросъёмка, где видны отдельные дома. zone это контур страны в e/zones.json
  aerial: [
    { zone: 'fr', name: 'IGN France', max: 19, credit: 'Аэросъёмка: © IGN',
      url: 'https://data.geopf.fr/wmts?SERVICE=WMTS&REQUEST=GetTile&VERSION=1.0.0&LAYER=ORTHOIMAGERY.ORTHOPHOTOS&STYLE=normal&TILEMATRIXSET=PM&TILEMATRIX={z}&TILEROW={y}&TILECOL={x}&FORMAT=image/jpeg' },
    { zone: 'ch', name: 'swisstopo', max: 20, credit: 'Аэросъёмка: © swisstopo',
      url: 'https://wmts.geo.admin.ch/1.0.0/ch.swisstopo.swissimage/default/current/3857/{z}/{x}/{y}.jpeg' },
    { zone: 'at', name: 'basemap.at', max: 19, credit: 'Аэросъёмка: <a href="https://basemap.at">basemap.at</a>',
      url: 'https://mapsneu.wien.gv.at/basemap/bmaporthofoto30cm/normal/google3857/{z}/{y}/{x}.jpeg' },
    { zone: 'es', name: 'PNOA', max: 19, credit: 'Аэросъёмка: PNOA © IGN España',
      url: 'https://www.ign.es/wmts/pnoa-ma?request=GetTile&service=WMTS&VERSION=1.0.0&Layer=OI.OrthoimageCoverage&Style=default&Format=image/jpeg&TileMatrixSet=GoogleMapsCompatible&TileMatrix={z}&TileRow={y}&TileCol={x}' },
    { zone: 'us', name: 'USGS', max: 16, credit: 'Аэросъёмка: USGS The National Map',
      url: 'https://basemap.nationalmap.gov/arcgis/rest/services/USGSImageryOnly/MapServer/tile/{z}/{y}/{x}' },
    { zone: 'jp', name: 'GSI Japan', max: 18, credit: 'Аэросъёмка: GSI Japan',
      url: 'https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/{z}/{x}/{y}.jpg' },
    ...(MML_KEY ? [{ zone: 'fi', name: 'Maanmittauslaitos', max: 18, credit: 'Аэросъёмка: © Maanmittauslaitos, CC BY 4.0',
      url: 'https://avoin-karttakuva.maanmittauslaitos.fi/avoin/wmts/1.0.0/ortokuva/default/WGS84_Pseudo-Mercator/{z}/{y}/{x}.jpg?api-key=' + MML_KEY }] : [])
  ],
  // Поиск адресов. Правила: https://operations.osmfoundation.org/policies/nominatim/
  search: { url: 'https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&accept-language=ru&q=' }
};
