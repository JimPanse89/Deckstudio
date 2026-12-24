// Offline checks for the distributed Scriptable script. Run with node test.cjs.
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8')
const src = read('Deckstudio2.js')
const AsyncFunction = (async () => {}).constructor
for (const file of ['Deckstudio2.js', 'Deckstudio_Starttest.js']) {
  new AsyncFunction(read(file)) // Compile only. Scriptable provides top-level await.
}
const end = src.indexOf('async function request(')
assert.ok(end > 0)
const { deckLink, parseMana, stats } = new Function(
  src.slice(0, end) + '\nreturn {deckLink, parseMana, stats}'
)()
const url = 'https://manabox.app/decks/demo_only'
assert.equal(deckLink(' ' + url + '/?x=1 '), url)
for (const bad of ['', 'http://manabox.app/decks/abc', 'https://example.org/decks/abc', url + '/other']) {
  assert.throws(() => deckLink(bad))
}
const deck = { name: 'Demo', cards: [
  {boardCategory: 0, name: 'Test Commander', quantity: 1, colorIdentity: 'WU'},
  {boardCategory: 3, name: 'Test Card', quantity: 99},
  {boardCategory: 5, name: 'Ignored', quantity: 7}
]}
const page = count => "<astro-island props='" + JSON.stringify({deck}) +
  "'></astro-island> " + count + " cards Mana Value Average 2,85"
const result = parseMana(page(100), url)
assert.equal(result.count, 100)
assert.equal(result.verified, true)
assert.equal(result.colors, 'U W')
assert.equal(result.mv, '2.85')
assert.deepEqual(result.payload.main, [{card:'Test Card', quantity:99}])
assert.equal(parseMana(page(99), url).verified, false)
assert.throws(() => parseMana('', url))
assert.deepEqual(stats({bracketTag:'R', cards:[{gameChanger:true}], combos:[]}),
  {bracket:'4', gc:'1', two:'0'})
assert.throws(() => stats({}))
console.log('PASS | syntax, URL checks, ManaBox fixture, stats')
