// Writes the M4's script: the AK-47 bundle with its gun swapped for the one in scene.js.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { editor, firstPerson, kit, view } from '../../engine/patch.mjs'

const here = import.meta.dirname
const ak = `${here}/../ak47-christmas/assets`

export default function make(out) {
  const bundle = editor('m4-blitzen', readFileSync(`${ak}/${readdirSync(ak).find((f) => /^ak47-.*\.js$/.test(f))}`, 'utf8'))
  const { swap, cut } = bundle

  const scene = readFileSync(`${here}/scene.js`, 'utf8').replace(/^[^]*?export default /, 'const M4=')
  // The defaults the AK's bundle imports from its own index script
  const defaults = '{floor:"#222325",far:"#17181a",line:"#3b3c3f",lineStrength:.55,vignette:.8,hover:{period:6.5}}'
  swap('import{t as _s}from"./index-BeohaEEC.js";', `${scene}\nconst _s=${defaults};`)

  // Sizes, attachment points and the magazine curve
  cut('yJ=.72,', 'eY=[[', 'yJ=M4.bore,bJ=M4.tip,xJ=M4.butt,SJ=vJ(...M4.shellFrom),CJ=vJ(...M4.triggerPin),wJ=vJ(...M4.bellsHang),TJ=vJ(...M4.antlerBase),EJ=M4.parents,')
  swap('tY=[.98,.1],nY=3.35,', 'tY=M4.mag.from,nY=M4.mag.length,')
  swap('r=-1.62+.7000000000000001*(n/rY)**1.05', 'r=M4.mag.angle+M4.mag.bend*(n/rY)**1.05')
  swap('cY={', 'cY={...M4.glyphs,')
  swap('[i,a,o]=n>4.3?[.72,.24,.24]:n>1.95?[.76,.8,.58]:[.44,.92,.66]', '[i,a,o]=M4.lights(n)')
  swap('vJ(n.x,n.x>1.95?.76:.44,0)', 'vJ(n.x,M4.lights(n.x)[0],0)')

  // Wrapping paper: snowflakes in staggered rows with dots between them
  swap('candy:v(()=>{', `wrap:v(()=>{
    let v=o.y.mul(1.9).toVar(),u=o.x.mul(1.9).add(Ev(v).mul(.5)).toVar(),x=hy(ny(u).sub(.5)).toVar(),y=hy(ny(v).sub(.5)).toVar(),
    m=r2(x,y),flake=r2(Y(n2(x,y),.06).mul(Y(m,.34)),Y(hy(x.sub(y)),.075).mul(Y(m,.23))),dot=Y(_y(U(x.sub(.5),y)),.1),
    k=r2(flake,dot).toVar(),e=f().toVar(),sheen=p(_(),t.sweep);
    return[d().mul(.86).add(e.mul(.1)).add(k.mul(.08)).add(sheen.glow.mul(.16)).add(sheen.core.mul(.2)),X(a.x,B(fq.flake),k)]
  }),nose:v(()=>[d().mul(.55).add(t.glowing.mul(.2)).add(.1)]),candy:v(()=>{`)

  // Colours only the M4 has, so its paper can change while the holly stays green
  swap('dq={gun:uq(', 'dq={...Object.fromEntries(Object.entries(M4.colours).map(([k,v])=>[k,uq(v)])),gun:uq(')

  // The gun
  cut('(r=t(`receiver`)).next().add(`coat`', 'for(let e=0;e<5;e++)gY(t(`sweet`+e)', `M4.build(${kit},t,M4);
    (r=t("lights")).next().add("matte",new Cd(pY,320,.03,5),"green",{bias:-.04,crease:1.4});
    hY.forEach(({p:e,out:t,colour:n},i)=>{let a=new tr().setFromUnitVectors(vJ(0,1,0),t),o=e.clone().addScaledVector(t,-.11);
      r.next().add("bulb",new xd(.095,10,8).scale(1,1.4,1).applyQuaternion(a).translate(e.x,e.y,e.z),mY[n],{aux:()=>[i,0,0],crease:1.5});
      r.next().add("matte",new pl(.06,.06,.09,7).applyQuaternion(a).translate(o.x,o.y,o.z),"green",{bias:.08})});`)

  // Buttons, views, colours
  cut('aZ=[{id:`lights`', 'oZ=.45', 'aZ=M4.extras,')
  cut('lZ=Object.entries({mag:', '...Object.fromEntries(Array.from({length:5}', 'lZ=Object.entries({...M4.apart,')
  swap('{from:[1,-.4]}', '{from:[.7,-.6]}')
  swap('sweet|plate|trigger|selector|holly|brake|leaf|charger|foot', 'sweet|plate|trigger|selector|holly|brake|nose|charger|foot')
  cut('fZ=new Set([', 'pZ=/^', 'fZ=new Set(M4.setByExtras),')
  cut('vr=[{name:', 'xr=nZ(', `vr=[...M4.views,${JSON.stringify(view)}],`)
  swap('dX={', 'dX={...M4.icons,')
  swap('],_X=Object.assign(', '];gX=M4.themes(hX,gX[2],gX[4]);var _X=Object.assign(')

  // The red nose glows with the lights
  swap('0,r,4,.5*a)})', '0,r,4,.5*a)}),O.hat.u>.98&&l.glowing.value>.02&&p.puff(C.groups.nose.localToWorld(Se.set(6.8,yJ,0)),1.1,0,0,4,.45*l.glowing.value)')

  // Framing and movement
  swap('-.55+.25*ne(`hat`)*(1-xt.u)', '-.35+.5*ne(`hat`)*(1-xt.u)')
  swap('[3,-3.45],[-2.4,-1.8]]', '[1.4,-3.2],[-2.5,-1.8],[-1.5,2.4]]')
  swap('rt(5.6,1.7+.9*ne(`hat`)),rt(-5.1,-1.4-.5*ne(`trims`))', 'rt(4.9,2.3+1.9*ne(`hat`)),rt(-5.9,-1)')
  swap('rt(3,4.5*e)', 'rt(3,5*e),rt(5,1.6+4.7*e)')
  swap('set(-1.25*a,0,0)', 'set(-.95*a,0,0)')
  swap('t.position.set(1.8*o,', 't.position.set(.3*o,')
  swap('de(t,.42*s,{x:1.4,y:0})', 'de(t,.12*s,{x:1.2,y:-.4})')

  swap('A pixel art AK-47 in 3D, dressed up for Christmas with fairy lights, snow and a candy cane magazine.', 'A pixel art M4 in 3D, wrapped as a Christmas present, with reindeer antlers and a red nose.')
  for (const key of ['look', 'theme', 'kit', 'sound']) swap(`\`ak47-${key}\``, `\`m4-${key}\``)

  firstPerson(bundle, {
    rounds: 30,
    hip: [-5.7, 2.9, -2.5], // where your eye is, from the gun
    aim: [-2.9, 2.17, 0],
    clear: ['snowCover', 'hat', 'bow'], // in the way of the sights
    grip: [-1.95, -1],
    hand: { x: 2.9, bottom: 0, half: 0.7 },
    mag: [0.9, -2],
  })

  mkdirSync(`${out}/assets`, { recursive: true })
  writeFileSync(`${out}/assets/m4.js`, bundle.code)
}
