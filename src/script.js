// const JOCKS = [
//     "Do you know who is the smarted one in the world? \n Off course she your spouse!",
//     "Why Cars never fly? \n because the can run...",
//     "Men have only one job, to do all jobs"
// ]


// const getRandomJock = ()=>{
//     let index  = Math.floor(Math.random()  * JOCKS.length)
//     return JOCKS[index]
// }

// let btnHit = document.getElementById("btnHit")
// let jock_section = document.getElementById("joke")


// btnHit.addEventListener("click", ()=>{
//     jock_section.textContent = getRandomJock()
// })



const JOCKS = [
  "Do you know who is the smarted one in the world? \n Off course she your spouse!",
  "Why Cars never fly? \n because the can run...",
  "Men have only one job, to do all jobs"
];

function getJoke(index) {
  return JOCKS[index] || "No joke found!";
}

function showRandomJoke() {
  const index = Math.floor(Math.random() * JOCKS.length);
  document.getElementById("joke").textContent = getJoke(index);
}

if (typeof document !== "undefined") {
  const btnHit = document.getElementById("btnHit");
  if (btnHit) {
    btnHit.addEventListener("click", showRandomJoke);
  }
}

if (typeof module !== "undefined") {
  module.exports = { JOCKS, getJoke };
}
