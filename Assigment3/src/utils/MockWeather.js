const mockWeather = {
  Tampere:  { tempC: 13.4, windKmh: 16.2, code: 0 },   // clear
  Helsinki: { tempC: 14.9, windKmh: 12.3, code: 1 },   // mostly clear
  Oulu:     { tempC: 9.7,  windKmh: 22.8, code: 2 },  // rain
  "":       { tempC: 0,    windKmh: 0,    code: 3 },  // thunderstorm
};

export default mockWeather;
