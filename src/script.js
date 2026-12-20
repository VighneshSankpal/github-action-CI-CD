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
  "Men have only one job, to do all jobs",
  "This is my joke big boy"
  "Shreyash patil."
];

const joke_craked = new Set()



function getJoke(index) {
  return JOCKS[index] || "No joke found!";
}



function pickNextJokeIndex(seen, total, randomFn = Math.random) {
  if (seen.size >= total) {
    return null;
  }

  let index = Math.floor(randomFn() * total);
  while (seen.has(index)) {
    index = Math.floor(randomFn() * total);
  }

  seen.add(index);
  return index;
}

function showRandomJoke() {
  const jock_section = document.getElementById("joke");
  const index = pickNextJokeIndex(joke_craked, JOCKS.length);

  if (index === null) {
    jock_section.textContent = "No New Jocks present..";
    return;
  }

  jock_section.textContent = getJoke(index);
}


if (typeof document !== "undefined") {
  const btnHit = document.getElementById("btnHitt");
  if (btnHit) {

    btnHit.addEventListener("click", showRandomJoke);
  }
}

if (typeof module !== "undefined") {
  module.exports = { JOCKS, getJoke,pickNextJokeIndex };
}
