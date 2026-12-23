// The rope: a (2,7) torus knot. Seven crossings, seven days.
// Every point is computed in the vertex shader, so untying it costs the phone almost nothing.
import * as THREE from './three.module.min.js';

const CURVE = /* glsl */ `
uniform float uTheta, uAmp, uTime, uSway, uLen, uRad;
attribute float aU, aPhi;
varying vec2 vRope;
vec3 ropeCurve(float u){
  float s = u - .5, ang = uTheta * s, R = uLen / uTheta;
  float mid = 1. - sin(uTheta * .5) / (uTheta * .5);
  vec3 p = vec3(R * sin(ang), R * (1. - cos(ang)) - R * mid, 0.);
  vec3 n = vec3(-sin(ang), cos(ang), 0.);
  float psi = 3.5 * ang;
  float open = 1. - smoothstep(11.6, 12.566, uTheta);
  float tip = open * exp(-min(u, 1. - u) * 26.);
  float a = uAmp * (1. + tip * .7);
  p += a * (cos(psi) * -n + sin(psi) * vec3(0., 0., 1.));
  p.z += tip * uAmp * 1.1 * sign(s);
  p += uSway * vec3(sin(u * 6.28318 + uTime * .8) * .05, cos(u * 12.56637 + uTime) * .05, sin(u * 18.84956 - uTime * .7) * .06);
  return p;
}
vec3 ropeSurface(float u, float phi0){
  float phi = phi0 - u * 81.68141;
  float e = .0006;
  vec3 c = ropeCurve(u);
  vec3 T = normalize(ropeCurve(u + e) - ropeCurve(u - e));
  vec3 N = normalize(cross(T, vec3(.13, .21, 1.)));
  vec3 B = cross(T, N);
  float ply = abs(cos(1.5 * phi0));
  float ends = smoothstep(0., .004, min(u, 1. - u));
  float closed = smoothstep(12.50, 12.566, uTheta);
  float r = uRad * (.74 + .30 * pow(ply, .62)) * mix(ends, 1., closed);
  return c + r * (cos(phi) * N + sin(phi) * B);
}
`;
const NORMAL = `
  float eu = .0007, ep = .03;
  vec3 du = ropeSurface(aU + eu, aPhi) - ropeSurface(aU - eu, aPhi);
  vec3 dp = ropeSurface(aU, aPhi + ep) - ropeSurface(aU, aPhi - ep);
  vec3 objectNormal = normalize(cross(dp, du));
  vRope = vec2(aU, aPhi);
`;

function ropeGeometry(n, m) {
  const g = new THREE.BufferGeometry(), U = [], P = [], I = [];
  for (let i = 0; i <= n; i++) for (let j = 0; j <= m; j++) { U.push(i / n); P.push((j / m) * Math.PI * 2); }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; I.push(a, a + 1, b, b, a + 1, b + 1); }
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(U.length * 3), 3));
  g.setAttribute('aU', new THREE.Float32BufferAttribute(U, 1));
  g.setAttribute('aPhi', new THREE.Float32BufferAttribute(P, 1));
  g.setIndex(I);
  return g;
}

const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };

export function createRope(canvas) {
  const small = matchMedia('(max-width: 800px)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.75 : 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 60);
  camera.position.z = 12;

  const uni = { uTheta: { value: Math.PI * 4 }, uAmp: { value: 0.47 }, uTime: { value: 0 }, uSway: { value: 1 }, uLen: { value: Math.PI * 4 * 1.55 }, uRad: { value: 0.27 } };
  const patch = (sh) => {
    Object.assign(sh.uniforms, uni);
    sh.vertexShader = CURVE + sh.vertexShader
      .replace('#include <beginnormal_vertex>', NORMAL)
      .replace('#include <begin_vertex>', 'vec3 transformed = ropeSurface(aU, aPhi);');
  };
  const mat = new THREE.MeshPhysicalMaterial({ color: '#f1c9b8', roughness: 0.72, sheen: 1, sheenRoughness: 0.45, sheenColor: new THREE.Color('#ffd9c4') });
  mat.onBeforeCompile = (sh) => {
    patch(sh);
    sh.fragmentShader = 'varying vec2 vRope;\n' + sh.fragmentShader.replace('#include <color_fragment>', `
      #include <color_fragment>
      float lay = 1.5 * vRope.y;
      float groove = pow(abs(cos(lay)), .5);
      float fibre = sin(vRope.y * 24. + vRope.x * 700.) * .5 + sin(vRope.y * 42. + vRope.x * 1300.) * .5;
      diffuseColor.rgb *= mix(.42, 1.06, groove) * (1. + fibre * .07);`);
  };
  const depth = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking });
  depth.onBeforeCompile = (sh) => { Object.assign(sh.uniforms, uni); sh.vertexShader = CURVE + sh.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = ropeSurface(aU, aPhi);'); };

  const rope = new THREE.Mesh(ropeGeometry(small ? 800 : 1200, small ? 30 : 42), mat);
  rope.customDepthMaterial = depth;
  rope.castShadow = rope.receiveShadow = true;
  rope.frustumCulled = false;
  const group = new THREE.Group();
  group.add(rope);
  scene.add(group);

  const key = new THREE.DirectionalLight('#fff1e2', 3.4);
  key.position.set(-4, 6, 7);
  key.castShadow = true;
  key.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 22 });
  key.shadow.bias = -0.0012; key.shadow.normalBias = 0.03; key.shadow.radius = 5;
  const rim = new THREE.DirectionalLight('#ff8f6b', 2.4);
  rim.position.set(6, -2, -4);
  const hemi = new THREE.HemisphereLight('#ffe9dc', '#5b2a3c', 1.15);
  scene.add(key, rim, hemi);

  // Day 7: the logo comes true. The rope is the horizon, the sun stands on it, the sea lies below.
  const sun = new THREE.Mesh(new THREE.CircleGeometry(1.12, 96), new THREE.MeshBasicMaterial({ color: '#ff9d57', toneMapped: false }));
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(60, 20), new THREE.MeshBasicMaterial({ color: '#0b5a56', toneMapped: false, transparent: true, opacity: 0 }));
  sun.position.set(0, -2, -1.4);
  sea.position.set(0, -10, -0.9);
  scene.add(sun, sea);
  const glints = [];
  for (let i = 0; i < 4; i++) {
    const g = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.07), new THREE.MeshBasicMaterial({ color: i % 2 ? '#8fb5ac' : '#ffc08a', toneMapped: false, transparent: true, opacity: 0 }));
    g.position.z = -0.8; glints.push(g); scene.add(g);
  }

  const dark = new THREE.Color('#f1c4b1'), light = new THREE.Color('#8c2f3b'), pale = new THREE.Color('#fff3e2');
  let aspect = 1, narrow = false;
  const state = { p: 0, px: 0, py: 0, tx: 0, ty: 0, kick: 0 };

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    aspect = w / h; narrow = w < 800;
    camera.aspect = aspect; camera.updateProjectionMatrix();
  }

  /** p: 0 = hero, 1 to 7 = the days, 8 = the horizon. */
  function render(time, still) {
    const p = state.p, day = Math.min(p, 7), end = smooth((p - 7.02) / 0.72), turn = smooth((p - 6.95) / 0.5);
    // One crossing opens per day: 2π/7 of overlap goes each time.
    const d = Math.floor(day) + smooth(day - Math.floor(day));
    const theta = Math.PI * 4 - d * (Math.PI * 2) / 7;
    uni.uTheta.value = lerp(theta, 0.12, end);
    uni.uAmp.value = lerp(lerp(0.47, 0.27, smooth(d / 7)), 0, end);
    uni.uTime.value = still ? 0 : time;
    uni.uSway.value = still ? 0 : lerp(0.5 + d * 0.14 + state.kick * 2.2, 0.35, end);
    uni.uRad.value = lerp(0.27, 0.15, end);
    state.px += (state.tx - state.px) * 0.06; state.py += (state.ty - state.py) * 0.06; state.kick *= 0.94;

    const halfH = Math.tan(Math.PI / 12) * 12, halfW = halfH * aspect;
    const fit = (narrow ? Math.min(halfW * 0.86, halfH * 0.5) : Math.min(halfH * 0.86, halfW * 0.46)) / 2.3;
    const top = narrow ? 1 - smooth(p) : 0;      // the hero has more words on a phone
    const grow = (1 - 0.3 * smooth(d / 7)) * (1 - 0.24 * top);
    const s = fit * grow;
    const horizon = narrow ? halfH * 0.02 : -halfH * 0.02;
    group.scale.setScalar(lerp(s, 1, end));
    group.position.set(lerp(narrow ? 0 : halfW * 0.46, 0, end), lerp(narrow ? halfH * (0.42 + 0.09 * top) : 0, horizon, end), 0);
    group.rotation.set(lerp(-0.42 + state.py * 0.35, 0, turn), lerp(0.38 + state.px * 0.5 + (still ? 0 : Math.sin(time * 0.35) * 0.12), 0, turn), lerp(d * 0.32 + (still ? 0 : time * 0.05), Math.PI * 2 * Math.round((d * 0.32 + (still ? 0 : time * 0.05)) / (Math.PI * 2)), turn));

    const lightness = smooth((p - 4.35) / 0.3);
    mat.color.copy(dark).lerp(light, lightness).lerp(pale, end);
    hemi.groundColor.set(lightness > 0.5 ? '#d99a86' : '#5b2a3c');
    rim.intensity = lerp(2.4, 0.8, lightness);

    const up = smooth((p - 7.7) / 0.3);
    sea.visible = end > 0; sun.visible = p > 7.7;
    sun.position.y = horizon + lerp(-1.25, 0.12, up);
    sun.scale.setScalar(narrow ? 0.72 : 1);
    sea.position.y = horizon - 10;
    sea.material.opacity = 1; sea.scale.y = 1;
    sea.position.y -= lerp(halfH * 1.1, 0, smooth((p - 7.5) / 0.26));
    glints.forEach((g, i) => {
      g.visible = up > 0; g.material.opacity = up * (0.95 - i * 0.16);
      g.position.y = horizon - 0.42 - i * 0.3;
      g.scale.x = (narrow ? 0.7 : 1) * (2.1 - i * 0.36 + (still ? 0 : Math.sin(time * 1.3 + i * 1.7) * 0.16));
      g.position.x = still ? 0 : Math.sin(time * 0.8 + i) * 0.06;
    });
    renderer.render(scene, camera);
  }
  resize();
  return { state, resize, render, renderer };
}
