const btn_gmae = document.querySelectorAll("button")
const check_win = document.getElementById("check_win")
const scor_computer = document.getElementById("scor_computer")
const scor_player = document.getElementById("scor_player")

check_win.style.display = "none"
function computer_turn(){
    let random = Math.floor(Math.random()*3)+1
    let resulta = get_choi(random)
    return resulta;
}
function get_choi(random){
   switch(random){
    case 1 :
        return "&9994#";
    case 2 :
        return "&#9995";
    case 3 :
        return "&#9996";        
   }
}
let cuont_cmputer = 1
let cuont_play = 1
for(let i=0;i<btn_gmae.length;i++){
    btn_gmae[i].addEventListener("click",()=>{
        let choi_computer = computer_turn();
        if(get_choi(i+1) == choi_computer){
            check_win.style.display = "block"
           check_win.textContent = "tie"
        }else if(get_choi(i+1) == "&9994#" && choi_computer == "&#9995" ||get_choi(i+1) == "&#9995" && choi_computer == "&#9996" || get_choi(i+1) == "&#9996" && choi_computer == "&#9994"){
            check_win.textContent = "lose"
            check_win.style.display = "block"
            scor_computer.textContent = cuont_cmputer
            cuont_cmputer++
        }else if(get_choi(i+1) == "&9995#" && choi_computer == "&#9994" ||get_choi(i+1) == "&#9996" && choi_computer == "&#9995" || get_choi(i+1) == "&#9994" && choi_computer == "&#9996"){
            check_win.textContent = "win"
            check_win.style.display = "block"
            scor_player.textContent = cuont_play
            cuont_play++
        }
    })
}
