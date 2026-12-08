const LOCAL_API = 'http://localhost:3000';
export async function loaddata() {
  let parametre = {}
  const response = await axios.get(`${LOCAL_API}/plants`);
  return response.data
}

// creation des cartes
export async function AjoutCard(data) {
  await axios.post(`${LOCAL_API}/plants`, data)
}

//modification des cartes 
export async function GetCard(id) {
  return await axios.get(`${LOCAL_API}/plants/${id}`)
}
export async function ModifyPlant(id, data) {
  await axios.put(`${LOCAL_API}/plants/${id}`, data)
}


//delette
export async function deletee(id) {
  await axios.delete(`${LOCAL_API}/plants/${id}`)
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
