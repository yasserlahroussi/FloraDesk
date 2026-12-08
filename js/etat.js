const erreur = document.getElementById("eror-section")
const InfoMeteo = document.getElementById("meteo-affiche")
const loading_section1 = document.querySelectorAll('#loading')
const info_section1 = document.querySelectorAll("#info-section1")
const loading_meteo = document.querySelectorAll("#loading-meteo")
const meteoState = document.querySelectorAll(".meteo")


export function showLoadingSectionKPI() {
    loading_section1.forEach((e) => {
        e.classList.remove("hidden")
    })
    info_section1.forEach((e) => {
        e.classList.add("hidden")
    })
}
export function showloadingInventaire() {
    document.getElementById("loading-inventaire").classList.remove("hidden")
    document.getElementById("ParentCartes").classList.add("hidden")
    const erreurtableau = document.getElementById("eror-section-tableauBord")
    erreurtableau.classList.add("hidden")
}
export function hideloadingInventaire() {
    document.getElementById("loading-inventaire").classList.add("hidden")
    document.getElementById("ParentCartes").classList.remove("hidden")
}
export function HideLoadingSectionKPI() {
    loading_section1.forEach((e) => {
        e.classList.add("hidden")
    })
    info_section1.forEach((e) => {
        e.classList.remove("hidden")
    })
}
export function ShowLoadingMeteo() {
    loading_meteo.forEach((btn) => {
        btn.classList.remove("hidden")
    })
    meteoState.forEach((btn) => {
        btn.classList.add("hidden")
    })
}
export function HideLoadingMeteo() {
    loading_meteo.forEach((btn) => {
        btn.classList.add("hidden")
    })
    meteoState.forEach((btn) => {
        btn.classList.remove("hidden")
    })
}
export function ErrorMeteo() {
    erreur.classList.remove("hidden")
    InfoMeteo.classList.add("hidden")
}


export function erreurInventaire() {
    document.getElementById("eror-section-inventaire").classList.remove("hidden")
    document.getElementById("ParentEmpty").classList.add("hidden")
    document.getElementById("ParentCartes").classList.add("hidden")
}

export function erreurKPI() {
    document.getElementById("eror-section-tableauBord").classList.remove("hidden")
    document.getElementById("tableau-bord").classList.add("hidden")
}