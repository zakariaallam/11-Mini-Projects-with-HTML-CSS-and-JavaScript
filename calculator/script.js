let inp = document.getElementById("inp")
let btns = document.querySelectorAll("button")

for(let i=0;i<btns.length;i++){
    btns[i].addEventListener("click",()=>{
        if(btns[i].textContent != "C" && btns[i].textContent != "="){
           inp.value += btns[i].textContent
        }else if(btns[i].textContent == "C"){
             inp.value = "";
        }else if(btns[i].textContent == "="){
            inp.value = eval(inp.value)
        }
        
    })
}