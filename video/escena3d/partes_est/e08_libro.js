
// ================================================================== 08 · CGI · Por qué los libros viejos huelen rico
const bot = reg(makeBot(0x7a4fd0));
const HB = (lt, x, z = 0, ry = 0, o = {}) => { bot.position.set(x < -1.6 ? x : Math.max(x, -0.8), z > 0.7 ? 0.7 : 0, z > 0.7 ? 0.45 : z); bot.scale.setScalar(z > 0.7 ? 0.55 : 0.88); bot.rotation.y = ry; return pose(bot, lt, o); };
const OLDP = 0xe8d6a8, NEWP = 0xfafafa, LEATHER = 0x6a2e1e, VAN = 0xf6e7b8;
// mesa de madera
const table = reg(new THREE.Group()); { const t = box(4.4, 0.16, 2.4, COL.MADERA, 0.03); t.position.y = 0.62; table.add(t); [[-2, -1], [2, -1], [-2, 1], [2, 1]].forEach(([x, z]) => { const l = box(0.14, 0.62, 0.14, COL.MADERA, 0.02); l.position.set(x, 0.31, z); table.add(l); }); }
const TOP = 0.7;
// libro abierto
function makeBook(pageC = OLDP, coverC = LEATHER, open = true) { const g = new THREE.Group(); const pm = new THREE.MeshPhysicalMaterial({ color: pageC, roughness: 0.85 }); pm.userData.outlineParameters = { visible: false };
  if (open) { [-1, 1].forEach(k => { const c = box(0.78, 0.04, 1.05, coverC, 0.02); c.position.set(k * 0.4, 0.02, 0); c.rotation.z = -k * 0.08; const p = box(0.72, 0.12, 0.98, pm, 0.03); p.position.set(k * 0.38, 0.09, 0); p.rotation.z = -k * 0.08; g.add(c, p);
      for (let i = 0; i < 6; i++) { const ln = box(0.5, 0.005, 0.02, 0x8a7a5a, 0.002); ln.position.set(k * 0.38, 0.155 + Math.abs(k) * 0.0, -0.3 + i * 0.12); ln.rotation.z = -k * 0.08; g.add(ln); } }); }
  else { const c = box(0.8, 0.22, 1.05, coverC, 0.03); c.position.y = 0.11; const p = box(0.74, 0.18, 1.0, pm, 0.02); p.position.set(0.04, 0.11, 0); g.add(c, p); }
  g.userData.pm = pm; return g; }
const book = reg(makeBook()); book.position.set(0.3, TOP, 0.2);
const scentP = makeEmitter(26, VAN, 0.035);
// molécula de vainillina (anillo + grupos)
function makeVanillin(s = 1) { const A = []; for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; A.push([Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0, 0x333333, 0.13]); }
  A.push([0.8, 0, 0, 0x333333, 0.13], [1.1, 0.25, 0, COL.ROJO, 0.14], [-0.2, 0.75, 0, COL.ROJO, 0.14], [-0.6, 1.0, 0, 0x333333, 0.12], [-0.2, -0.75, 0, COL.ROJO, 0.14]);
  const B = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [0, 6], [6, 7], [2, 8], [8, 9], [4, 10]]; const m = makeMol(A, B); m.scale.setScalar(s); return m; }
const van = reg(makeVanillin(1)); const tagVan = reg(label('VAINILLINA', 1.3, { bg: '#fff4e2', size: 100 }));
// madera → papel
const log = reg(new THREE.Group()); { const c = cyl(0.35, 0.35, 1.2, 0x7a5236, 24); c.rotation.z = Math.PI / 2; const f = cyl(0.33, 0.33, 0.02, 0xe0b880, 24); f.rotation.z = Math.PI / 2; f.position.x = 0.61; log.add(c, f); }
const sheets = reg(new THREE.Group()); for (let i = 0; i < 6; i++) { const s = box(0.7, 0.01, 0.95, OLDP, 0.003); s.position.set(0, i * 0.02, 0); s.rotation.y = (i % 2 ? 1 : -1) * 0.05; sheets.add(s); }
const tagLig = reg(label('LIGNINA', 1.1, { bg: '#fff4e2', size: 110 }));
// cadena de lignina que se rompe
const chain = reg(new THREE.Group()); const beads = []; for (let i = 0; i < 8; i++) { const b = sph(0.12, 0x9a6a3a, 20); b.position.set(-0.85 + i * 0.24, 0, 0); chain.add(b); beads.push(b); keep(b); }
const lamp = reg(new THREE.Group()); { const a = cyl(0.03, 0.03, 1.4, COL.ACERO, 12); a.position.y = 0.7; const s = mesh(new THREE.ConeGeometry(0.32, 0.36, 24, 1, true), toon(0x1a1a1a, { side: THREE.DoubleSide })); s.position.set(0.2, 1.4, 0); s.rotation.z = -0.6; const bulb = mesh(new THREE.SphereGeometry(0.1, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffe9b0 })); bulb.position.set(0.28, 1.32, 0); lamp.add(a, s, bulb); }
const beam = reg(mesh(new THREE.ConeGeometry(0.9, 1.6, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xffe0a0, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide })));
// almendras y pan
const almonds = reg(new THREE.Group()); for (let i = 0; i < 5; i++) { const a = sph(0.1, 0xb07040, 16); a.scale.set(1.5, 0.6, 0.9); a.position.set((i % 3) * 0.22, 0.06, Math.floor(i / 3) * 0.2); a.rotation.y = i; almonds.add(a); }
const toast = reg(new THREE.Group()); for (let i = 0; i < 2; i++) { const t = box(0.5, 0.08, 0.5, 0xc8843a, 0.06); t.position.set(i * 0.15, 0.04 + i * 0.09, i * 0.08); t.rotation.y = i * 0.4; const c = box(0.42, 0.085, 0.42, 0xe8c080, 0.05); c.position.copy(t.position); c.rotation.copy(t.rotation); toast.add(t, c); }
// libro nuevo + pegamento + tinta
const newBook = reg(makeBook(NEWP, 0x2f5fd0, true));
const glue = reg(new THREE.Group()); { const b = cyl(0.14, 0.16, 0.45, COL.BLANCO, 20); b.position.y = 0.22; const c = mesh(new THREE.ConeGeometry(0.1, 0.2, 16), COL.NARANJA); c.position.y = 0.55; glue.add(b, c); }
const ink = reg(new THREE.Group()); { const b = box(0.3, 0.22, 0.3, glassMat(0x223366, 0.6), 0.05); b.position.y = 0.11; const l = box(0.26, 0.15, 0.26, 0x111a33, 0.04); l.position.y = 0.08; const c = cyl(0.08, 0.08, 0.08, COL.NEGRO, 16); c.position.y = 0.26; ink.add(b, l, c); }
// campana de muestreo
const jar = reg(new THREE.Group()); { const pts = []; for (let i = 0; i <= 10; i++) { const a = i / 10 * Math.PI / 2; pts.push([0.65 * Math.cos(a) + 0.001, 0.5 + 0.35 * Math.sin(a)]); } pts.unshift([0.65, 0]); const d = lathe(pts.reverse(), glassMat(0xeef6ff, 0.18), 40); jar.add(d); }
const swarm = makeEmitter(40, 0xffd27a, 0.03);
// estante de museo + lupa
const shelf = reg(new THREE.Group()); { const f = box(2.6, 2.4, 0.5, 0x4a2a18, 0.03); f.position.set(0, 1.2, -0.3); shelf.add(f); [0.4, 1.2, 2.0].forEach((y, r) => { const s = box(2.4, 0.06, 0.45, 0x3a2010, 0.01); s.position.set(0, y - 0.03, -0.2); shelf.add(s);
  for (let i = 0; i < 9; i++) { const h = 0.5 + ((i * 7 + r * 3) % 5) * 0.05; const b = box(0.2, h, 0.38, [LEATHER, 0x2a4a3a, 0x3a2a5a, 0x7a5a2a][(i + r) % 4], 0.02); b.position.set(-1.0 + i * 0.24, y + h / 2, -0.15); shelf.add(b); } }); }
const lens = reg(new THREE.Group()); { const r = tor(0.3, 0.04, COL.ORO, 32); const g = cyl(0.28, 0.28, 0.02, glassMat(0xddeeff, 0.25), 32); g.rotation.x = Math.PI / 2; const h = cyl(0.04, 0.05, 0.5, 0x3a2010, 12); h.position.set(0.32, -0.32, 0); h.rotation.z = 0.8; lens.add(r, g, h); }
// perfume de libro
const perf = reg(makeVial(0x8a5a2a, 1.2, COL.ORO, 'LIBRO'));
const leather = reg(box(0.5, 0.05, 0.4, LEATHER, 0.02)), wood = reg(box(0.6, 0.15, 0.15, 0x8a5a36, 0.02)), vpod = reg(cyl(0.03, 0.03, 0.8, 0x2a1a10, 8));
const crumbs = makeEmitter(30, OLDP, 0.03);
const hourglass = reg(new THREE.Group()); { const g = lathe([[0.001, 0], [0.3, 0.02], [0.3, 0.1], [0.06, 0.45], [0.3, 0.8], [0.3, 0.88], [0.001, 0.9]], glassMat(0xeef6ff, 0.25), 32); const top = cyl(0.36, 0.36, 0.06, COL.MADERA, 24); top.position.y = 0.93; const bot2 = top.clone(); bot2.position.y = -0.03; const sand = mesh(new THREE.ConeGeometry(0.22, 0.25, 24), 0xe0b060); sand.position.y = 0.13; hourglass.add(g, top, bot2, sand); }

const onTable = (o, x, z = 0.2) => { show(o); o.position.set(x, TOP, z); };
const SCENES = {
  gancho(lt, d, cue) { show(table); onTable(book, 0.3); emit(scentP, lt, { origin: V(0.3, TOP + 0.25, 0.2), dir: V(0, 1, 0), speed: 0.25, spread: 1.2, life: 3, box: V(1.2, 0.1, 0.8), seed: 2 });
    const q = C(cue, 'quimica', 2.5); if (lt > q) { show(van); van.position.set(0.4, 2.2, 0); van.scale.setScalar(0.55 * easeOut(prog(lt, q, q + 0.6)) + 0.001); van.rotation.y = lt * 0.6; }
    HB(lt, -0.8, 0.9, 0.4, { look: [1, 0] }); return cam(lt, d, V(0.1, 1.3, 0), 7.5, 0.9, -0.15, 0.1); },
  papel(lt, d, cue) { show(table); const m = C(cue, 'madera', 1); popIn(log, lt, m); log.position.set(-0.25, TOP + 0.3, 0.2); log.scale.setScalar(0.8); popIn(sheets, lt, m + 0.8); sheets.position.set(0.8, TOP + 0.01, 0.2);
    return cam(lt, d, V(0.2, 1.2, 0), 6.5, 0.9); },
  rompe(lt, d, cue) { show(table); onTable(book, 0.1); show(lamp); lamp.position.set(-1.0, TOP, -0.4); const l = C(cue, 'luz', 2); if (lt > l) { show(beam); beam.position.set(-0.3, TOP + 0.6, -0.2); beam.rotation.z = -0.6; }
    show(chain); chain.position.set(0.1, 2.0, 0.2); chain.scale.setScalar(0.8); beads.forEach((b, i) => { const br = prog(lt, l + 0.3 + i * 0.12, l + 1.0 + i * 0.12); b.position.y += (i % 2 ? 1 : -1) * br * 0.12; b.position.x += (i - 3.5) * br * 0.08; });
    return cam(lt, d, V(0, 1.3, 0), 7, 0.8); },
  vainilla(lt, d, cue) { show(table); onTable(book, 0.3); const v = C(cue, 'vainilla', 2.5); show(van); const p = easeOut(prog(lt, 0.3, 1.5)); van.position.set(0.3, lerp(1.0, 2.0, p), 0.2); van.scale.setScalar(0.2 + 0.5 * p); van.rotation.y = lt * 0.6;
    popIn(tagVan, lt, C(cue, 't', 1)); tagVan.position.set(0.3, 2.9, 0.3); emit(scentP, lt, { origin: V(0.3, TOP + 0.25, 0.2), dir: V(0, 1, 0), speed: 0.3, spread: 1, life: 2.5, box: V(1, 0.1, 0.7), seed: 4 });
    HB(lt, -0.8, 0.9, 0.4, { cheer: lt > v }); return cam(lt, d, V(0.1, 1.5, 0), 7.5, 0.6); },
  almendra(lt, d, cue) { show(table); popIn(almonds, lt, 0.5); almonds.position.set(-0.5, TOP, 0.4); popIn(toast, lt, C(cue, 'pan', 2.5)); toast.position.set(0.7, TOP, 0.3); onTable(book, 0.2, -0.6);
    return cam(lt, d, V(0.1, 1.0, 0), 5.5, 1.2, -0.1, 0.15); },
  amarillo(lt, d, cue) { show(table); onTable(book, 0.2); const r = C(cue, 'reaccion', 2.5); const p = easeIO(prog(lt, 0.3, d - 0.5)); book.userData.pm.color.setHex(NEWP).lerp(new THREE.Color(0xd8b870), p);
    HB(lt, -0.8, 0.9, 0.4, { point: 1 }); return cam(lt, d, V(0.2, 1.0, 0.1), 5.5, 1.4); },
  nuevo(lt, d, cue) { show(table); onTable(newBook, 0.0); const g = C(cue, 'pegamento', 1.5); popIn(glue, lt, g); glue.position.set(0.95, TOP, 0.4); popIn(ink, lt, g - 0.6); ink.position.set(-0.9, TOP, 0.4);
    return cam(lt, d, V(0, 1.0, 0), 6, 1.1); },
  ciencia(lt, d, cue) { show(table); onTable(book, 0.1); if (lt > 0.4) { dropIn(jar, lt, 0.4, 2); jar.position.x = 0.1; jar.position.z = 0.2; jar.position.y += TOP; }
    emit(swarm, lt, { t0: C(cue, 'cientos', 2.5), origin: V(0.1, TOP + 0.45, 0.2), dir: V(0, 1, 0), speed: 0.1, spread: 3, life: 2, box: V(0.9, 0.5, 0.9), seed: 6 });
    HB(lt, -0.8, 0.9, 0.4, { look: [1, 0] }); return cam(lt, d, V(0.1, 1.1, 0), 6.5, 0.6); },
  museos(lt, d, cue) { show(shelf); shelf.position.set(0.2, 0, -0.6); const dn = C(cue, 'danados', 2.5); if (lt > dn - 0.8) { show(lens); lens.position.set(0.2 + Math.sin(lt * 1.5) * 0.4, 1.5, 0.3); }
    HB(lt, -0.8, 0.6, 0.4, { nose: lt > 1 }); return cam(lt, d, V(0.1, 1.3, 0), 8, 0.4); },
  perfume(lt, d, cue) { show(table); popIn(perf, lt, 0.2); perf.position.set(0.2, TOP, 0); perf.rotation.y = Math.sin(lt) * 0.3; const p = C(cue, 'polvo', 2.5);
    popIn(vpod, lt, p - 0.8); vpod.position.set(-0.6, TOP + 0.04, 0.6); vpod.rotation.set(0, 0.5, Math.PI / 2); popIn(wood, lt, p - 0.3); wood.position.set(0.9, TOP + 0.08, 0.5); popIn(leather, lt, p + 0.4); leather.position.set(0.3, TOP + 0.03, 0.85);
    return cam(lt, d, V(0.2, 1.3, 0), 6.5, 0.7); },
  lento(lt, d) { show(table); onTable(book, 0.2); emit(crumbs, lt, { t0: 0.3, origin: V(0.2, TOP + 0.2, 0.2), dir: V(0, 1, 0), speed: 0.4, spread: 1.4, life: 2, grav: 0.4, box: V(1.4, 0.1, 0.9), seed: 7 });
    HB(lt, -0.8, 0.9, 0.4, { sad: 1 }); return cam(lt, d, V(0.1, 1.1, 0), 6.5, 0.8); },
  biblio(lt, d, cue) { show(shelf); shelf.position.set(0, 0, -0.8); emit(swarm, lt, { t0: C(cue, 'miles', 2), origin: V(0, 1.2, -0.4), dir: V(0, 1, 0), speed: 0.2, spread: 2, life: 2.5, box: V(2.4, 2.2, 0.3), seed: 8 });
    return cam(lt, d, V(0, 1.3, 0), 7.5, 0.3, -0.25, 0.2); },
  final(lt, d, cue) { show(table); onTable(book, -0.1); popIn(hourglass, lt, 0.5); hourglass.position.set(1.0, TOP, 0.0); emit(scentP, lt, { origin: V(-0.1, TOP + 0.25, 0.2), dir: V(0, 1, 0), speed: 0.25, spread: 1, life: 3, box: V(1, 0.1, 0.7), seed: 9 });
    return cam(lt, d, V(0.2, 1.3, 0), 6.5, 0.9, 0.2, -0.15); },
};
for (const k of Object.keys(SCENES)) { const f = SCENES[k]; SCENES[k] = (...a) => { book.userData.pm.color.setHex(OLDP); return f(...a); }; }
