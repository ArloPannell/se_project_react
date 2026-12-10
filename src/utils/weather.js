const weatherAPI = {
  apiKey: "2e965fa5c68329a0ea56fbdbbd18664f",
  // Fallback coordinates, used only if the IP location lookup fails
  latitude: "28.02",
  longitude: "-97.05",
};

const ipLocationURL = "https://ipapi.co/json/";

export { weatherAPI, ipLocationURL };
