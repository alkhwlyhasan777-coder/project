let internal = document.querySelector(".tourist-areas .ternal")//The most famous internal flights
let externall = document.querySelector(".active")///The most famous external trips
let internalLocal = document.querySelector(".local ")
let internalGlobal = document.querySelector(".global ")
externall.addEventListener("click", () => {
    externall.classList.add("active")
    internal.classList.remove("active")
    internalLocal.style.display=  'block'
    internalGlobal.style.display='none' 

})
internal.addEventListener("click", () => {
    internal.classList.add("active")
    externall.classList.remove("active")
    internalLocal.style.display= 'none'
    internalGlobal.style.display= 'block'
})
