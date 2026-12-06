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
