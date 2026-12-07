//fetch Open-Meteo
const api = "https://typicode.com";

export async function loaddata() {
  let parametre = {}
  const response = await axios.get(`${api}/plants`, {
    headers: {
    },
    params: parametre
  });
  return response.data
}

// creation des cartes
export async function AjoutCard(data) {
  await axios.post(`${api}/plants`, data)
}

//modification des cartes 
export async function get_card(id) {
  return await axios.get(`${api}/plants/${id}`)
}
export async function Modify_Plant(id, data) {
  await axios.put(`${api}/plants/${id}`, data)
}


//delette
export async function deletee(id) {
  await axios.delete(`${api}/plants/${id}`)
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
