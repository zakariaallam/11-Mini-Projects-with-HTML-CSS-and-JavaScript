const keyapi = "G2E5g_5rzblVyFUCZkP73kJSHLrWscCpI1vtD5qfdVE"

const input_search = document.getElementById("input_search")
const btn_search = document.getElementById("btn_search")
let chow_img = document.getElementById("chow_img")


input_search.addEventListener("keydown",(event)=>{
         if(event.key != 'Enter'){
           input_search.style.border = "none"
         }
    })

btn_search.addEventListener("click",()=>{
    let value = input_search.value
    chow_img.textContent = ""
    if(value != ""){
        get_image(value)
    }else{
        input_search.style.border = "red solid"
        input_search.classList.add("animation")
        setTimeout(()=>{
            input_search.classList.remove("animation")
        },1000)
    }
})

input_search.addEventListener("keydown",(event)=>{
   if(event.key == "Enter"){
      let value = input_search.value
    chow_img.textContent = ""
    if(value != ""){
        get_image(value)
    }else{
        input_search.style.border = "red solid 2px"
        input_search.style.outline = "none"
        input_search.classList.add("animation")
        setTimeout(()=>{
            input_search.classList.remove("animation")
        },1000)
    }
   }
})
let page = 1
async function get_image(value){
    try {
        let response = await fetch(`https://api.unsplash.com/search/photos?page=${page}&query=${value}&client_id=${keyapi}`)
        let result = await response.json() 
        for(let i=0;i<result.results.length;i++){
            let div = document.createElement("div")
            div.innerHTML = `<img src="${result.results[i].urls.full}" alt="bataux"><br>
           <a href="${result.results[i].links.download}" target="_blank" rel="noopener noreferrer"> ${result.results[i].alt_description}</a>`
           chow_img.appendChild(div)
        }
    } catch (error) {
        
    }
    
}