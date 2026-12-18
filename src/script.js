const JOCKS = [
    "Do you know who is the smarted one in the world? \n Off course she your spouse!",
    "Why Cars never fly? \n because the can run...",
    "Men have only one job, to do all jobs"
]


const getRandomJock = ()=>{
    let index  = Math.floor(Math.random()  * JOCKS.length)
    return JOCKS[index]
}

let btnHit = document.getElementById("btnHit")
let jock_section = document.getElementById("joke")


btnHit.addEventListener("click", ()=>{
    jock_section.textContent = getRandomJock()
})

