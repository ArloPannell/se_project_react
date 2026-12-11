const ROUTES = {
  home: "/",
  signin: "/signin",
  signup: "/signup",
  profile: "/profile",
};

const wtwImages = [
  {
    name: "headerLogo",
    image: new URL("../assets/imgWtwLogo.svg", import.meta.url).href,
  },
  {
    name: "dayCloudy",
    image: new URL("../assets/weatherCards/imgDayCloudy.svg", import.meta.url)
      .href,
  },
  {
    name: "dayFog",
    image: new URL("../assets/weatherCards/imgDayFog.svg", import.meta.url)
      .href,
  },
  {
    name: "dayRain",
    image: new URL("../assets/weatherCards/imgDayRain.svg", import.meta.url)
      .href,
  },
  {
    name: "daySnow",
    image: new URL("../assets/weatherCards/imgDaySnow.svg", import.meta.url)
      .href,
  },
  {
    name: "dayStorm",
    image: new URL("../assets/weatherCards/imgDayStorm.svg", import.meta.url)
      .href,
  },
  {
    name: "dayClear",
    image: new URL("../assets/weatherCards/imgDayClear.svg", import.meta.url)
      .href,
  },
  {
    name: "nightCloudy",
    image: new URL("../assets/weatherCards/imgNightCloudy.svg", import.meta.url)
      .href,
  },
  {
    name: "nightFog",
    image: new URL("../assets/weatherCards/imgNightFog.svg", import.meta.url)
      .href,
  },
  {
    name: "nightRain",
    image: new URL("../assets/weatherCards/imgNightRain.svg", import.meta.url)
      .href,
  },
  {
    name: "nightSnow",
    image: new URL("../assets/weatherCards/imgNightSnow.svg", import.meta.url)
      .href,
  },
  {
    name: "nightStorm",
    image: new URL("../assets/weatherCards/imgNightStorm.svg", import.meta.url)
      .href,
  },
  {
    name: "nightClear",
    image: new URL("../assets/weatherCards/imgNightClear.svg", import.meta.url)
      .href,
  },
];

const weatherDefaults = {
  weatherTemp: [999, 999],
  tempType: "F",
  imgWeather: "nightRain",
  weatherType: "cold",
  location: "Mexico",
  description: "Fluffy",
};

const weatherIDMap = [
  { id: 200, type: "Storm" },
  { id: 201, type: "Storm" },
  { id: 202, type: "Storm" },
  { id: 210, type: "Storm" },
  { id: 211, type: "Storm" },
  { id: 212, type: "Storm" },
  { id: 221, type: "Storm" },
  { id: 230, type: "Storm" },
  { id: 231, type: "Storm" },
  { id: 232, type: "Storm" },
  { id: 300, type: "Rain" },
  { id: 301, type: "Rain" },
  { id: 302, type: "Rain" },
  { id: 310, type: "Rain" },
  { id: 311, type: "Rain" },
  { id: 312, type: "Rain" },
  { id: 313, type: "Rain" },
  { id: 314, type: "Rain" },
  { id: 321, type: "Rain" },
  { id: 500, type: "Rain" },
  { id: 501, type: "Rain" },
  { id: 502, type: "Rain" },
  { id: 503, type: "Rain" },
  { id: 504, type: "Rain" },
  { id: 511, type: "Rain" },
  { id: 520, type: "Rain" },
  { id: 521, type: "Rain" },
  { id: 522, type: "Rain" },
  { id: 531, type: "Rain" },
  { id: 600, type: "Snow" },
  { id: 601, type: "Snow" },
  { id: 602, type: "Snow" },
  { id: 611, type: "Snow" },
  { id: 612, type: "Snow" },
  { id: 613, type: "Snow" },
  { id: 615, type: "Snow" },
  { id: 616, type: "Snow" },
  { id: 620, type: "Snow" },
  { id: 621, type: "Snow" },
  { id: 622, type: "Snow" },
  { id: 701, type: "Fog" },
  { id: 711, type: "Fog" },
  { id: 721, type: "Fog" },
  { id: 731, type: "Fog" },
  { id: 741, type: "Fog" },
  { id: 761, type: "Fog" },
  { id: 762, type: "Fog" },
  { id: 771, type: "Fog" },
  { id: 781, type: "Fog" },
  { id: 800, type: "Clear" },
  { id: 801, type: "Cloudy" },
  { id: 802, type: "Cloudy" },
  { id: 803, type: "Cloudy" },
  { id: 804, type: "Cloudy" },
];

export { wtwImages, weatherIDMap, weatherDefaults, ROUTES };
