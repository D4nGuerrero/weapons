// Adds the first-person view to the AK-47's prebuilt bundle.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { editor, firstPerson, view } from '../../engine/patch.mjs'

export default function make(out) {
  const file = `${out}/assets/${readdirSync(`${out}/assets`).find((f) => /^ak47-.*\.js$/.test(f))}`
  const bundle = editor('ak47-christmas', readFileSync(file, 'utf8'))
  bundle.swap('at:()=>[-4.1,-.35,0],span:5.4}]', `at:()=>[-4.1,-.35,0],span:5.4},${JSON.stringify(view)}]`)
  firstPerson(bundle, {
    rounds: 30,
    hip: [-5.7, 2.7, -2.5], // where your eye is, from the gun
    aim: [-2.6, 1.62, 0],
    clear: ['hat', 'lights', 'snowHand', 'snowCover'], // in the way of the sights
    grip: [-1.85, -0.95],
    hand: { x: 3, bottom: 0.02, half: 0.45 },
    mag: [1.6, -2],
  })
  writeFileSync(file, bundle.code)
}
