const apikey = "3f0dfbf363946c8e00f0ef6d4265f7a4"


const city = document.getElementById("city")
const btn_weather = document.getElementById("btn_weather")
const img_icon = document.getElementById("img_icon")
const ciliceus = document.getElementById("ciliceus")
const condition = document.getElementById("condition")
const active = document.getElementById("active")
const humidity = document.getElementById("humidity")
const speed = document.getElementById("speed")

city.addEventListener("keyup",()=>{
    city.style.border = "solid rgb(197, 196, 196) 1px"
})
btn_weather.addEventListener("click",()=>{
    let value = city.value
    if(value != ""){
    city.style.border = "solid rgb(197, 196, 196) 1px"
      get_weather(value)
    }else{
       city.style.border = "red solid"
       city.classList.add('animation')
       setTimeout(()=>{
        city.classList.remove('animation')
       },1000)
    }
})


async function get_weather(value){

    try {
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${value}&appid=${apikey}&units=metric`)

        if(!response.ok){
            throw new Error("Network response is not ok");
        }
        let data = await response.json()

        ciliceus.textContent = data.main.temp
        condition.textContent = data.weather[0].description
        img_icon.src =`https://openweathermap.org/img/wn/${data.weather[0].icon}.png` 
        active.style.display = "block"
        humidity.textContent =`humidity : ${data.main.humidity}`
        speed.textContent = `wind speed : ${data.wind.speed}`
        console.log(data)
    } catch (error) {
        
    }
}