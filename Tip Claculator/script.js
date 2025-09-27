let amont = document.getElementById("amont")
let Porsentage = document.getElementById("Porsentage")
let btn_clacul = document.getElementById("clacul")
let total = document.getElementById("total")


btn_clacul.addEventListener("click",()=>{
  let result =(+amont.value + +Porsentage.value) + " DH" 
  total.textContent = result
})