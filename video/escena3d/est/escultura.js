
// ================================================================== ESTILO «ESCULTURA»
// Malla esculpida (teselada y deformada con ruido), ruido procedural en cada superficie (relieve + cavidades),
// oclusión ambiental en pantalla, sombras suaves (VSM), contorno de tinta, brillo plano de borde duro,
// reflejo plano en el piso y luz de borde. Personajes con esqueleto (SkinnedMesh) en est/esqueleto.js.
import { TessellateModifier } from 'three/addons/modifiers/TessellateModifier.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

// ---- ruido en JS (para esculpir la geometría)
function _hash(x, y, z, s) { const n = Math.sin(x * 127.1 + y * 311.7 + z * 74.7 + s * 19.19) * 43758.5453; return n - Math.floor(n); }
function vnoise(x, y, z, s = 0) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z); let fx = x - ix, fy = y - iy, fz = z - iz;
  fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy); fz = fz * fz * (3 - 2 * fz);
  const h = (a, b, c) => _hash(ix + a, iy + b, iz + c, s);
  const l = (a, b, t) => a + (b - a) * t;
  return l(l(l(h(0, 0, 0), h(1, 0, 0), fx), l(h(0, 1, 0), h(1, 1, 0), fx), fy), l(l(h(0, 0, 1), h(1, 0, 1), fx), l(h(0, 1, 1), h(1, 1, 1), fx), fy), fz);
}
// desplaza cada vértice con un campo de ruido (mismo desplazamiento para vértices repetidos: la malla no se abre)
function sculptGeo(g, amp, freq, seed = 1) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), f = freq, f2 = freq * 2.7;
    const d = k => (vnoise(x * f, y * f, z * f, seed + k) - 0.5) + 0.45 * (vnoise(x * f2, y * f2, z * f2, seed + k + 7) - 0.5);
    p.setXYZ(i, x + d(0) * amp, y + d(1) * amp, z + d(2) * amp);
  }
  g.computeVertexNormals(); return g;
}
let _sculptSeed = 1;
function sculptMesh(m) {
  if (m.userData.noSculpt || !m.geometry || !m.geometry.attributes.position) return;
  let g = m.geometry; g.computeBoundingBox(); const s = g.boundingBox.getSize(V(0, 0, 0));
  const L = Math.max(s.x, s.y, s.z), mn = Math.max(1e-4, Math.min(s.x || L, s.y || L, s.z || L));
  if (!(L > 0)) return;
  g = g.index ? g.toNonIndexed() : g.clone();
  g.deleteAttribute('normal'); if (g.attributes.uv) g.deleteAttribute('uv'); if (g.attributes.uv1) g.deleteAttribute('uv1');
  g = new TessellateModifier(Math.max(0.045, L / 16), 5).modify(g);
  g = mergeVertices(g, 1e-4);
  const amp = Math.min(0.032 * Math.min(L, 1.4), 0.22 * mn);
  sculptGeo(g, amp, 2.4 / Math.max(0.3, Math.min(L, 2)), _sculptSeed++);
  m.geometry = g;
}

// ---- GLSL: ruido procedural (relieve esculpido, cavidades, manchas de color)
const NOISE_GLSL = `
float _h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float _vn(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(_h3(i), _h3(i + vec3(1,0,0)), f.x), mix(_h3(i + vec3(0,1,0)), _h3(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(_h3(i + vec3(0,0,1)), _h3(i + vec3(1,0,1)), f.x), mix(_h3(i + vec3(0,1,1)), _h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float _fbm(vec3 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++){ s += a * _vn(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }
float _ridge(vec3 p){ return 1.0 - abs(2.0 * _vn(p) - 1.0); }
vec3 _bump(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float fd){
  vec3 sx = dFdx(surf_pos), sy = dFdy(surf_pos);
  vec3 R1 = cross(sy, surf_norm), R2 = cross(surf_norm, sx);
  float det = dot(sx, R1) * fd; vec3 g = sign(det) * (dHdxy.x * R1 + dHdxy.y * R2);
  return normalize(abs(det) * surf_norm - g); }
`;
const UNI = { uKeyV: { value: V(0, 1, 0) }, uRimC: { value: new THREE.Color(0xfff1d6) }, uRimK: { value: 0.7 }, uSpecK: { value: 0.42 } };
// sculptShader: inyecta el ruido en un MeshStandardMaterial. world=true usa coordenadas de mundo (piso)
function sculptShader(m, o = {}) {
  const freq = (o.freq ?? 5.5).toFixed(2), amp = (o.amp ?? 0.012).toFixed(4), cav = (o.cav ?? 0.3).toFixed(2), mott = (o.mott ?? 0.16).toFixed(2);
  const src = o.world ? 'vec3 _wp4 = (modelMatrix * vec4(transformed, 1.0)).xyz; vObjP = _wp4;' : 'vObjP = position;';
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, UNI);
    if (o.extraUniforms) Object.assign(sh.uniforms, o.extraUniforms);
    sh.vertexShader = 'varying vec3 vObjP;\n' + (o.vertHead || '') + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n' + src + (o.vertBody || ''));
    sh.fragmentShader = 'varying vec3 vObjP;\nuniform vec3 uKeyV; uniform vec3 uRimC; uniform float uRimK; uniform float uSpecK;\n' + (o.fragHead || '') + NOISE_GLSL + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 _q = vObjP * ${freq};
        float _hgt = _fbm(_q) * 0.65 + _ridge(_q * 2.6) * 0.35;
        float _m = _fbm(vObjP * 1.7 + 4.0);
        diffuseColor.rgb *= (1.0 - ${mott}) + ${mott} * 2.0 * _m;          // manchas de barro
        diffuseColor.rgb *= mix(1.0 - ${cav}, 1.0, smoothstep(0.25, 0.62, _hgt));   // cavidades (oclusión del relieve)`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec3 _n0 = normal;
        float _hw = _hgt * ${amp};
        normal = _bump(-vViewPosition, normal, vec2(dFdx(_hw), dFdy(_hw)), faceDirection);`)
      .replace('#include <opaque_fragment>', `
        vec3 _V = normalize(vViewPosition);
        float _ndh = dot(normal, normalize(uKeyV + _V));
        outgoingLight += vec3(1.0, 0.98, 0.94) * smoothstep(0.962, 0.972, _ndh) * uSpecK;   // brillo plano, borde duro
        float _fr = 1.0 - clamp(dot(_n0, _V), 0.0, 1.0);
        outgoingLight += uRimC * smoothstep(0.58, 0.8, _fr) * uRimK * (0.55 + 0.45 * clamp(dot(_n0, uKeyV) + 0.6, 0.0, 1.0));   // luz de borde
        ${o.fragEnd || ''}
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'esc' + freq + amp + cav + mott + (o.world ? 'w' : '') + (o.key || '');
  return m;
}

// ---- materiales del estilo
envRoom(); scene.environmentIntensity = 0.24;
const METALES = new Set([COL.ACERO, COL.ORO, COL.COBRE]);
MATHOOK = (color, o) => {
  const { noLine, plain, map, ...rest } = o; const met = METALES.has(color);
  const m = new THREE.MeshStandardMaterial({ color, roughness: met ? 0.34 : 0.62, metalness: met ? 0.75 : 0, envMapIntensity: met ? 0.8 : 0.14, ...rest });
  if (map) { m.map = map; }
  if (met) { m.envMap = scene.environment; }
  if (noLine) m.userData.outlineParameters = { visible: false };
  return sculptShader(m, met ? { amp: 0.006, cav: 0.18, mott: 0.08, key: 'm' } : {});
};
GLASSHOOK = (color, op) => {
  const m = new THREE.MeshStandardMaterial({ color: 0xe8f6ff, roughness: 0.12, metalness: 0, transparent: true, opacity: Math.max(0.32, op), depthWrite: false, envMapIntensity: 1.2 });
  return sculptShader(m, { amp: 0.004, cav: 0.05, mott: 0.04, key: 'g' });
};
MESHHOOK = m => { sculptMesh(m); m.castShadow = m.receiveShadow = true; };
EMITGEO = r => sculptGeo(new THREE.IcosahedronGeometry(r, 2), r * 0.35, 3 / r * 0.2, 3);
LINE.color.set(0x241a14);

// ---- luces, sombras suaves, ambiente
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;
key.castShadow = true; key.shadow.mapSize.set(2048, 2048); { const c = key.shadow.camera; c.left = c.bottom = -7; c.right = c.top = 7; c.near = 1; c.far = 40; c.updateProjectionMatrix(); }
scene.add(key.target);
key.shadow.bias = -0.0004; key.shadow.normalBias = 0.015;
key.intensity = 2.7; key.color.set(0xfff0dc); key.position.set(-8, 9, 3.5);
fill.intensity = 0.25; fill.color.set(0xcfe2ff); fill.position.set(7, 4, 4);
// la luz de borde se hace en el shader (fresnel), para no iluminar el piso
const hemi = scene.children.find(c => c.isHemisphereLight); hemi.intensity = 0.62; hemi.color.set(0xfff4e6); hemi.groundColor.set(0xb89a80);
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
S.outline = { thickness: 0.0042, color: [0.09, 0.065, 0.05] };
wall.visible = false; SPLATS.forEach(s => (s.visible = false)); blobMat.opacity = 0;

// piso: barro esculpido con ruido en coordenadas de mundo + reflejo plano
const reflRT = new THREE.WebGLRenderTarget(W / 2, H / 2, { type: THREE.HalfFloatType });
const REFL = { tRefl: { value: reflRT.texture }, uReflVP: { value: new THREE.Matrix4() }, uReflK: { value: 0.22 } };
floor.material = sculptShader(new THREE.MeshStandardMaterial({ color: 0xe0c4a4, roughness: 0.55, envMapIntensity: 0.15 }), {
  world: true, freq: 1.6, amp: 0.02, cav: 0.22, mott: 0.18, key: 'piso', extraUniforms: REFL,
  fragHead: 'uniform sampler2D tRefl; uniform mat4 uReflVP; uniform float uReflK;\n',
  fragEnd: `vec4 _rc = uReflVP * vec4(vObjP, 1.0); vec2 _ruv = _rc.xy / _rc.w * 0.5 + 0.5;
    _ruv += (vec2(_vn(vObjP * 3.0), _vn(vObjP * 3.0 + 7.7)) - 0.5) * 0.012;   // el reflejo se ondula con el ruido
    vec3 _rf = texture2D(tRefl, _ruv).rgb; float _ff = 0.55 + 0.45 * pow(1.0 - clamp(dot(_n0, _V), 0.0, 1.0), 2.0);
    outgoingLight = mix(outgoingLight, _rf, uReflK * _ff);`,
});
floor.material.userData.outlineParameters = { visible: false };
floor.receiveShadow = true;
scene.background = new THREE.Color(0xf3e3cf);
scene.fog = new THREE.Fog(0xf3e3cf, 16, 42);

// colinas de barro al fondo (dan profundidad; también esculpidas)
const HILLS = [];
[[-9, -16, 5.5, 0], [-2, -20, 6.5, 1], [7, -17, 5, 2], [13, -22, 7, 3], [-15, -23, 7, 4]].forEach(([x, z, r, i]) => {
  const h = mesh(new THREE.SphereGeometry(r, 40, 24), toon(0xffffff, { noLine: true })); h.position.set(x, -r * 0.55, z); scene.add(h); HILLS.push(h);
});
// paleta por video: ambiente({cielo, piso, colinas:[...]})
function ambiente(p = {}) {
  if (p.cielo) { scene.background.set(p.cielo); scene.fog.color.set(p.cielo); }
  if (p.piso) floor.material.color.set(p.piso);
  (p.colinas || [0xe8c9a8, 0xd9b9a0, 0xf0d2b0, 0xcfb39a, 0xe2c2a6]).forEach((c, i) => HILLS[i] && (HILLS[i].material = toon(c, { noLine: true })));
  if (p.rim) UNI.uRimC.value.set(p.rim);
}
ambiente();

// ---- pipeline: reflejo → escena con contorno en un render target → oclusión ambiental → composición con tono
const mainRT = new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 });
mainRT.depthTexture = new THREE.DepthTexture(W, H); mainRT.depthTexture.type = THREE.UnsignedIntType;
const aoRT = new THREE.WebGLRenderTarget(W / 2, H / 2);
const aoMat = new THREE.ShaderMaterial({
  uniforms: { tD: { value: mainRT.depthTexture }, uPi: { value: new THREE.Matrix4() }, uP: { value: new THREE.Matrix4() }, uRes: { value: new THREE.Vector2(W / 2, H / 2) }, uR: { value: 0.55 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `varying vec2 vUv; uniform sampler2D tD; uniform mat4 uPi, uP; uniform vec2 uRes; uniform float uR;
    vec3 vpos(vec2 uv){ float d = texture2D(tD, uv).x; vec4 v = uPi * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); return v.xyz / v.w; }
    void main(){
      float d = texture2D(tD, vUv).x; if (d >= 0.9999) { gl_FragColor = vec4(1.0); return; }
      vec3 P = vpos(vUv); vec3 N = normalize(cross(dFdx(P), dFdy(P)));
      float ign = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
      float rpx = clamp(uR * uP[1][1] * 0.5 * uRes.y / -P.z, 3.0, 90.0);
      float occ = 0.0; const int NS = 14;
      for (int i = 0; i < NS; i++) {
        float fi = (float(i) + ign) / float(NS); float a = fi * 37.7 + ign * 6.283; float r = rpx * sqrt(fi);
        vec2 suv = vUv + vec2(cos(a), sin(a)) * r / uRes;
        vec3 Q = vpos(suv); vec3 v = Q - P; float vv = dot(v, v);
        occ += max(0.0, dot(v, N) - 0.012 * -P.z) / (vv + 0.02) * step(vv, uR * uR * 4.0);
      }
      float ao = clamp(1.0 - 2.6 * occ / float(NS) * uR, 0.0, 1.0);
      gl_FragColor = vec4(vec3(ao * ao), 1.0);
    }`,
});
const compMat = new THREE.ShaderMaterial({
  uniforms: { tC: { value: mainRT.texture }, tA: { value: aoRT.texture }, tD: { value: mainRT.depthTexture }, uTx: { value: new THREE.Vector2(2 / W, 2 / H) }, uK: { value: 1.0 }, uDbg: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
  fragmentShader: `varying vec2 vUv; uniform sampler2D tC, tA, tD; uniform vec2 uTx; uniform float uK, uDbg;
    void main(){
      vec4 c = texture2D(tC, vUv); float d0 = texture2D(tD, vUv).x;
      float s = 0.0, w = 0.0;
      for (int x = -2; x <= 2; x++) for (int y = -2; y <= 2; y++) {
        vec2 o = vec2(float(x), float(y)) * uTx; float dd = texture2D(tD, vUv + o).x;
        float wt = exp(-abs(dd - d0) * 3000.0); s += texture2D(tA, vUv + o).r * wt; w += wt; }
      float ao = s / max(w, 1e-4);
      gl_FragColor = vec4(mix(c.rgb * mix(1.0, ao, uK), vec3(ao), uDbg), 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});
const fsAO = new FullScreenQuad(aoMat), fsComp = new FullScreenQuad(compMat);
const reflCam = new THREE.PerspectiveCamera(), clipUp = [new THREE.Plane(V(0, 1, 0), -0.002)];
const _kv = V(0, 0, 0);
S.render3d = outline => {
  camera.updateMatrixWorld();
  _kv.copy(key.position).normalize().transformDirection(camera.matrixWorldInverse); UNI.uKeyV.value.copy(_kv);
  renderer.shadowMap.needsUpdate = true;
  // reflejo plano: cámara espejo bajo el piso
  const cp = camera.getWorldPosition(V(0, 0, 0)), dir = camera.getWorldDirection(V(0, 0, 0)), tg = cp.clone().add(dir);
  reflCam.fov = camera.fov; reflCam.aspect = camera.aspect; reflCam.near = camera.near; reflCam.far = camera.far; reflCam.updateProjectionMatrix();
  reflCam.position.set(cp.x, -cp.y, cp.z); reflCam.up.set(0, -1, 0); reflCam.lookAt(tg.x, -tg.y, tg.z); reflCam.updateMatrixWorld();
  REFL.uReflVP.value.multiplyMatrices(reflCam.projectionMatrix, reflCam.matrixWorldInverse);
  const fv = floor.visible; floor.visible = false; renderer.clippingPlanes = clipUp;
  renderer.setRenderTarget(reflRT); renderer.clear(); renderer.render(scene, reflCam);
  renderer.clippingPlanes = []; floor.visible = fv;
  // escena principal con contorno de tinta
  renderer.setRenderTarget(mainRT); renderer.clear(); outline.render(scene, camera);
  // oclusión ambiental
  aoMat.uniforms.uPi.value.copy(camera.projectionMatrixInverse); aoMat.uniforms.uP.value.copy(camera.projectionMatrix);
  renderer.setRenderTarget(aoRT); fsAO.render(renderer);
  renderer.setRenderTarget(null); fsComp.render(renderer);
};

// ---- títulos: letra redonda blanca con tinta gruesa y sombra suave
TITLE = (x, text, color, a) => {
  const sp = spring(clamp(a / 0.5)); x.save(); x.translate(W / 2, S.titleY); x.rotate((1 - sp) * -0.08); x.scale(0.5 + 0.5 * sp, 0.5 + 0.5 * sp); x.globalAlpha = clamp(a / 0.1);
  let size = 112; x.font = `${size}px fredoka7`; while (x.measureText(text).width > 900 && size > 46) { size -= 4; x.font = `${size}px fredoka7`; }
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  x.shadowColor = 'rgba(60,35,20,0.35)'; x.shadowBlur = 26; x.shadowOffsetY = 12;
  x.lineWidth = size * 0.2; x.strokeStyle = '#241a14'; x.strokeText(text, 0, 0);
  x.shadowColor = 'transparent'; x.fillStyle = color === 'r' ? '#ff7a5c' : '#fff8ec'; x.fillText(text, 0, 0);
  x.restore();
};
const _vig = cached(W, H, (x, w, h) => { const g = x.createRadialGradient(w / 2, h / 2, h * 0.35, w / 2, h / 2, h * 0.78); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(60,30,10,0.28)'); x.fillStyle = g; x.fillRect(0, 0, w, h); });
OVER = (x, t) => x.drawImage(_vig, 0, 0);
