//point d'entrée, events, CRUD, recherche/filtre/tri
import {afficheCartes,ajoutCategory} from './render.js'
import { loaddata } from './api.js'
const res = await loaddata()

//1 affichage des cartes 
const parent = document.getElementById("ParentCartes")
afficheCartes(parent,res)
ajoutCategory(document.getElementById("categorySelect"))