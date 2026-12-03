//fetch Open-Meteo
const api = 'http://localhost:3000';
export async function loaddata(category = "", sort = "", search = "") {

  let parametre = {}
  if (category !== "") {
    parametre.category = category
  }
  if (sort !== "") {
    parametre._sort = sort
  }
  if (search !== "") {
    parametre['name:contains'] = search
  }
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