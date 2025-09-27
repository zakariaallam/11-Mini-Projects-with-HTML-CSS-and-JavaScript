let btn_vidio = document.getElementById("btn_vidio")
let times = document.getElementById("times")
let active = document.getElementById("active")

btn_vidio.addEventListener("click",()=>{
    active.style.display = "block"
})

times.addEventListener("click",()=>{
    active.style.display = "none"
})