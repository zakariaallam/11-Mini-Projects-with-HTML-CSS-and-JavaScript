const btn = document.getElementById("btn")

btn.addEventListener("mouseover",(event)=>{
 const y =( event.pageY - btn.offsetTop)
const x = (event.pageX - btn.offsetLeft)

btn.style.setProperty("--xleft", x +"px")
btn.style.setProperty("--ytop", y + "px")
})