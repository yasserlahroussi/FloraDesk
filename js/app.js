//point d'entrée, events, CRUD, recherche/filtre/tri
import { afficheCartes, CalculeKPI, afficheCities } from './render.js'
import { loaddata, AjoutCard, deletee, get_card, Modify_Plant, getMeteo } from './api.js'
import { HideLoadingSectionKPI, showLoadingSectionKPI, ErorSection1, ShowLoadingMeteo, HideLoadingMeteo } from './etat.js'
import { cities } from '../data/cities.js'


const res = await loaddata()

let StockDATA = [...res]

//1 affichage des cartes 
const parent = document.getElementById("ParentCartes")
afficheCartes(parent, res)

//2 affichage des  kpi 
function affichageKPI() {
    const kpi = CalculeKPI(res)
    const eror_section1 = document.getElementById('eror-section1')
    eror_section1.classList.add("hidden")
    document.getElementById("reference").textContent = kpi.reference
    document.getElementById("unite").textContent = kpi.unite
    document.getElementById("valeurStock").textContent = kpi.prixTotal + " DH"
    document.getElementById("critique").textContent = kpi.stockCritique
}

showLoadingSectionKPI()
try {
    const res = await loaddata()
    let StockDATA = [...res]
    afficheCartes(parent, res)
    affichageKPI()
} catch (error) {
    ErorSection1()
} finally {
    HideLoadingSectionKPI()
}


//3 erreur


//4 filtre/recherche/tri
// function Filtre() {

//     const recherche = document.getElementById("recherche")
//     const category = document.getElementById("categorySelect")
//     const tri = document.getElementById("sortSelect")

//     //event
//     recherche.addEventListener('input', async () => {
//         console.log(recherche.value)
//         const res = await loaddata(category.value, tri.value, recherche.value)
//         afficheCartes(parent, res)
//     })

//     category.addEventListener('change', async () => {
//         const res = await loaddata(category.value, tri.value, recherche.value)
//         afficheCartes(parent, res)
//     })

//     tri.addEventListener('change', async () => {
//         const res = await loaddata(category.value, tri.value, recherche.value)
//         afficheCartes(parent, res)
//     })
// }


const recherchee = document.getElementById("recherche")
const category = document.getElementById("categorySelect")
const tri = document.getElementById("sortSelect")

function appliqueFilter() {
    let recherche = recherchee.value.trim().toLowerCase()
    let categorie = category.value
    StockDATA = res.filter(plant => {
        let matchName = plant.name.toLowerCase().includes(recherche)
        let matchCategory = categorie === "" || plant.category === categorie
        return matchName && matchCategory
    })
    const valueSelectSort = tri.value
    if (valueSelectSort === "") {
        afficheCartes(parent, StockDATA)
        return
    }
    switch (tri.value) {
        case "name":
            StockDATA.sort((a, b) => a.name.localeCompare(b.name))
            break;

        case "-name":
            StockDATA.sort((a, b) => b.name.localeCompare(a.name))
            break;

        case "price":
            StockDATA.sort((a, b) => a.price - b.price)
            break;
        case "-price":
            StockDATA.sort((a, b) => b.price - a.price)
            break;

        case "quantity":
            StockDATA.sort((a, b) => a.quantity - b.quantity)
            break;


        case "-quantity":
            StockDATA.sort((a, b) => b.quantity - a.quantity)
            break;

    }
    afficheCartes(parent, StockDATA)
}
appliqueFilter()
recherchee.addEventListener("input", appliqueFilter)
category.addEventListener("change", appliqueFilter)
tri.addEventListener("change", appliqueFilter)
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
//regex de formulaires de modification 
let Check_Name_Modify = true
let Check_SName_Modify = true
let Check_Quanity_Modify = true
let Check_Price_Modify = true
let Check_Image_Modify = true

document.querySelector('[name="name-modify"]').addEventListener('input', (e) => {
    Check_Name_Modify = /^\p{L}[\p{L}\s'’\-]{1,49}$/u.test(document.querySelector('[name="name-modify"]').value)
    const ALERT_NOM_modify = document.getElementById("alert-nom-modify")
    if (Check_Name_Modify) {
        e.currentTarget.classList.add("input-success")
        e.currentTarget.classList.remove("input-error")
        ALERT_NOM_modify.classList.add("hidden")
    } else {
        e.currentTarget.classList.add("input-error")
        e.currentTarget.classList.remove("input-success")
        ALERT_NOM_modify.classList.remove("hidden")
    }
})
document.querySelector('[name="Sname-modify"]').addEventListener('input', (e) => {
    Check_SName_Modify = /^\p{L}[\p{L}\s'’\-]{1,49}$/u.test(document.querySelector('[name="Sname-modify"]').value)
    const ALERT_SNOM_modify = document.getElementById("alert-Snom-modify")
    if (Check_SName_Modify) {
        e.currentTarget.classList.add("input-success")
        e.currentTarget.classList.remove("input-error")
        ALERT_SNOM_modify.classList.add("hidden")
    } else {
        e.currentTarget.classList.add("input-error")
        e.currentTarget.classList.remove("input-success")
        ALERT_SNOM_modify.classList.remove("hidden")
    }
})
document.querySelector('[name="quantity-modify"]').addEventListener('input', (e) => {
    Check_Quanity_Modify = /^(0|[1-9]\d{0,4})$/.test(document.querySelector('[name="quantity-modify"]').value)
    const ALERT_QUANTITY_modify = document.getElementById("alert-quantity-modify")
    if (Check_Quanity_Modify) {
        e.currentTarget.classList.add("input-success")
        e.currentTarget.classList.remove("input-error")
        ALERT_QUANTITY_modify.classList.add("hidden")
    } else {
        e.currentTarget.classList.add("input-error")
        e.currentTarget.classList.remove("input-success")
        ALERT_QUANTITY_modify.classList.remove("hidden")
    }
})
document.querySelector('[name="price-modify"]').addEventListener('input', (e) => {
    Check_Price_Modify = /^(0|[1-9]\d{0,5})([.,]\d{1,2})?$/.test(document.querySelector('[name="price-modify"]').value) && Number(document.querySelector('[name="price-modify"]').value) > 1
    const ALERT_PRICE_modify = document.getElementById("alert-price-modify")
    if (Check_Price_Modify) {
        e.currentTarget.classList.add("input-success")
        e.currentTarget.classList.remove("input-error")
        ALERT_PRICE_modify.classList.add("hidden")
    } else {
        e.currentTarget.classList.add("input-error")
        e.currentTarget.classList.remove("input-success")
        ALERT_PRICE_modify.classList.remove("hidden")
    }
})
document.querySelector('[name="image-modify"]').addEventListener('input', (e) => {
    Check_Image_Modify = /^https?:\/\/[^\s/$.?#][^\s]*$/i.test(document.querySelector('[name="image-modify"]').value)
    const ALERT_IMAGE_modify = document.getElementById("alert-image-modify")
    if (Check_Image_Modify) {
        e.currentTarget.classList.add("input-success")
        e.currentTarget.classList.remove("input-error")
        ALERT_IMAGE_modify.classList.add("hidden")
    } else {
        e.currentTarget.classList.add("input-error")
        e.currentTarget.classList.remove("input-success")
        ALERT_IMAGE_modify.classList.remove("hidden")
    }
})

//affichage des info des plantes dans la modal 
parent.addEventListener('click', async (e) => {
    const btn = e.target.closest('.modify')
    if (!btn) return
    console.log(btn)
    let id = btn.dataset.id
    let { data } = await get_card(id)
    my_modal_5.showModal()
    my_modal_5.querySelector('[name="name-modify"]').value = data.name
    my_modal_5.querySelector('[name="Sname-modify"]').value = data.scientificName
    my_modal_5.querySelector('[name="category-modify"]').value = data.category
    my_modal_5.querySelector('[name="exposition-modify"]').value = data.exposition
    my_modal_5.querySelector('[name="watering-modify"]').value = data.watering
    my_modal_5.querySelector('[name="quantity-modify"]').value = data.quantity
    my_modal_5.querySelector('[name="price-modify"]').value = data.price
    my_modal_5.querySelector('[name="image-modify"]').value = data.image
    my_modal_5.querySelector('[name="id-modify"]').value = data.id
})

//submit des info de modification 
const MODIFY = document.getElementById("btn-modify")
MODIFY.addEventListener("click", async (e) => {
    const ALERT_MODIFY = document.getElementById("alert-global-modify")
    const Check_Modify = Check_Name_Modify && Check_SName_Modify && Check_Quanity_Modify && Check_Price_Modify && Check_Image_Modify
    let objet = {
        id: my_modal_5.querySelector('[name="id-modify"]').value,
        name: my_modal_5.querySelector('[name="name-modify"]').value,
        scientificName: my_modal_5.querySelector('[name="Sname-modify"]').value,
        category: my_modal_5.querySelector('[name="category-modify"]').value,
        exposition: my_modal_5.querySelector('[name="exposition-modify"]').value,
        watering: my_modal_5.querySelector('[name="watering-modify"]').value,
        quantity: my_modal_5.querySelector('[name="quantity-modify"]').value,
        price: my_modal_5.querySelector('[name="price-modify"]').value,
        image: my_modal_5.querySelector('[name="image-modify"]').value
    }
    if (Check_Modify) {
        await Modify_Plant(objet.id, objet)
        const res = await loaddata()
        afficheCartes(parent, res)
        document.getElementById("my_modal_1").close()
        ALERT_MODIFY.classList.add("hidden")
    } else {
        ALERT_MODIFY.classList.remove("hidden")
    }

})

//delete

parent.addEventListener('click', async (e) => {
    const btn = e.target.closest('.delete')
    if (!btn) return
    console.log(e.target)
    console.log(btn.dataset.id)
    let id = btn.dataset.id
    await deletee(id)
})

//meteo
afficheCities(cities, document.getElementById("cities-MA"))

const citie = document.getElementById("cities-MA")
const BTNcities = document.getElementById("btn-meteo")
BTNcities.addEventListener('click', async (e) => {
    ShowLoadingMeteo()
    try {
        await selectcitie()
    } catch (eror) {

    } finally {
        HideLoadingMeteo()
    }

})

async function selectcitie() {
    const temperature = document.getElementById("temperature")
    const vent = document.getElementById("vent")
    const rain = document.getElementById("rain")
    const rique = document.getElementById("risque")
    const conseil = document.getElementById("conseil")
    let option = citie.selectedOptions[0]
    console.log(option)
    const meteo = await getMeteo(option.dataset.lat, option.dataset.long)
    console.log(meteo)
    temperature.textContent = meteo.current.temperature_2m + " °C"
    vent.textContent = meteo.current.wind_speed_10m + " km/h"
    rain.textContent = meteo.current.precipitation + " mm"
    rique.textContent = meteo.daily.precipitation_probability_max[0] + " %"
    document.getElementById("city").textContent = citie.value + ", Maroc"

    let ProbaPluie = meteo.daily.precipitation_probability_max[0]
    if (ProbaPluie < 30) {
        conseil.textContent = "  Le temps est probablement sec !!!"
    } else if (ProbaPluie < 60) {
        conseil.textContent = "  Une pluie est possible ! Surveillez la météo et évitez d'arroser excessivement vos plantes."
    } else {
        conseil.textContent = "  La pluie est probable ! Évitez l'arrosage inutile et protégez les plantes sensibles à l'excès d'eau."
    }
}

ShowLoadingMeteo()
try {
    selectcitie()
} catch (eror) {

} finally {
    HideLoadingMeteo()
}
