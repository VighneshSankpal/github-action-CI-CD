const test = require("node:test");
const assert = require("node:assert");
const { getJoke,JOCKS,pickNextJokeIndex } = require("../src/script");

test("returns the first joke", () => {
  assert.strictEqual(
    getJoke(0),
    "Do you know who is the smarted one in the world? \n Off course she your spouse!"
  );
});


test("returns the second jock",()=>{
    assert.strictEqual(getJoke(1),
    "Why Cars never fly? \n because the can run..."    
);

})

test("returns third jock",()=>(
    assert.strictEqual(getJoke(2),"Men have only one job, to do all jobs")
))

test("returns fallback when index is out of range", () => {
  assert.strictEqual(getJoke(-1), "No joke found!");
});


test("returns null when all jokes have already been shown", () => {
  const seen = new Set();

  for ( let i = 0; i< JOCKS.length; i++){

    
    seen.add(i);
  }

  const index = pickNextJokeIndex(seen, JOCKS.length);

  assert.strictEqual(index, null);
});

test("skips already-seen indices and records the new one", () => {
  const seen = new Set([0]);
  const rolls = [0, 0.5]; // with total = 3: 0 -> 0 (seen), 0.5 -> 1
  const fakeRandom = () => rolls.shift();

  const index = pickNextJokeIndex(seen, 3, fakeRandom);

  assert.strictEqual(index, 1);
  assert.strictEqual(seen.has(1), true);
});
