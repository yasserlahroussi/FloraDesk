//point d'entrée, events, CRUD, recherche/filtre/tri
import { afficheCartes, CalculeKPI } from './render.js'
import { loaddata, AjoutCard,deletee } from './api.js'

const res = await loaddata()

//1 affichage des cartes 
const parent = document.getElementById("ParentCartes")
afficheCartes(parent, res)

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
        const res = await loaddata(category.value, tri.value, recherche.value)
        afficheCartes(parent, res)
    })

    category.addEventListener('change', async () => {
        const res = await loaddata(category.value, tri.value, recherche.value)
        afficheCartes(parent, res)
    })

    tri.addEventListener('change', async () => {
        const res = await loaddata(category.value, tri.value, recherche.value)
        afficheCartes(parent, res)
    })
}
Filtre()

//5 CRUD

//A ajoute des plantes

//formulaire de creation des plantes

let nameCreation = false
let nameScienceCreation = false
let quantityCreation = false
let priceCreation = false
let imageCreation = false

document.querySelector('[name="name-creation"]').addEventListener('input', (e) => {
    nameCreation = /^\p{L}[\p{L}\s'’\-]{1,49}$/u.test(document.querySelector('[name="name-creation"]').value)
    const ALERT_NOM_CREATION = document.getElementById("alert-nom-creation")
    if (nameCreation) {
        e.currentTarget.classList.add("input-success")
        e.currentTarget.classList.remove("input-error")
        ALERT_NOM_CREATION.classList.add("hidden")
    } else {
        e.currentTarget.classList.add("input-error")
        e.currentTarget.classList.remove("input-success")
        ALERT_NOM_CREATION.classList.remove("hidden")
    }
})
document.querySelector('[name="Sname-creation"]').addEventListener('input', (e) => {
    nameScienceCreation = /^\p{L}[\p{L}\s'’\-]{1,49}$/u.test(document.querySelector('[name="Sname-creation"]').value)
    const ALERT_SNOM_CREATION = document.getElementById("alert-Snom-creation")
    if (nameScienceCreation) {
        e.currentTarget.classList.add("input-success")
        e.currentTarget.classList.remove("input-error")
        ALERT_SNOM_CREATION.classList.add("hidden")
    } else {
        e.currentTarget.classList.add("input-error")
        e.currentTarget.classList.remove("input-success")
        ALERT_SNOM_CREATION.classList.remove("hidden")
    }
})

document.querySelector('[name="quantity-creation"]').addEventListener('input', (e) => {
    quantityCreation = /^(0|[1-9]\d{0,4})$/.test(document.querySelector('[name="quantity-creation"]').value)
    const ALERT_QUANTITY_CREATION = document.getElementById("alert-quantity-creation")
    if (quantityCreation) {
        e.currentTarget.classList.add("input-success")
        e.currentTarget.classList.remove("input-error")
        ALERT_QUANTITY_CREATION.classList.add("hidden")
    } else {
        e.currentTarget.classList.add("input-error")
        e.currentTarget.classList.remove("input-success")
        ALERT_QUANTITY_CREATION.classList.remove("hidden")
    }
})
document.querySelector('[name="price-creation"]').addEventListener('input', (e) => {
    priceCreation = /^(0|[1-9]\d{0,5})([.,]\d{1,2})?$/.test(document.querySelector('[name="price-creation"]').value) && Number(document.querySelector('[name="price-creation"]').value) > 1
    const ALERT_PRICE_CREATION = document.getElementById("alert-price-creation")
    if (priceCreation) {
        e.currentTarget.classList.add("input-success")
        e.currentTarget.classList.remove("input-error")
        ALERT_PRICE_CREATION.classList.add("hidden")
    } else {
        e.currentTarget.classList.add("input-error")
        e.currentTarget.classList.remove("input-success")
        ALERT_PRICE_CREATION.classList.remove("hidden")
    }
})

document.querySelector('[name="image-creation"]').addEventListener('input', (e) => {
    imageCreation = /^https?:\/\/[^\s/$.?#][^\s]*$/i.test(document.querySelector('[name="image-creation"]').value)
    const ALERT_IMAGE_CREATION = document.getElementById("alert-image-creation")
    if (imageCreation) {
        e.currentTarget.classList.add("input-success")
        e.currentTarget.classList.remove("input-error")
        ALERT_IMAGE_CREATION.classList.add("hidden")
    } else {
        e.currentTarget.classList.add("input-error")
        e.currentTarget.classList.remove("input-success")
        ALERT_IMAGE_CREATION.classList.remove("hidden")
    }
})

const btnCreation = document.getElementById("btn-creation")
btnCreation.addEventListener('click', async (e) => {
    const ALERT_CREATION = document.getElementById("alert-global-creation")
    let Check_Creation = nameCreation && nameScienceCreation && quantityCreation && priceCreation && imageCreation
    let objet = {
        name: document.querySelector('[name="name-creation"]').value,
        scientificName: document.querySelector('[name="Sname-creation"]').value,
        category: document.querySelector('[name="category-creation"]').value,
        exposition: document.querySelector('[name="exposition-creation"]').value,
        watering: document.querySelector('[name="watering-creation"]').value,
        quantity: document.querySelector('[name="quantity-creation"]').value,
        price: document.querySelector('[name="price-creation"]').value,
        image: document.querySelector('[name="image-creation"]').value
    }
    if (Check_Creation) {
        await AjoutCard(objet)
        const res = await loaddata()
        afficheCartes(parent, res)
        document.getElementById("my_modal_1").close()
        ALERT_CREATION.classList.add("hidden")
        document.querySelector('[name="name-creation"]').value = ""
        document.querySelector('[name="Sname-creation"]').value = ""
        document.querySelector('[name="quantity-creation"]').value = ""
        document.querySelector('[name="price-creation"]').value = ""
        document.querySelector('[name="image-creation"]').value = ""
    } else {
        ALERT_CREATION.classList.remove("hidden")
    }
})


// formulaire de modification des plantes

//delete

parent.addEventListener('click',async (e) => {
    const btn = e.target.closest('.delete')
    if (!btn) return
    console.log(e.target)
    console.log(btn.dataset.id)
    let id=btn.dataset.id
    await deletee(id)
})