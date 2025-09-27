const pounde = document.getElementById("pounde")
const kg = document.getElementById("kg")

pounde.addEventListener("keydown",(event)=>{
    if(event.key == "Enter"){
        if(pounde.value != ""){
          let result = eval(pounde.value * 0.45359237)
          kg.textContent = result + "kg"
          setTimeout(()=>{
           kg.textContent = 0
           pounde.value = ""
          },6000)
        }else{
            pounde.style.border = "red solid 2px "
        }
    }
})