const PLANT_API = 'http://localhost:3000';
export async function loaddata() {
  const response = await axios.get(`${PLANT_API}/plants`);
  return response.data
}

// creation des cartes
export async function AjoutCard(data) {
  await axios.post(`${PLANT_API}/plants`, data)
}

//modification des cartes 
export async function GetCard(id) {
  return await axios.get(`${PLANT_API}/plants/${id}`)
}
export async function ModifyPlant(id, data) {
  await axios.put(`${PLANT_API}/plants/${id}`, data)
}


//delette
export async function deletee(id) {
  await axios.delete(`${PLANT_API}/plants/${id}`)
}

//api meteo
const URL = 'https://api.open-meteo.com/v1/forecast'
export async function getMeteo(latitude, longitude) {
  const params = {
    params: {
      latitude,
      longitude,
      current: [
        "temperature_2m",
        "relative_humidity_2m",
        "wind_speed_10m",
        "apparent_temperature",
        "is_day",
        "precipitation"
      ].join(","),
      daily: "precipitation_probability_max",
      timezone: "auto",
      temperature_unit: "celsius",
      wind_speed_unit: "kmh"
    }
  }
       const { data } = await axios.get(URL, params);
  return data;
}
