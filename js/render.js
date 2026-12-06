//affichage cartes, KPIs, états
export function afficheCartes(parent, data) {
    parent.textContent = ""
    parent.classList.remove("hidden")
    if (data.length > 0) {
        document.getElementById("ParentEmpty").classList.add("hidden")
        const erreur = document.getElementById("eror-section-inventaire")
        erreur.classList.add("hidden")
        for (let i = 0; i < data.length; i++) {
            const carte = document.createElement("div")
            carte.classList = " carte relative  max-w-xs bg-green-50 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            //partie image
            const image = document.createElement("img")
            image.classList = "w-full h-48 object-cover"
            image.setAttribute("src", data[i].image)
            //span de produit moin de 5 en quantité 
            const span = document.createElement("span")
            span.textContent = "En stock critique"
            span.classList = "absolute top-3 left-3 z-10 bg-orange-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow-md"
            //partie titre et info
            const partieText = document.createElement("div")
            partieText.classList = "p-5 flex flex-col gap-4"
            //partie titre
            const partieTitre = document.createElement("div")
            partieTitre.classList = "flex flex-col gap-1"
            //titre
            const titre = document.createElement("h4")
            titre.classList = "text-2xl font-semibold text-green-900"
            titre.textContent = data[i].name
            //titre scientific
            const titreScientific = document.createElement("p")
            titreScientific.classList = "text-base italic font-light text-gray-600"
            titreScientific.textContent = data[i].scientificName
            //category
            const category = document.createElement("span")
            category.classList = "inline-block w-fit text-sm font-medium bg-green-200 text-green-800 px-3 py-1 rounded-full"
            category.textContent = data[i].category
            //partie titre apped childs
            partieTitre.append(titre, titreScientific, category)
            //partie info
            const partieInfo = document.createElement("div")
            partieInfo.classList = "grid grid-cols-3 gap-2 bg-white rounded-xl p-3 text-center"
            //partie stock
            const partieStock = document.createElement("div")
            partieStock.classList = "flex flex-col"
            //partie prix
            const partiePrice = document.createElement("div")
            partiePrice.classList = "flex flex-col"
            //partie Exposition
            const partieExposition = document.createElement("div")
            partieExposition.classList = "flex flex-col"
            //stock element
            const stockTitle = document.createElement("span")
            stockTitle.classList = "text-xs uppercase text-gray-500"
            stockTitle.textContent = "Stock"
            const stockValue = document.createElement("span")
            stockValue.classList = "font-semibold text-gray-900"
            stockValue.textContent = data[i].quantity
            //append stock
            partieStock.append(stockTitle, stockValue)
            //prix element
            const prixTitle = document.createElement("span")
            prixTitle.classList = "text-xs uppercase text-gray-500"
            prixTitle.textContent = "Prix"
            const prixValue = document.createElement("span")
            prixValue.classList = "font-semibold text-gray-900"
            prixValue.textContent = data[i].price
            //append price
            partiePrice.append(prixTitle, prixValue)
            //Exposition element
            const expositionTilte = document.createElement("span")
            expositionTilte.classList = "text-xs uppercase text-gray-500"
            expositionTilte.textContent = "Exposition"
            const expositionValue = document.createElement("span")
            expositionValue.classList = "font-semibold text-gray-900"
            expositionValue.textContent = data[i].exposition
            //append exposition 
            partieExposition.append(expositionTilte, expositionValue)
            //append to partie info
            partieInfo.append(partieStock, partiePrice, partieExposition)
            //partie des btn
            const partieBtn = document.createElement("div")
            partieBtn.classList = "grid grid-cols-2 gap-8"
            //partie suppimer 
            const partieSupprimer = document.createElement("div")
            //partie modify 
            const partieModify = document.createElement("div")
            //btn supprimer 
            const btnSupprimer = document.createElement("button")
            btnSupprimer.classList = "delete flex-1 w-full py-2 rounded-xl bg-red-100 text-red-700 font-medium hover:bg-red-200 transition-colors"
            btnSupprimer.textContent = "Supprimer"
            btnSupprimer.setAttribute("data-id", data[i].id)
            //btn modify
            const btnModify = document.createElement("button")
            btnModify.classList = "modify flex-1 py-2 w-full rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition-colors"
            btnModify.textContent = "Modifier"
            btnModify.setAttribute("data-id", data[i].id)
            //append btn
            partieSupprimer.append(btnSupprimer)
            partieModify.append(btnModify)
            partieBtn.append(partieSupprimer, partieModify)
            // append to partie text
            partieText.append(partieTitre, partieInfo, partieBtn)
            //append to carte 
            if (data[i].quantity > 5) {
                carte.append(image, partieText)
            } else {
                carte.append(span, image, partieText)
            }

            //append to parent 
            parent.append(carte)

        }
    } else {
        document.getElementById("ParentEmpty").classList.remove("hidden")
    }
}


// calcule des kpi 
export function CalculeKPI(data) {
    const erreurtableau = document.getElementById("eror-section-tableauBord")
    erreurtableau.classList.add("hidden")
     document.getElementById("tableau-bord").classList.remove("hidden")
    const reference = data.length
    const unite = data.reduce((total, plante) => Number(total) + Number(plante.quantity), 0)
    const prixTotal = data.reduce((total, plante) => total + plante.quantity * plante.price, 0)
    const stockCritique = data.filter(p => p.quantity < 5).length
    return { reference, unite, prixTotal, stockCritique }
}

export function afficheCities(data, parent) {
    for (let i = 0; i < data.length; i++) {
        const option = document.createElement("option")
        option.textContent = data[i].city
        option.setAttribute("data-lat", data[i].lat)
        option.setAttribute("data-long", data[i].long)
        parent.append(option)
    }
}
