//point d'entrée, events, CRUD, recherche/filtre/tri
import { afficheCartes, CalculeKPI, afficheCities } from './render.js'
import { loaddata, AjoutCard, deletee, GetCard, ModifyPlant, getMeteo } from './api.js'
import { HideLoadingSectionKPI, showLoadingSectionKPI, ErrorMeteo, ShowLoadingMeteo, HideLoadingMeteo, erreurInventaire, showloadingInventaire, erreurKPI, hideloadingInventaire } from './etat.js'
import { cities } from '../data/cities.js'

//affichage des  kpi 
async function affichageKPI() {
    const res = await loaddata()
    const kpi = CalculeKPI(res)
    document.getElementById("reference").textContent = kpi.reference
    document.getElementById("unite").textContent = kpi.unite
    document.getElementById("valeurStock").textContent = kpi.prixTotal + " DH"
    document.getElementById("critique").textContent = kpi.stockCritique
}



async function actualiserKPI() {
    showLoadingSectionKPI()
    try {
        await affichageKPI()
    } catch (error) {
        erreurKPI()
    } finally {
        HideLoadingSectionKPI()
    }
}
actualiserKPI()





const recherchee = document.getElementById("recherche")
const category = document.getElementById("categorySelect")
const tri = document.getElementById("sortSelect")

async function appliqueFilter() {
    showloadingInventaire()
    try {
        let recherche = recherchee.value.trim().toLowerCase()
        const res = await loaddata()
        let categorie = category.value
        let StockDATA = res.filter(plant =>
            plant.name.toLowerCase().includes(recherche) &&
            (categorie === "" || plant.category === categorie))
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
        const parent = document.getElementById("ParentCartes")
        afficheCartes(parent, StockDATA)
        actualiserKPI()
    } catch (error) {
        erreurInventaire()
        document.getElementById("ParentCartes").classList.add("hidden")
    } finally {
        hideloadingInventaire()
    }


}
function annulerFiltre() {
    recherchee.value = ""
    localStorage.setItem('recherche', "")
    category.value = ""
    localStorage.setItem("category", "")
    tri.value = ""
    localStorage.setItem('tri', "")
    appliqueFilter()
}

recherchee.value = localStorage.getItem('recherche')
category.value = localStorage.getItem('category')
tri.value = localStorage.getItem('tri')
appliqueFilter()
recherchee.addEventListener("input", () => {
    appliqueFilter()
    localStorage.setItem('recherche', recherchee.value)
})
category.addEventListener("change", () => {
    appliqueFilter()
    localStorage.setItem("category", category.value)
})
tri.addEventListener("change", () => {
    appliqueFilter()
    localStorage.setItem('tri', tri.value)
})
//rénisialiser les filtres 
const renisialiser = document.getElementById("renitialiser")
renisialiser.addEventListener('click', annulerFiltre)
// CRUD

// ajoute des plantes

//formulaire de creation des plantes

let nameCreation = false
let nameScienceCreation = false
let quantityCreation = false
let priceCreation = false
let imageCreation = true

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
    imageCreation = /^https?:\/\/[^\s/$.?#][^\s]*$/i.test(document.querySelector('[name="image-creation"]').value) || document.querySelector('[name="image-creation"]').value.trim() == ""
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
        showloadingInventaire()
        try {
            await AjoutCard(objet)
            appliqueFilter()
            actualiserKPI()
        } catch (error) {
            erreurInventaire()
        } finally {
            hideloadingInventaire()
        }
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
let Check_Quanity_Modify = true
let Check_Price_Modify = true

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


//affichage des info des plantes dans la modal 
parent.addEventListener('click', async (e) => {
    const btn = e.target.closest('.modify')
    if (!btn) return
    console.log(btn)
    let id = btn.dataset.id
    showloadingInventaire()
    try {
        let { data } = await GetCard(id)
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
    } catch (error) {
        erreurInventaire()
    } finally {
        hideloadingInventaire()
    }
})

//submit des info de modification 
const MODIFY = document.getElementById("btn-modify")
MODIFY.addEventListener("click", async (e) => {
    const ALERT_MODIFY = document.getElementById("alert-global-modify")
    const Check_Modify = Check_Quanity_Modify && Check_Price_Modify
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
        showloadingInventaire()
        try {
            document.getElementById("my_modal_5").close()
            await ModifyPlant(objet.id, objet)
            appliqueFilter()
            actualiserKPI()
        } catch (error) {
            erreurInventaire()
        } finally {
            hideloadingInventaire()
        }
        ALERT_MODIFY.classList.add("hidden")
    } else {
        ALERT_MODIFY.classList.remove("hidden")
    }

})

//delete

parent.addEventListener('click', async (e) => {
    const btn = e.target.closest('.delete')
    if (!btn) return
    let id = btn.dataset.id
    const swalWithBootstrapButtons = Swal.mixin({
        customClass: {
            confirmButton: "btn btn-success",
            cancelButton: "btn btn-danger"
        },
        buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "No, cancel!",
        reverseButtons: true
    }).then(async (result) => {
        if (result.isConfirmed) {
            swalWithBootstrapButtons.fire({
                title: "Deleted!",
                text: "Plante supprimer avec success.",
                icon: "success"
            });
            showloadingInventaire()
            try {
                await deletee(id)
                appliqueFilter()
                actualiserKPI()
            } catch (error) {
                erreurInventaire()
            } finally {
                hideloadingInventaire()
            }
        }
        else if (result.dismiss === Swal.DismissReason.cancel) {

            swalWithBootstrapButtons.fire({
                title: "Cancelled",
                text: "Plante n'a pas supprimer",
                icon: "error"
            });
        }
    });

})

//meteo
afficheCities(cities, document.getElementById("cities-MA"))

const citie = document.getElementById("cities-MA")
const BTNcities = document.getElementById("btn-meteo")
BTNcities.addEventListener('click', () => {
    selectcitie()

})

async function selectcitie() {
    const erreur = document.getElementById("eror-section")
    const InfoMeteo = document.getElementById("meteo-affiche")
    InfoMeteo.classList.remove("hidden")
    erreur.classList.add("hidden")
    const temperature = document.getElementById("temperature")
    const vent = document.getElementById("vent")
    const rain = document.getElementById("rain")
    const rique = document.getElementById("risque")
    const conseil = document.getElementById("conseil")
    let option = citie.selectedOptions[0]
    ShowLoadingMeteo()
    try {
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
    } catch (eror) {
        ErrorMeteo()
        Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Something went wrong!",
        });
    } finally {
        HideLoadingMeteo()
    }
}
selectcitie()


//gestion d'erreur

const actutalisationKPI = document.querySelector(".KPI")
actutalisationKPI.addEventListener('click', async (e) => {
    document.getElementById("eror-section-tableauBord").classList.add("hidden")
    document.getElementById("tableau-bord").classList.remove("hidden")
    actualiserKPI()
})

const actutalisationInventaire = document.querySelector(".Inventairee")
actutalisationInventaire.addEventListener('click', appliqueFilter())


//gestion des onglet
document.getElementById("KPI-Lien").addEventListener('click', () => {
    document.getElementById("Tableau-KPI").classList.remove("hidden")
    document.getElementById("Meteo-section").classList.add("hidden")
    document.getElementById("inventaire-section").classList.add("hidden")
})

document.getElementById("meteo-lien").addEventListener('click', () => {
    document.getElementById("Tableau-KPI").classList.add("hidden")
    document.getElementById("Meteo-section").classList.remove("hidden")
    document.getElementById("inventaire-section").classList.add("hidden")
})
document.getElementById("inventaire-lien").addEventListener('click', () => {
    document.getElementById("Tableau-KPI").classList.add("hidden")
    document.getElementById("Meteo-section").classList.add("hidden")
    document.getElementById("inventaire-section").classList.remove("hidden")
})

