const test = require("node:test");
const assert = require("node:assert");
const { getJoke } = require("../src/script");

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


