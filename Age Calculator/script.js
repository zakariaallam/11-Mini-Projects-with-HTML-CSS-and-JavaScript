const btn_calcul = document.getElementById("btn_calcul")
const iput_data = document.getElementById("iput_data")
const chow_age =  document.getElementById("chow_age") 

let date = new Date().getFullYear()
function years(){
let year = ""
for(let i=0;i<4;i++){
    year += iput_data.value[i]
}
return year
}

btn_calcul.addEventListener("click",()=>{
  let div = date - +years()
  chow_age.innerHTML = `your age a ${div} years old`
})