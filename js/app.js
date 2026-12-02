//point d'entrée, events, CRUD, recherche/filtre/tri
import { afficheCartes, ajoutCategory, CalculeKPI } from './render.js'
import { loaddata } from './api.js'

const res = await loaddata()

//1 affichage des cartes 
const parent = document.getElementById("ParentCartes")
afficheCartes(parent, res)
ajoutCategory(document.getElementById("categorySelect"))

//2 affichage des  kpi 
try {
    const kpi = CalculeKPI(res)
    document.getElementById("reference").textContent = kpi.reference
    document.getElementById("unite").textContent = kpi.unite
    document.getElementById("valeurStock").textContent = kpi.prixTotal + " DH"
    document.getElementById("critique").textContent = kpi.stockCritique
} catch (error) {

}



//3 erreur


//4 filtre/recherche/tri
function Filtre() {

    const recherche = document.getElementById("recherche")
    const category = document.getElementById("categorySelect")
    const tri = document.getElementById("sortSelect")

    //event
    recherche.addEventListener('input', async () => {
        console.log(recherche.value)
       const res = await loaddata(category.value, tri.value, recherche.value.trim())
        afficheCartes(parent, res)
    })

    category.addEventListener('change', async () => {
       const res = await loaddata(category.value, tri.value, recherche.value)
        afficheCartes(parent, res)
    })

    tri.addEventListener('change', async () => {
      const  res = await loaddata(category.value, tri.value, recherche.value)
        afficheCartes(parent, res)
    })
}
Filtre()

//5 CRUD

