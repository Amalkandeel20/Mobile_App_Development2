const mk = (id, dateTime, tempC, windMs, desc, code) => ({ id, dateTime, tempC, windMs, desc, code });

const MockForecast = {
  Tampere: [
    mk("tam-1", "2025-09-25 09:00", 12.4, 3.2, "partly cloudy", 1),
    mk("tam-2", "2025-09-25 12:00", 14.1, 3.8, "sunny", 0),
    mk("tam-3", "2025-09-25 15:00", 13.0, 4.0, "rain showers", 2),
    mk("tam-4", "2025-09-25 18:00", 10.2, 4.5, "stormy", 3),
  ],
  Helsinki: [
    mk("hel-1", "2025-09-25 09:00", 13.9, 2.5, "clear sky", 1),
    mk("hel-2", "2025-09-25 12:00", 15.2, 3.0, "sunny", 0),
    mk("hel-3", "2025-09-25 15:00", 14.7, 3.4, "rain", 2),
    mk("hel-4", "2025-09-25 18:00", 11.8, 4.1, "storm", 3),
  ],
  Oulu: [
    mk("oul-1", "2025-09-25 09:00", 8.7, 5.2, "rain", 2),
    mk("oul-2", "2025-09-25 12:00", 9.4, 5.6, "rain", 2),
    mk("oul-3", "2025-09-25 15:00", 8.9, 6.1, "cloudy", 1),
    mk("oul-4", "2025-09-25 18:00", 6.4, 6.8, "stormy", 3),
  ],
};

export default MockForecast;
