
const loading_section1 = document.querySelectorAll('#loading')
const info_section1 = document.getElementById("#info-section1")
const eror_section1 =document.getElementById('#eror-section1')
export function showLoadingSectionKPI() {
    loading_section1.forEach((e) => {
        e.classList.remove("hidden")
    })
    info_section1.forEach((e) => {
        e.classList.add("hidden")
    })
}
export function HideLoadingSectionKPI() {
    loading_section1.forEach((e) => {
        e.classList.add("hidden")
    })
    // info_section1.forEach((e) => {
    //     e.classList.remove("hidden")
    // })
}
export function ErorSection1(){
eror_section1.classList.remove("hidden")
document.getElementById("tableau-bord").classList.add("hidden")
}