// Edits a weapon's prebuilt bundle at build time. Every edit must match exactly once,
// so a new bundle fails here instead of on the page.
import { readFileSync } from 'node:fs'

export function editor(weapon, code) {
  const find = (text, from = 0) => {
    const at = code.indexOf(text, from)
    if (at < 0) throw new Error(`${weapon}: the bundle no longer contains: ${text.slice(0, 80)}`)
    return at
  }
  return {
    get code() { return code },
    swap(from, to) {
      const at = find(from)
      if (code.indexOf(from, at + 1) >= 0) throw new Error(`${weapon}: found twice in the bundle: ${from.slice(0, 80)}`)
      code = code.slice(0, at) + to + code.slice(at + from.length)
    },
    // Replaces from `start` up to, not including, `end`.
    cut(start, end, to) {
      const at = find(start)
      code = code.slice(0, at) + to + code.slice(find(end, at + start.length))
    },
    append(text) { code += text },
  }
}

// The bundle's shape helpers under readable names, for use inside its scene function.
export const kit = `{
  plate:dJ,across:fJ,box:pJ,disc:mJ,lathe:hJ,coil:gJ,words:lY,mound:dY,sweet:gY,magAt:aY,magSide:sY,V:vJ,bore:yJ,
  tube:(a,b,r)=>new Cd(new au(a,b),2,r,6),ball:(...a)=>new xd(...a),torus:(...a)=>new Sd(...a),curve:p=>new Tl(p),
  mesh(p,i){let s=new os;return s.setAttribute("position",new yo(p,3)),s.setIndex(i),s},
  limb(a,b,r,R){let d=b.clone().sub(a),l=d.length();return new pl(R,r,l,16).applyQuaternion(new tr().setFromUnitVectors(vJ(0,1,0),d.normalize())).translate((a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2)}
}`

const icon = `fps:[".............","......#......","......#......","......#......",".............",".###..#..###.",".............","......#......","......#......","......#......",".............","............."],`

export function firstPerson({ swap, append }, cfg) {
  swap('for(let e=0;e<5;e++)gY(t(`sweet`+e)', `fpsArms(${kit},t,${JSON.stringify(cfg)});for(let e=0;e<5;e++)gY(t(\`sweet\`+e)`)
  swap('dX={', `dX={${icon}`)
  swap('tZ=Math.PI*2,', 'fpsNear=q(14),tZ=Math.PI*2,')
  // The engine fixed the camera's near distance into its shaders
  swap('ae=e=>B(b*x).div(B(x).sub(y.sample(e).r.mul(x-b)))', 'ae=e=>fpsNear.mul(x).div(B(x).sub(y.sample(e).r.mul(B(x).sub(fpsNear))))')

  swap('let aa=!1,sa=', `let fps=firstPerson({
    V:nZ,Q:tr,canvas:r,camera:o,near:fpsNear,centre:xr,
    groups:()=>T.map(e=>e.groups),swap:()=>k.t,shoot:()=>ut(),reload:()=>pt(),home:()=>_r(),
    cut:e=>{li.U.cut.value=e},hold:e=>{e?ct()&&Object.assign(st,{by:"hand",wait:.17,next:0}):st.by=null},
    prepare(){la.t=-1,Ct(!1),xt.p=0,or(),vn=-1,na?.mark(vr.length),pn=1,on.set(0,0),it.far=99,xe.length=0},
    release(){st.by=null,it.far=99,xe.length=0,pi=!0}
  },${JSON.stringify(cfg)}),aa=!1,sa=`)

  // Camera and pose
  swap('y.quaternion.copy(Et),(ce.a||k.tilt)&&', 'y.quaternion.copy(fps.on?fps.pose(t):Et),(ce.a||!fps.on&&k.tilt)&&')
  swap('ce.a+k.tilt*.2)).multiply(Te.setFromAxisAngle(cn,k.tilt*-.3))', 'fps.climb(ce.a)+(fps.on?0:k.tilt*.2))).multiply(Te.setFromAxisAngle(cn,fps.on?0:k.tilt*-.3))')
  swap('o.near=14,o.updateProjectionMatrix()', 'o.near=14,fps.on&&(li.U.off.value.set(0,0),fps.camera([y,...w.map(e=>e.sword)],{x:nt.x*ce.back,y:nt.y*ce.back,z:nt.z*ce.back,up:ce.up})),o.updateProjectionMatrix()')
  swap('m.unit.value=Cn,', 'm.unit.value=fps.on?fps.unit(Sn):Cn,')

  swap('l.glowing.value>.02&&hY.forEach', 'l.glowing.value>.02&&!fps.hides("lights")&&hY.forEach')

  // Snowballs fly into the distance
  swap('dt=e=>{let t=o.position.z-13.6', 'dt=e=>{if(fps.on)return dt.k=1,e;let t=o.position.z-13.6')
  swap('Se.z<=-6.5?', 'Se.z<=(fps.on?-45:-6.5)?')
  swap('(SY-it.at.z)/it.dir.z', '((fps.on?-45:SY)-it.at.z)/it.dir.z')
  swap(':Se.z>o.position.z-14.6&&(d=!1)', ':!fps.on&&Se.z>o.position.z-14.6&&(d=!1)')
  swap('it.dir.copy(nt)', 'it.dir.copy(fps.on?fps.shot(rt):nt)')
  swap('it.fast=30*', 'it.fast=(fps.on?80:30)*')

  // Firing, reloading, controls
  swap('if(ye.t<(t?.05:.13)||!li)return;', 'if(ye.t<(t?.05:.13)||!li)return;if(fps.on&&!fps.spend())return;')
  swap('||(k.same=!0,k.t=0)}', '||(k.same=!0,k.t=0,fps.reloading())}')
  swap('fr=e=>{', 'fr=e=>{if(fps.on)return fps.down(e);')
  swap('pr=e=>{let t=sn', 'pr=e=>{if(fps.on)return fps.move(e);let t=sn')
  swap('mr=e=>{', 'mr=e=>{if(fps.on)return fps.up(e);')
  swap('e.preventDefault(),rr(Math.exp', 'e.preventDefault(),fps.on||rr(Math.exp')
  swap('n=aZ.find(e=>e.key===t);if(t===` `)', 'n=aZ.find(e=>e.key===t);if(fps.key(e,t))return;if(t===` `)')
  swap('Ct=t=>{', 'Ct=t=>{t&&fps.on&&_r();')
  swap('hr=()=>{', 'hr=()=>{fps.leave();')
  swap('wr=t=>{', 'wr=t=>{if(vr[t].fps)return fps.enter();fps.leave();')
  append(readFileSync(`${import.meta.dirname}/first-person.js`, 'utf8').replace(/^/, '\n'))
}

export const view = { name: 'First person', icon: 'fps', fps: true }
