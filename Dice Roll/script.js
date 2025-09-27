let btn_roll = document.getElementById("btn_roll")

let dice = document.getElementById("dice")
let ul_elment = document.getElementById("ul_elment")
let list_result;
if(localStorage.dice_locale != null){
    list_result = JSON.parse(localStorage.dice_locale)
}else{
    list_result =[]
}
ul_list();
function roll_dice(){
    let result = Math.floor(Math.random() * 6)+1;
    let face_dice = get_face(result);
    dice.innerHTML = face_dice;
    list_result.push(result);
    localStorage.setItem("dice_locale", JSON.stringify(list_result))
}

function get_face(result){
    switch(result){
        case 1 : 
           return  "&#9856;"
        case 2 : 
           return  "&#9857;"
        case 3 : 
           return  "&#9858;"
        case 4 : 
           return  "&#9859;"
        case 5 : 
           return  "&#9860;"
        case 6 : 
           return  "&#9861;"
    }
}

function ul_list(){
   ul_elment.innerHTML = "";
   for(let i=0;i<list_result.length;i++){
    let list = document.createElement("li")
    list.innerHTML = `Roll ${i+1} : <span>${get_face(list_result[i])} </span>`
    ul_elment.appendChild(list)
   }
}
btn_roll.addEventListener("click",()=>{
   dice.classList.add("roll_animation")
   setTimeout(()=>{dice.classList.remove("roll_animation")},1000);
   roll_dice();
   ul_list();
})