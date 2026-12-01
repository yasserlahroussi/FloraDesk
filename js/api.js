//fetch Open-Meteo
const api = 'http://localhost:3000';
async function loaddata(category = "", sort = "", search = "") {
  let parametre = {}
  if (category !== "") {
    parametre.category = category
  }
  if (sort !== "") {
    parametre._sort = sort
  }
  if (search !== "") {
    parametre['name:contain'] = search
  }
  const res = await axios.get(`${api}/plants`, {
    headers: {
    },
    params: parametre
  });
  return res.data
}

