let counter = 0
let running = false
let interval

const north = document.querySelector(".north")
const south = document.querySelector(".south")
const east = document.querySelector(".east")
const west = document.querySelector(".west")

const northCar = document.querySelector(".northCar")
const southCar = document.querySelector(".southCar")
const eastCar = document.querySelector(".eastCar")
const westCar = document.querySelector(".westCar")

function clearLights(){

document.querySelectorAll(".light").forEach(l=>{
l.classList.remove("active")
})

}

function activate(lightGroup,color){

clearLights()

lightGroup.querySelector(`.${color}`).classList.add("active")

}

function moveCars(direction){

if(direction==="vertical"){

northCar.style.top="220px"
southCar.style.bottom="220px"

counter+=2

}

if(direction==="horizontal"){

eastCar.style.right="220px"
westCar.style.left="220px"

counter+=2

}

document.getElementById("counter").textContent=counter

setTimeout(resetCars,3000)

}

function resetCars(){

northCar.style.top="-20px"
southCar.style.bottom="-20px"
eastCar.style.right="-20px"
westCar.style.left="-20px"

}

function startSystem(){

if(running) return

running=true

let state=0

interval=setInterval(()=>{

if(state===0){

activate(north,"green")
activate(south,"green")

moveCars("vertical")

}

if(state===1){

activate(north,"yellow")
activate(south,"yellow")

}

if(state===2){

activate(east,"green")
activate(west,"green")

moveCars("horizontal")

}

if(state===3){

activate(east,"yellow")
activate(west,"yellow")

}

state++

if(state>3) state=0

},4000)

}

function stopSystem(){

running=false
clearInterval(interval)
clearLights()

}

function emergency(){

clearLights()

north.querySelector(".green").classList.add("active")
south.querySelector(".green").classList.add("active")

moveCars("vertical")

}

function toggleNight(){

document.body.classList.toggle("night")

}