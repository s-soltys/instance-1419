import * as T from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

const tau = Math.PI * 2

// Batch by material so the second camera for the sea does not pay per rib.
function structure(root) {
  const batches = new Map()
  function place(material, geometry, x, y, z, turn = 0) {
    geometry.rotateZ(turn)
    geometry.translate(x, y, z)
    if (!batches.has(material)) batches.set(material, [])
    batches.get(material).push(geometry)
  }
  function block(mat, w, h, d, ...at) {
    place(mat, new T.BoxGeometry(w, h, d), ...at)
  }
  function arc(mat, radius, tube, theta, ...at) {
    place(
      mat,
      new T.TorusGeometry(
        radius,
        tube,
        6,
        Math.ceil((96 * theta) / tau),
        theta,
      ),
      ...at,
    )
  }
  function finish() {
    for (const [mat, geometries] of batches) {
      root.add(new T.Mesh(mergeGeometries(geometries), mat))
    }
  }
  return { place, block, arc, finish }
}

// A pleated lampshade, an empty chair and the misplaced spectacles.
export function bedside(brass, stone) {
  const group = new T.Group()
  group.position.y = 0.12
  const { block, place, arc, finish } = structure(group)
  const fabric = new T.MeshStandardMaterial({
    color: 0x759092,
    roughness: 0.92,
  })
  const shade = new T.MeshStandardMaterial({
    color: 0xffe6be,
    emissive: 0xffaa55,
    emissiveIntensity: 0.94,
    flatShading: true,
    side: T.DoubleSide,
  })
  const gold = new T.MeshBasicMaterial({ color: 0xffdc83 })
  block(stone, 1.14, 0.16, 1.05, -0.56, 0.54, 0)
  block(fabric, 1.02, 0.16, 0.92, -0.56, 0.68, 0.01)
  block(stone, 1.12, 1.46, 0.17, -0.56, 1.24, -0.46)
  for (let i = 0; i < 6; i++)
    block(fabric, 0.15, 1.16, 0.19, -0.98 + 0.167 * i, 1.34, -0.34)
  for (const s of [-1, 1]) {
    const x = -0.56 + s * 0.55
    block(brass, 0.06, 2, 0.07, x, 1, -0.46)
    block(brass, 0.06, 1.04, 0.07, x, 1.04 * 0.5, 0.41)
    block(stone, 0.16, 0.088, 1.2, x, 1.06, 0)
  }
  block(stone, 1.21, 0.88, 0.86, 0.81, 0.56, -0.01)
  for (let i = 0; i < 3; i++) {
    block(brass, 1.14, 0.23, 0.04, 0.81, 0.29 + i * 0.26, 0.43)
    block(stone, 1.11, 0.2, 0.048, 0.81, 0.29 + i * 0.26, 0.43)
    block(brass, 0.2, 0.043, 0.125, 0.81, 0.29 + i * 0.26, 0.48)
  }
  for (const s of [-1, 1])
    block(brass, 0.055, 0.14, 0.72, 0.81 + 0.54 * s, 0.07, 0)
  block(brass, 1.31, 0.068, 0.95, 0.81, 1.02, 0)
  const cylinder = (r1, r2, h, y) =>
    place(brass, new T.CylinderGeometry(r1, r2, h, 36), 0.88, y, -0.15)
  cylinder(0.21, 0.26, 0.073, 1.09)
  cylinder(0.059, 0.16, 0.13, 1.19)
  cylinder(0.036, 0.036, 1.46, 1.91)
  const pleats = new T.CylinderGeometry(0.41, 0.72, 0.85, 112, 1, true)
  const p = pleats.attributes.position
  for (let i = 0; i < p.count; i++) {
    const scale = (i % 113) % 2 ? 1.035 : 1
    p.setX(i, p.getX(i) * scale)
    p.setZ(i, p.getZ(i) * scale)
  }
  pleats.computeVertexNormals()
  place(shade, pleats, 0.88, 2.38, -0.15)
  for (const [r, y] of [
    [0.735, 1.95],
    [0.42, 2.81],
  ]) {
    place(
      brass,
      new T.TorusGeometry(r, 0.024, 6, 72).rotateX(Math.PI / 2),
      0.88,
      y,
      -0.15,
    )
  }
  block(brass, 0.012, 0.51, 0.012, 1.27, 1.71, 0.04)
  place(gold, new T.SphereGeometry(0.038, 8, 6), 1.27, 1.46, 0.04)
  for (const dx of [-0.118, 0.118]) {
    arc(gold, 0.096, 0.009, tau, 0.62 + dx, 1.16, 0.31)
    block(brass, 0.015, 0.013, 0.275, 0.62 + dx * 1.78, 1.16, 0.175)
  }
  block(gold, 0.059, 0.014, 0.014, 0.62, 1.16, 0.31)
  finish()
  return group
}

function vault(group, stone, brass) {
  const lit = new T.MeshBasicMaterial({ color: new T.Color(0.14, 1.55, 1.9) })
  const { block, arc, finish } = structure(group)
  // High ribs converge on a submerged rose window.
  for (let i = -6; i <= 4; i++) {
    const z = 5.8 * i - 3
    for (const side of [-1, 1]) {
      const x = side * 7.7
      block(stone, 1.34, 6.6, 1.5, x, 3, z)
      block(stone, 2, 1.2, 2, x, 0.38, z)
      for (let j = -2; j <= 2; j++)
        block(brass, 0.074, 5.25, 0.25, x + 0.22 * j, 3.55, z + 0.79)
      for (const h of [1.01, 5.84, 6.17])
        block(brass, 1.68, 0.105, 1.75, x, h, z)
      block(lit, 0.052, 5, 0.06, x - side * 0.694, 3.51, z + 0.52)
      block(stone, 1.03, 20, 1.82, x + side * 6.6, 9, z - 2.9)
      block(lit, 0.1, 18, 0.16, x + side * 6.06, 9, z - 2.9)
      block(stone, 0.1, 0.26, 5.93, x - 0.65 * side, 6, z)
    }
    arc(stone, 7.7, 0.64, Math.PI, 0, 6, z)
    arc(brass, 7.2, 0.154, Math.PI, 0, 6, z + 0.41)
    arc(lit, 7.03, 0.026, Math.PI, 0, 6, z + 0.41)
  }
  for (let i = 0; i < 3; i++) {
    const z = -3 - i * 4.6,
      r = 4.4 + i * 0.48
    for (const s of [-1, 1]) {
      block(stone, 0.48, 4.23, 0.43, s * r, 2, z)
      block(brass, 0.065, 4.11, 0.12, s * (r - 0.26), 2, z + 0.19)
      block(lit, 0.035, 3.96, 0.07, s * (r - 0.34), 2, z + 0.1)
    }
    arc(stone, r, 0.26, Math.PI, 0, 4, z)
    arc(brass, r - 0.26, 0.054, Math.PI, 0, 4, z + 0.18)
    arc(lit, r - 0.34, 0.025, Math.PI, 0, 4, z + 0.1)
  }
  finish()
  const rose = new T.Group()
  group.add(rose)
  rose.position.set(0, 5.3, -17)
  const trim = structure(rose)
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * tau
    trim.arc(brass, 2.26, 0.051, tau, 2.44 * Math.cos(a), 2.44 * Math.sin(a), 0)
    trim.arc(lit, 2.15, 0.016, tau, 2.44 * Math.cos(a), 2.44 * Math.sin(a), 0)
  }
  trim.arc(lit, 4.9, 0.05, tau, 0, 0, 0)
  trim.arc(brass, 5.06, 0.12, tau, 0, 0, 0)
  trim.finish()

  // Shafts of light between the columns. Each veil tapers into the water.
  const beams = new T.ShaderMaterial({
    uniforms: { time: { value: 0 } },
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `
      varying vec2 v;
      void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }
    `,
    fragmentShader: `
      uniform float time;
      varying vec2 v;
      void main(){
        float x=v.x+.024*sin(time*.27+v.y);
        float ray=.48+.17*sin(x*12.+time*.31)+.17*sin(x*47.-time*.2)+.18*sin(x*121.+time*.19);
        float fade=sin(v.x*3.14159)*smoothstep(0.,.26,v.y)*(1.-smoothstep(.72,1.,v.y));
        gl_FragColor=vec4(.11,.59,.79,fade*ray*.29);
      }`,
  })
  for (const s of [-1, 1]) {
    for (let i = -2; i < 3; i++) {
      const shaft = new T.Mesh(new T.PlaneGeometry(4.5, 17), beams)
      shaft.position.set(s * 6.7, 7.6, i * 5.8 + 0.2)
      shaft.rotation.z = -s * 0.49
      group.add(shaft)
    }
  }
  return (time) => {
    beams.uniforms.time.value = time
    rose.rotation.z = time * 0.032
  }
}

// A broken armillary sphere, its outer limbs scattered across the sea.
function meridian(group, stone, brass) {
  const edge = new T.MeshBasicMaterial({
    color: new T.Color(4.5, 1.05, 0.14),
    fog: false,
  })
  const dark = new T.MeshStandardMaterial({ color: 0x201419, roughness: 0.74 })
  const disc = new T.Mesh(
    new T.SphereGeometry(9.8, 64, 40),
    new T.MeshBasicMaterial({ color: 0x180d11, fog: false }),
  )
  disc.position.set(-5.4, 8, -27)
  group.add(disc)
  const { arc, block, finish } = structure(group)
  arc(edge, 10.22, 0.13, tau, -5.4, 8, -27)
  arc(brass, 10.64, 0.17, tau, -5.4, 8, -27)
  arc(edge, 10.92, 0.025, tau, -5.4, 8, -27)
  for (const s of [-1, 1]) {
    for (let i = 0; i < 19; i++) {
      const z = 24 - 3.1 * i
      const x =
        s * (9.6 + Math.sin(i * 12.23 + s) * 1.3 + Math.max(0, -z) * 0.21)
      const h = 4 + 3.1 * Math.sin(i * 3.89 + s)
      const angle = s * (0.22 + 0.33 * Math.sin(i * 4.32 + s))
      block(dark, 1.64, h, 1.53, x, h * 0.5 + 1.68, z, angle)
      block(
        edge,
        0.079,
        h,
        0.058,
        x + 0.69 * Math.cos(angle),
        h * 0.5 + 1.68 + 0.69 * Math.sin(angle),
        z + 0.78,
        angle,
      )
      block(stone, 1.64, 4, 1.53, x, -1.47, z)
    }
  }
  finish()
  const bands = []
  for (let i = 0; i < 4; i++) {
    const hoop = new T.Group()
    hoop.position.set(-5.4, 8, -27)
    group.add(hoop)
    const rim = structure(hoop)
    const radius = 13 + 2.6 * i
    for (let j = 0; j < 7; j++) {
      const a = (j * tau) / 7
      rim.arc(dark, radius, 0.41, 0.81, 0, 0, 0, a)
      rim.arc(brass, radius - 0.47, 0.09, 0.81, 0, 0, 0, a)
      rim.arc(edge, radius - 0.63, 0.046, 0.81, 0, 0, 0, a)
      for (let k = 0; k < 11; k++) {
        const theta = a + 0.074 * k
        rim.block(
          k === 0 ? edge : brass,
          k === 0 ? 0.12 : 0.07,
          k === 0 ? 1.26 : 0.51,
          0.14,
          Math.cos(theta) * (radius + 0.56),
          Math.sin(theta) * (radius + 0.56),
          0,
          theta + Math.PI / 2,
        )
      }
    }
    rim.finish()
    bands.push(hoop)
  }
  return (time) => {
    bands.forEach((hoop, i) => {
      hoop.rotation.set(
        0.63 + i * 0.23,
        0.49 * Math.sin(i * 2.7 + 0.065 * time),
        i + 0.043 * time * (i % 2 ? 1 : -1),
        'YXZ',
      )
    })
  }
}

// Construct the alternate scenery only when selected, preserving the original
// walk's initial GPU budget. Switching never resets the player's position.
export function dreamScenery(scene, ruins, sky, sun, stone, brass) {
  const variants = new Map()
  let active
  return (look, time) => {
    if (look !== active) {
      active = look
      const cathedral = look === 'b',
        eclipse = look === 'c'
      ruins.visible = !cathedral && !eclipse
      if (!ruins.visible && !variants.has(look)) {
        const root = new T.Group()
        scene.add(root)
        variants.set(look, {
          root,
          animate: (cathedral ? vault : meridian)(root, stone, brass),
        })
      }
      for (const [id, variant] of variants) variant.root.visible = id === look
      sky.material.color.set(
        cathedral ? 0x4e8ebb : eclipse ? 0xff754b : 0xffffff,
      )
      scene.fog.color.set(cathedral ? 0x34758a : eclipse ? 0xe15027 : 0xe4a16e)
      scene.fog.density = cathedral ? 0.036 : eclipse ? 0.014 : 0.022
      sun.color.set(cathedral ? 0xa9d9ff : eclipse ? 0xff6833 : 0xffbf76)
    }
    variants.get(look)?.animate(time)
  }
}
