// ==UserScript==
// @name         Torn Streets
// @namespace    eaglewing.torn.streets
// @version      0.3.0
// @description  Walk Torn's districts as painted streets. Click a door to open that place.
// @author       Eaglewing [571041]
// @match        https://www.torn.com/*
// @grant        none
// @run-at       document-idle
// @license      All rights reserved
// ==/UserScript==
/* Torn Streets - display only. It never clicks or loads Torn pages by itself:
   one click on a door = one normal page visit, made by you. Pictures load from GitHub. */
(function () {
  'use strict';
  if (window.__tornStreets) return; window.__tornStreets = 1;
  const BASE = window.TS_BASE || 'https://raw.githubusercontent.com/Eaglewing91/Torn-Streets/main/pictures/';
  const DATA = {"places":{"bigal":{"n":"Big Al's Gun Shop","u":"bigalgunshop.php","p":"sumps_arms"},"bitsnbobs":{"n":"Bits 'n' Bobs","u":"shops.php?step=bitsnbob","p":"sumps_junk"},"cyberforce":{"n":"Cyber Force","u":"shops.php?step=cyberforce","p":"sumps_home3"},"docks":{"n":"Docks","u":"shops.php?step=docks","p":"spillway"},"jewelry":{"n":"Jewelry Store","u":"shops.php?step=jewelry","p":"sumps_house2"},"nikeh":{"n":"Nikeh Sports","u":"shops.php?step=nikeh","p":"sumps_home2"},"pawn":{"n":"Pawn Shop","u":"shops.php?step=pawnshop","p":"sumps_items"},"pharmacy":{"n":"Pharmacy","u":"shops.php?step=pharmacy","p":"sumps_clinic"},"post":{"n":"Post Office","u":"shops.php?step=postoffice","p":"lyra_home"},"print":{"n":"Print Store","u":"shops.php?step=printstore","p":"sumps_home1"},"recycling":{"n":"Recycling Center","u":"shops.php?step=recyclingcenter","p":"sumps_home5"},"super":{"n":"Super Store","u":"shops.php?step=super","p":"sumps_inn"},"sweets":{"n":"Sweet Shop","u":"shops.php?step=candy","p":"sumps_kids"},"clothing":{"n":"TC Clothing","u":"shops.php?step=clothes","p":"sumps_house1"},"auction":{"n":"Auction House","u":"amarket.php","p":"lucky_lantern"},"bazaars":{"n":"Bazaar Directory","u":"bazaar.php","p":"the_pit"},"itemmarket":{"n":"Item Market","u":"page.php?sid=ItemMarket","p":"market_house"},"points":{"n":"Points Building","u":"points.php","p":"wardens_hall"},"pmarket":{"n":"Points Market","u":"pmarket.php","p":"prism_shop"},"bank":{"n":"Bank","u":"bank.php","p":"ph_mansion"},"stocks":{"n":"Stock Market","u":"page.php?sid=stocks","p":"ph_museum"},"donator":{"n":"Donator House","u":"donator.php","p":"ph_boutique"},"messaging":{"n":"Messaging Inc","u":"messageinc.php","p":"ph_cafe"},"company":{"n":"Company","u":"companies.php","p":"ph_inn"},"cityhall":{"n":"City Hall","u":"citystats.php","p":"th_mayor"},"hospital":{"n":"Hospital","u":"hospitalview.php","p":"th_ardent"},"jail":{"n":"Jail","u":"jailview.php","p":"th_arms"},"museum":{"n":"Museum","u":"museum.php","p":"th_prism"},"archives":{"n":"Chronicle Archives","u":"archives.php","p":"th_items"},"community":{"n":"Community Center","u":"fans.php","p":"lantern"},"visitor":{"n":"Visitor Center","u":"wiki.php","p":"th_inn"},"committee":{"n":"Player Committee","u":"committee.php","p":"thornbrook_home1"},"church":{"n":"Church","u":"church.php","p":"thornbrook_home2"},"faction":{"n":"Faction","u":"factions.php","p":"thornbrook_home3"},"casino":{"n":"Casino","u":"casino.php","p":"gs_slots"},"raceway":{"n":"Raceway","u":"loader.php?sid=racing","p":"gs_race"},"missions":{"n":"Missions","u":"loader.php?sid=missions","p":"gs_arena"},"loanshark":{"n":"Loan Shark","u":"loan.php","p":"gs_arcana"},"dump":{"n":"Dump","u":"dump.php","p":"gs_shop"},"crimes":{"n":"Crimes","u":"loader.php?sid=crimes","p":"gs_hotel"},"education":{"n":"Education","u":"page.php?sid=education","p":"hn_school"},"gym":{"n":"Gym","u":"gym.php","p":"hn_spillway"},"travel":{"n":"Travel Agency","u":"travelagency.php","p":"hn_corra"},"estate":{"n":"Estate Agents","u":"estateagents.php","p":"lm_hall"},"property":{"n":"Your Property","u":"properties.php","p":"lumen_home1"},"newspaper":{"n":"Newspaper","u":"newspaper.php","p":"lm_inn"}},"districts":[{"id":"east","n":"East Side","pic":"sumps_town","st":"board","zoom":1.8,"h":[0,4,100,5.5],"pitch":0.6,"walk":[[[0,2],[100,2],[100,100],[0,100]]],"block":[[0,4,13,19],[7,21,21,37],[0,32,10,46],[11,46,28,66],[0,57,14,80],[16,77,37,100],[26,62,40,74],[37,80,58,100],[23,0,34,6],[34,4,46,19],[41,12,54,25],[56,19,66,37],[67,27,82,44],[82,8,100,37],[83,44,97,57],[67,56,85,77],[80,68,100,93],[69,3,82,18],[61,58,67,66],[56,48,60,56]],"gates":[{"z":[0,49,3,56],"sp":[5,53],"d":3,"go":">redlight"},{"z":[97,58,100,67],"sp":[93,62],"d":1,"go":">north"},{"z":[30,11,35,15],"sp":[33,22],"d":0,"go":">financial"},{"z":[44,50,50,55],"sp":[47,59],"d":2,"go":"docks"},{"z":[34.5,19,39.5,22],"sp":[37,25],"d":0,"go":"post"},{"z":[56,37,61,40],"sp":[58.5,43],"d":0,"go":"super"},{"z":[42,25,47,28],"sp":[44.5,31],"d":0,"go":"pawn"},{"z":[68.5,44,73.5,47],"sp":[71,50],"d":0,"go":"bigal"},{"z":[68.5,77,73.5,80],"sp":[71,83],"d":0,"go":"clothing"},{"z":[82.5,57,87.5,60],"sp":[88,62],"d":0,"go":"jewelry"},{"z":[72,18,77,21],"sp":[74.5,24],"d":0,"go":"bitsnbobs"},{"z":[3.5,46,8.5,49],"sp":[7,52],"d":0,"go":"pharmacy"},{"z":[7,80,12,83],"sp":[9.5,87],"d":0,"go":"sweets"},{"z":[82.5,93,87.5,96],"sp":[86,98.5],"d":0,"go":"print"},{"z":[14.5,37,19.5,40],"sp":[17,43],"d":0,"go":"nikeh"},{"z":[86,37,91,40],"sp":[89,42.5],"d":0,"go":"cyberforce"},{"z":[24.5,6,29.5,9],"sp":[27,12],"d":0,"go":"recycling"}]},{"id":"north","n":"North Side","pic":"market_town","st":"board","zoom":1.6,"h":[0,5,100,8],"pitch":0.6,"walk":[[[0,2],[100,2],[100,100],[0,100]]],"block":[[0,0,10,20],[7,12,25,41],[21,44,34,60],[33,17,43,30],[45,27,56,40],[58,34,68,50],[48,44,59,58],[32,66,40,77],[40,65,58,90],[38,0,52,18],[25,0,35,6],[51,8,66,27],[69,12,86,41],[66,0,100,10],[84,26,100,57],[69,64,98,100],[0,70,17,94]],"gates":[{"z":[0,44,3,58],"sp":[6,51],"d":3,"go":">east"},{"z":[17,41,21,44],"sp":[17,48],"d":0,"go":"auction"},{"z":[53,27,58,30],"sp":[58,33],"d":0,"go":"points"},{"z":[70.5,41,75.5,44],"sp":[73,47],"d":0,"go":"pmarket"},{"z":[87.5,57,92.5,60],"sp":[90,63],"d":0,"go":"itemmarket"},{"z":[5,94,13,100],"sp":[17,97],"d":2,"go":"bazaars"}]},{"id":"financial","n":"Financial","pic":"plate_heights_town","st":"plaque","zoom":1.6,"h":[0,4.5,100,7],"pitch":0.6,"walk":[[[0,2],[100,2],[100,100],[0,100]]],"block":[[3,12,33,42],[29,34,37,40],[0,0,8,20],[46,8,63,28],[36,0,48,17],[42,22,46,29],[55,24,59,29],[62,15,86,39],[81,26,100,53],[75,46,79,53],[88,53,100,62],[5,40,15,60],[0,62,12,78],[18,75,30,95],[42,50,58,62],[77,62,87,70],[87,57,89,62],[55,69,68,84],[46,72,54,88],[21,57,47,90],[0,80,12,100],[11,50,30,73]],"gates":[{"z":[97,70,100,88],"sp":[93,79],"d":1,"go":">centre"},{"z":[21.5,42,26.5,45],"sp":[24,47.5],"d":0,"go":"company"},{"z":[31,40,36,43],"sp":[34,47],"d":0,"go":"messaging"},{"z":[49.5,29,54.5,32],"sp":[52,36],"d":0,"go":"stocks"},{"z":[36,17,41,20],"sp":[39,23],"d":0,"go":"donator"},{"z":[82.5,53,87.5,56],"sp":[82,58],"d":0,"go":"bank"}]},{"id":"centre","n":"City Centre","pic":"thornbrook_town","st":"plaque","zoom":1.8,"h":[33,4.4,100,8.2],"pitch":0.6,"walk":[[[15,60],[19,52],[20,46.5],[24,46],[27,43],[33,42],[38,38],[41,35.5],[46,36],[52,38],[56,35.5],[60,35.5],[64,38],[70,41],[75,41.5],[79,46],[81,50.5],[85,51],[86.5,58],[86.5,62.5],[84,66],[80,66],[72,70],[68,78],[66,88],[64,100],[44,100],[42,92],[33,90],[33,84],[30,76],[24,68],[18,64]],[[63,94.5],[72,95],[75,95],[75,100],[63,100]]],"block":[[47.5,50,55,59]],"gates":[{"z":[45,97.5,62,100],"sp":[54,93],"d":2,"go":"@map"},{"z":[14,56.5,17.5,61],"sp":[20.5,60],"d":3,"go":"visitor"},{"z":[25.5,40,29.5,44],"sp":[28.5,47],"d":0,"go":"jail"},{"z":[40,32.5,43.5,36.5],"sp":[43,40],"d":0,"go":"archives"},{"z":[56,32.5,59.5,36.5],"sp":[58,40],"d":0,"go":"cityhall"},{"z":[70.5,38,74.5,42],"sp":[71.5,45.5],"d":0,"go":"community"},{"z":[80.5,47,84.5,51.5],"sp":[79.5,54.5],"d":0,"go":"museum"},{"z":[86.5,58,88.5,62.5],"sp":[83,61],"d":1,"go":"church"},{"z":[72,95,75.5,100],"sp":[68.5,97.5],"d":1,"go":"hospital"},{"z":[31,84.5,33.8,89.5],"sp":[36.5,89.5],"d":3,"go":"committee"},{"z":[17.5,43,20.5,47],"sp":[22,50],"d":0,"go":"faction"}]},{"id":"redlight","n":"Red-Light","pic":"gilded_spire_town","st":"neon","zoom":1.6,"h":[5,6,100,9],"pitch":0.6,"walk":[[[14,8],[20,6],[30,10],[46,6],[48,28],[57,32],[61,40],[68,56],[78,60],[80,72],[90,85],[100,88],[100,100],[36,100],[35,86],[32,83],[32,60],[24,58],[24,40],[18,38],[18,22]]],"block":[[48,0,67,29],[42,46,45,62],[55,46,58,62],[36,0,50,8]],"gates":[{"z":[40,97,90,100],"sp":[62,90],"d":2,"go":"@map"},{"z":[21,6,26,10],"sp":[24,14],"d":0,"go":"casino"},{"z":[14,8,19,13],"sp":[20,17],"d":3,"go":"crimes"},{"z":[44,6,48,10],"sp":[45,14],"d":0,"go":"dump"},{"z":[64,42,69,47],"sp":[64,52],"d":1,"go":"loanshark"},{"z":[82,72,87,77],"sp":[80,80],"d":1,"go":"missions"},{"z":[47,54,54,59],"sp":[52,66],"d":0,"go":"raceway"}]},{"id":"west","n":"West Side","pic":"halcyon_new_town","st":"stencil","zoom":1.8,"h":[20,5,100,8],"pitch":0.6,"walk":[[[28,40],[33,37],[44,38],[46,32],[50,32],[52,36],[60,38],[68,44],[74,46],[78,52],[72,60],[66,66],[64,72],[63,82],[66,82],[70,84],[70,90],[64,92],[63,100],[30,100],[28,92],[24,88],[24,74],[38,72],[42,65],[40,55],[34,50]]],"block":[[50,50,58,57]],"gates":[{"z":[38,97,62,100],"sp":[50,93],"d":2,"go":"@map"},{"z":[28,76,33,79],"sp":[33,83],"d":0,"go":"travel"},{"z":[45,32,50,36],"sp":[48,40],"d":0,"go":"education"},{"z":[70,83,74,88],"sp":[67,86],"d":1,"go":"gym"}]},{"id":"residential","n":"Residential","pic":"lumen_town","st":"board","zoom":1.8,"h":[10,5,100,8],"pitch":0.6,"walk":[[[30,0],[55,0],[62,15],[70,38],[78,55],[85,70],[90,100],[34,100],[28,95],[27,45],[29,25],[33,12]]],"block":[[34,32,56,42],[44,55,59,67],[35,0,55,21],[62,0,70,12]],"gates":[{"z":[36,97,88,100],"sp":[55,93],"d":2,"go":"@map"},{"z":[42,21,48,24],"sp":[45,28],"d":0,"go":"estate"},{"z":[78,58,82,63],"sp":[75,62],"d":1,"go":"newspaper"},{"z":[84,82,88,88],"sp":[82,86],"d":1,"go":"property"}]}]};
  const PL = DATA.places, DS = DATA.districts, byId = {};
  DS.forEach(function (d) { byId[d.id] = d; });
  const LS = { get: function (k, v) { try { const s = localStorage.getItem('ts_' + k); return s ? JSON.parse(s) : v; } catch (e) { return v; } },
               set: function (k, v) { try { localStorage.setItem('ts_' + k, JSON.stringify(v)); } catch (e) {} } };
  const clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  const src = function (id) { return (window.TS_PICS && window.TS_PICS[id]) || BASE + id + '.webp'; };
  const pics = {};
  const pic = function (id) { let p = pics[id]; if (!p) { p = pics[id] = new Image(); p.src = src(id); } return p; };

  /* ---------- shared look ---------- */
  const css = document.createElement('style');
  css.textContent = [
    '#ts-root{position:fixed;inset:0;z-index:2147483000;background:#05070a;display:flex;flex-direction:column;font-family:Arial,sans-serif}',
    '#ts-bar{display:flex;align-items:center;gap:4px;padding:6px 8px;background:#0b0f14;border-bottom:1px solid #1d2630}',
    '#ts-bar button{background:#121a22;color:#9fb3c4;border:1px solid #22303c;border-radius:4px;padding:5px 9px;font-size:12px;cursor:pointer}',
    '#ts-bar button.on{background:#123a3a;color:#d8fffb;border-color:#2fb5a8}',
    '#ts-bar button:hover{color:#fff}',
    '#ts-bar .sp{flex:1}',
    '#ts-bar.pulse button.d{animation:tsP .5s 3}@keyframes tsP{50%{border-color:#7ff5ea;color:#fff}}',
    '#ts-view{flex:1;position:relative;overflow:hidden}',
    '#ts-view canvas{position:absolute;inset:0;width:100%;height:100%;display:block}',
    '.ts-head{position:relative;height:118px;margin:0 0 10px;border-radius:6px;overflow:hidden;background:#05070a center 45%/cover no-repeat;box-shadow:inset 0 0 0 1px #1d2630}',
    '.ts-head:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(0,0,0,.55),rgba(0,0,0,0) 55%)}',
    '.ts-sign{position:absolute;left:14px;bottom:14px;z-index:1;font:bold 15px Arial,sans-serif;padding:6px 12px;border-radius:3px}',
    '.ts-go{position:absolute;right:10px;bottom:10px;z-index:1;background:rgba(5,7,10,.75);color:#9fe9e1;border:1px solid #2fb5a8;border-radius:4px;font-size:11px;padding:4px 8px;cursor:pointer}',
    '.ts-board{background:#3b2416;color:#f3e2c0;border:2px solid #1e120a}',
    '.ts-neon{background:rgba(12,6,14,.88);color:#ff4f6d;border:1px solid #ff4f6d;text-shadow:0 0 6px #ff4f6d,0 0 14px #ff4f6d}',
    '.ts-plaque{background:linear-gradient(#d9b45a,#8a6a26);color:#24180a;border:1px solid #5c4413}',
    '.ts-stencil{background:#3a3f44;color:#e8ecef;border:1px solid #23272a;font-family:"Courier New",monospace;text-transform:uppercase;letter-spacing:1px}',
    '#ts-nav{display:block;margin:2px 0;padding:4px 10px;color:#2fb5a8;font-weight:bold;font-size:12px;cursor:pointer}',
    '#ts-tab{position:fixed;left:0;top:45%;z-index:2147482000;background:#0b0f14;color:#2fb5a8;border:1px solid #2fb5a8;border-left:0;border-radius:0 5px 5px 0;writing-mode:vertical-rl;padding:10px 4px;font:bold 11px Arial;cursor:pointer}'
  ].join('');
  document.head.appendChild(css);

  /* ---------- floor plan ---------- */
  const inPoly = function (p, x, y) { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const a = p[i], b = p[j]; if ((a[1] > y) !== (b[1] > y) && x < (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; };
  const inRect = function (r, x, y) { return x >= r[0] && x <= r[2] && y >= r[1] && y <= r[3]; };
  const inShape = function (s, x, y) { return typeof s[0] === 'number' ? inRect(s, x, y) : inPoly(s, x, y); };
  const gateAt = function (D, x, y) { for (let i = 0; i < D.gates.length; i++) if (inRect(D.gates[i].z, x, y)) return D.gates[i]; return null; };
  const walkable = function (D, x, y) {
    if (x < 0.5 || y < 0.5 || x > 99.5 || y > 99.5) return false;
    for (let i = 0; i < D.block.length; i++) if (inShape(D.block[i], x, y)) return false;
    if (gateAt(D, x, y)) return true;
    for (let i = 0; i < D.walk.length; i++) if (inPoly(D.walk[i], x, y)) return true;
    return false;
  };
  const N = 100;   // path grid: one cell per percent
  const grid = function (D) {
    if (D.g) return D.g;
    const g = new Uint8Array(N * N);
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) g[j * N + i] = walkable(D, i + 0.5, j + 0.5) ? 1 : 0;
    return (D.g = g);
  };
  const snap = function (D, x, y) {
    if (walkable(D, x, y) && !gateAt(D, x, y)) return [x, y];
    for (let r = 1; r < 60; r++) for (let k = 0; k < 24; k++) { const a = k / 24 * 6.2832, qx = x + Math.cos(a) * r, qy = y + Math.sin(a) * r; if (walkable(D, qx, qy) && !gateAt(D, qx, qy)) return [qx, qy]; }
    return [50, 50];
  };
  // A* over the percent grid, then straightened with line-of-sight checks
  const path = function (D, ax, ay, bx, by, ar) {
    const g = grid(D), s = clamp(Math.floor(ay), 0, N - 1) * N + clamp(Math.floor(ax), 0, N - 1);
    let t = clamp(Math.floor(by), 0, N - 1) * N + clamp(Math.floor(bx), 0, N - 1);
    if (!g[t]) return null;
    const cost = new Float32Array(N * N).fill(1e9), from = new Int32Array(N * N).fill(-1), open = [s], H = function (k) { return Math.hypot(((k % N) - bx) * ar, Math.floor(k / N) - by); };
    cost[s] = 0;
    while (open.length) {
      let bi = 0, bf = 1e18; for (let i = 0; i < open.length; i++) { const f = cost[open[i]] + H(open[i]); if (f < bf) { bf = f; bi = i; } }
      const k = open[bi]; open[bi] = open[open.length - 1]; open.pop();
      if (k === t) break;
      const kx = k % N, ky = (k - kx) / N;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!dx && !dy) continue; const nx = kx + dx, ny = ky + dy; if (nx < 0 || ny < 0 || nx >= N || ny >= N) continue;
        const n = ny * N + nx; if (!g[n] || (dx && dy && (!g[ky * N + nx] || !g[ny * N + kx]))) continue;
        const c = cost[k] + Math.hypot(dx * ar, dy); if (c < cost[n]) { if (cost[n] >= 1e9) open.push(n); cost[n] = c; from[n] = k; }
      }
    }
    if (from[t] < 0 && t !== s) return null;
    const pts = []; for (let k = t; k !== s && k >= 0; k = from[k]) pts.push([k % N + 0.5, Math.floor(k / N) + 0.5]);
    pts.reverse(); if (pts.length) pts[pts.length - 1] = [bx, by]; else pts.push([bx, by]);
    const clear = function (p, q) { const n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) * 2); for (let i = 1; i < n; i++) if (!walkable(D, p[0] + (q[0] - p[0]) * i / n, p[1] + (q[1] - p[1]) * i / n)) return false; return true; };
    const out = []; let cur = [ax, ay], i = 0;
    while (i < pts.length) { let j = pts.length - 1; while (j > i && !clear(cur, pts[j])) j--; out.push(pts[j]); cur = pts[j]; i = j + 1; }
    return out;
  };

  /* ---------- signs ---------- */
  const STY = {
    board:   { bg: '#3b2416', bd: '#1e120a', fg: '#f3e2c0', font: 'bold ' },
    neon:    { bg: 'rgba(12,6,14,.88)', bd: '#ff4f6d', fg: '#ff4f6d', glow: '#ff4f6d', font: 'bold ' },
    plaque:  { bg: ['#d9b45a', '#8a6a26'], bd: '#5c4413', fg: '#24180a', font: 'bold ' },
    stencil: { bg: '#3a3f44', bd: '#23272a', fg: '#e8ecef', font: 'bold ', mono: 1, up: 1 },
    street:  { bg: 'rgba(6,20,24,.88)', bd: '#2fb5a8', fg: '#9fe9e1', font: 'bold ' }
  };
  const label = function (D, g) {
    if (g.go === '@map') return 'City ▸';
    if (g.go[0] === '>') { const t = byId[g.go.slice(1)]; return (g.d === 3 ? '◂ ' : '') + t.n + (g.d === 3 ? '' : ' ▸'); }
    return PL[g.go].n;
  };

  /* ---------- the street view ---------- */
  let V = null;   // live view, or null when closed
  const open = function (did) {
    if (V) return;
    const root = document.createElement('div'); root.id = 'ts-root';
    const bar = document.createElement('div'); bar.id = 'ts-bar';
    DS.forEach(function (d) { const b = document.createElement('button'); b.className = 'd'; b.textContent = d.n; b.dataset.d = d.id; b.onclick = function () { go(d.id); }; bar.appendChild(b); });
    const sp = document.createElement('span'); sp.className = 'sp'; bar.appendChild(sp);
    const hb = document.createElement('button'); hb.title = 'Pictures on Torn pages';
    const hs = function () { hb.textContent = 'Page pictures: ' + (LS.get('head', true) ? 'on' : 'off'); };
    hb.onclick = function () { LS.set('head', !LS.get('head', true)); hs(); head(); }; hs(); bar.appendChild(hb);
    const xb = document.createElement('button'); xb.textContent = '✕'; xb.title = 'Close'; xb.onclick = close; bar.appendChild(xb);
    const view = document.createElement('div'); view.id = 'ts-view';
    const cv = document.createElement('canvas'); view.appendChild(cv);
    root.appendChild(bar); root.appendChild(view); document.body.appendChild(root);
    V = { root: root, bar: bar, view: view, cv: cv, ctx: cv.getContext('2d'), keys: {}, hits: [], hover: null, t0: performance.now(), last: performance.now() };
    const st = LS.get('pos', null);
    go(did || (st && byId[st.d] ? st.d : 'east'), st && (!did || did === st.d) ? [st.x, st.y] : null);
    cv.addEventListener('mousemove', onMove); cv.addEventListener('click', onClick);
    window.addEventListener('keydown', onKey, true); window.addEventListener('keyup', onKeyUp, true);
    window.addEventListener('resize', size); size();
    V.raf = requestAnimationFrame(frame);
  };
  const close = function () {
    if (!V) return; save(); cancelAnimationFrame(V.raf); V.root.remove();
    window.removeEventListener('keydown', onKey, true); window.removeEventListener('keyup', onKeyUp, true); window.removeEventListener('resize', size);
    V = null;
  };
  const save = function () { if (V && V.D) LS.set('pos', { d: V.D.id, x: V.p[0], y: V.p[1] }); };
  const size = function () { if (!V) return; const r = V.view.getBoundingClientRect(), k = window.devicePixelRatio || 1; V.W = r.width; V.H = r.height; V.cv.width = Math.round(r.width * k); V.cv.height = Math.round(r.height * k); V.ctx.setTransform(k, 0, 0, k, 0, 0); };
  // go to a district; arrive by the street that leads back to where you came from
  const go = function (did, at) {
    const from = V.D && V.D.id, D = byId[did]; V.D = D; V.img = pic(D.pic); V.path = null; V.door = null; V.banner = performance.now();
    D.gates.forEach(function (g) { if (g.go[0] !== '>' && g.go !== '@map') pic(PL[g.go].p); });   // warm up the page pictures
    let p = at;
    if (!p && from) { const back = D.gates.find(function (g) { return g.go === '>' + from; }); if (back) p = back.sp.slice(); }
    if (!p) { const m = D.gates.find(function (g) { return g.go === '@map' || g.go[0] === '>'; }); p = m ? m.sp.slice() : [50, 60]; }
    V.p = snap(D, p[0], p[1]); V.dir = Math.PI / 2; V.yaw = 0; V.cam = null; V.lock = gateAt(D, V.p[0], V.p[1]);
    [].forEach.call(V.bar.querySelectorAll('button.d'), function (b) { b.classList.toggle('on', b.dataset.d === did); });
    save();
  };
  // geometry: the picture is shown "zoom" screens tall and scrolls with you
  const geo = function () {
    const im = V.img, ar = im.naturalWidth ? im.naturalWidth / im.naturalHeight : 1.5;
    let ph = V.H * V.D.zoom, pw = ph * ar;
    if (pw < V.W) { pw = V.W; ph = pw / ar; }
    const px = V.p[0] / 100 * pw, py = V.p[1] / 100 * ph;
    const tx = clamp(px - V.W / 2, 0, pw - V.W), ty = clamp(py - V.H / 2, 0, Math.max(0, ph - V.H));
    if (!V.cam) V.cam = [tx, ty]; else { V.cam[0] += (tx - V.cam[0]) * 0.12; V.cam[1] += (ty - V.cam[1]) * 0.12; }
    return { pw: pw, ph: ph, ar: ar, cx: V.cam[0], cy: V.cam[1] };
  };
  const toPct = function (G, sx, sy) { return [(sx + G.cx) / G.pw * 100, (sy + G.cy) / G.ph * 100]; };
  const hPct = function (D, y) { const h = D.h; return h[1] + (h[3] - h[1]) * clamp((y - h[0]) / (h[2] - h[0]), -0.2, 1.2); };
  const figPx = function (D, G, y) { return hPct(D, y) / 100 * G.ph * 1.1; };   // body height in pixels at that depth
  const atDoor = function (g) { return inRect(g.z, V.p[0], V.p[1]) || Math.hypot((V.p[0] - g.sp[0]) * (V.G ? V.G.ar : 1.5), V.p[1] - g.sp[1]) < 3; };
  const enter = function (g) {
    const P = PL[g.go]; save();
    if (window.TS_NAV) return window.TS_NAV(P);
    location.href = 'https://www.torn.com/' + P.u;   // the one page visit this click asked for
  };
  const doorAt = function (sx, sy) { for (let i = V.hits.length - 1; i >= 0; i--) { const h = V.hits[i]; if (sx >= h.x && sx <= h.x + h.w && sy >= h.y && sy <= h.y + h.h) return h.g; } return null; };
  const onMove = function (e) {
    const r = V.cv.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top;
    let g = doorAt(sx, sy); if (!g && V.G) g = gateAt(V.D, toPct(V.G, sx, sy)[0], toPct(V.G, sx, sy)[1]);
    V.hover = g; V.cv.style.cursor = g ? 'pointer' : 'default';
  };
  const walkTo = function (x, y, door) {
    const q = door ? door.sp : snap(V.D, x, y), pth = path(V.D, V.p[0], V.p[1], q[0], q[1], V.G.ar);
    if (pth) { V.path = pth; V.door = door || null; V.mark = { x: q[0], y: q[1], t: performance.now() }; }
  };
  const onClick = function (e) {
    if (!V.G) return;
    const r = V.cv.getBoundingClientRect(), sx = e.clientX - r.left, sy = e.clientY - r.top, q = toPct(V.G, sx, sy);
    const g = doorAt(sx, sy) || gateAt(V.D, q[0], q[1]);
    if (g) {
      if (g.go === '@map') { if (atDoor(g)) pulse(); else walkTo(0, 0, g); return; }
      if (g.go[0] === '>') { if (atDoor(g)) go(g.go.slice(1)); else walkTo(0, 0, g); return; }
      if (atDoor(g)) enter(g); else walkTo(0, 0, g);   // first click walks there, a click at the door goes in
      return;
    }
    walkTo(q[0], q[1], null);
  };
  const pulse = function () { V.bar.classList.remove('pulse'); void V.bar.offsetWidth; V.bar.classList.add('pulse'); };
  const KEYS = { ArrowUp: [0, -1], KeyW: [0, -1], ArrowDown: [0, 1], KeyS: [0, 1], ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0] };
  const onKey = function (e) {
    if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') V.keys[e.code] = 1;
    else if (KEYS[e.code]) { V.keys[e.code] = 1; V.path = null; e.preventDefault(); e.stopPropagation(); }
    else if (e.code === 'Escape') close();
    else if (e.code === 'Enter' || e.code === 'Space') {
      const g = V.D.gates.find(atDoor); e.preventDefault(); e.stopPropagation();
      if (!g) return; if (g.go === '@map') pulse(); else if (g.go[0] === '>') go(g.go.slice(1)); else enter(g);
    }
  };
  const onKeyUp = function (e) { if (V) delete V.keys[e.code]; };

  const step = function (dt) {
    const G = V.G; if (!G) return;
    const run = V.keys.ShiftLeft || V.keys.ShiftRight, sp = figPx(V.D, G, V.p[1]) * (run ? 3.5 : 1.9) * dt;   // screen pixels this frame
    let mx = 0, my = 0; for (const k in V.keys) if (KEYS[k]) { mx += KEYS[k][0]; my += KEYS[k][1]; }
    let moved = false; const p0 = V.p.slice();
    if (mx || my) {
      const l = Math.hypot(mx, my), nx = V.p[0] + mx / l * sp / G.pw * 100, ny = V.p[1] + my / l * sp / G.ph * 100;
      if (walkable(V.D, nx, ny)) { V.p = [nx, ny]; moved = true; } else if (walkable(V.D, nx, V.p[1])) { V.p[0] = nx; moved = true; } else if (walkable(V.D, V.p[0], ny)) { V.p[1] = ny; moved = true; }
      V.dir = Math.atan2(my, mx);
    } else if (V.path && V.path.length) {
      const t = V.path[0], dx = (t[0] - V.p[0]) / 100 * G.pw, dy = (t[1] - V.p[1]) / 100 * G.ph, d = Math.hypot(dx, dy);
      if (d <= sp) { V.p = t.slice(); V.path.shift(); } else { V.p = [V.p[0] + dx / d * sp / G.pw * 100, V.p[1] + dy / d * sp / G.ph * 100]; }
      V.dir = Math.atan2(dy, dx); moved = true;
      if (!V.path.length) V.path = null;
    }
    // stepping onto a street that leads to another district moves you there (no page visit)
    const g = gateAt(V.D, V.p[0], V.p[1]);
    const dpx = Math.hypot((V.p[0] - p0[0]) / 100 * G.pw, (V.p[1] - p0[1]) / 100 * G.ph);
    V.ph = (V.ph || 0) + dpx / ((V.fs || 40) * 0.72) * Math.PI;
    V.amt = (V.amt || 0) + ((dpx > 0.01 ? 1 : 0) - (V.amt || 0)) * Math.min(1, dt * 10);
    if (moved) { const ty = Math.atan2(Math.cos(V.dir), Math.sin(V.dir)); let d = ty - (V.yaw || 0); d = Math.atan2(Math.sin(d), Math.cos(d)); V.yaw = (V.yaw || 0) + d * Math.min(1, dt * 12); }
    if (moved && g && g !== V.lock && g.go[0] === '>') { go(g.go.slice(1)); return; }
    if (!g) V.lock = null;
  };

  const sign = function (ctx, text, x, y, sty, lit, k) {
    const S = STY[sty], fs = Math.round(12 * k);
    ctx.font = S.font + fs + 'px ' + (S.mono ? '"Courier New",monospace' : 'Arial,sans-serif');
    const t = S.up ? text.toUpperCase() : text, w = ctx.measureText(t).width + 14 * k, h = fs + 10 * k, bx = Math.round(x - w / 2), by = Math.round(y - h);
    ctx.save();
    if (lit) { ctx.shadowColor = S.glow || '#7ff5ea'; ctx.shadowBlur = 14; }
    if (Array.isArray(S.bg)) { const gr = ctx.createLinearGradient(0, by, 0, by + h); gr.addColorStop(0, S.bg[0]); gr.addColorStop(1, S.bg[1]); ctx.fillStyle = gr; } else ctx.fillStyle = S.bg;
    ctx.fillRect(bx, by, w, h); ctx.shadowBlur = 0;
    ctx.lineWidth = lit ? 2 : 1; ctx.strokeStyle = lit ? '#7ff5ea' : S.bd; ctx.strokeRect(bx + 0.5, by + 0.5, w - 1, h - 1);
    if (S.glow) { ctx.shadowColor = S.glow; ctx.shadowBlur = 8; }
    ctx.fillStyle = lit && !S.glow ? '#ffffff' : S.fg; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, x, by + h / 2 + 1);
    ctx.restore();
    return { x: bx, y: by, w: w, h: h };
  };
  /* ---------- the walker: a realistic figure with a skeleton, drawn fresh every frame ---------- */
  // metres; x = side, y = up, z = forward. The camera looks down at PITCH, like the painted streets.
  let CP = Math.cos(0.6), SPn = Math.sin(0.6);
  const setPitch = function (p) { CP = Math.cos(p); SPn = Math.sin(p); };
  const COL = {
    skin: ['#b98262', '#d9a684'], hair: ['#1f1712', '#3a2a20'], jacket: ['#23272e', '#454c58'],
    shirt: ['#6d7378', '#9aa1a7'], jeans: ['#26354b', '#41587a'], boot: ['#17120f', '#3a2c22']
  };
  const leg = function (side, ph, amt) {
    const h = amt * 0.42 * Math.sin(ph), k = 0.06 + amt * 0.75 * Math.pow(Math.max(0, Math.cos(ph)), 1.6);
    const hip = [side * 0.095, 0.95, 0], knee = [side * 0.1, hip[1] - 0.45 * Math.cos(h), 0.45 * Math.sin(h)];
    const a = h - k, ank = [side * 0.1, knee[1] - 0.44 * Math.cos(a), knee[2] + 0.44 * Math.sin(a)];
    const lift = amt * 0.12 * Math.max(0, -Math.sin(ph)) * Math.max(0, Math.cos(ph) + 0.3);
    const toe = [side * 0.105, ank[1] - 0.06 + lift * 0.3, ank[2] + 0.17 - lift * 0.2];
    return { hip: hip, knee: knee, ank: ank, toe: toe };
  };
  const arm = function (side, ph, amt, sh) {
    const a = -amt * 0.38 * Math.sin(ph) + 0.04, e = 0.18 + amt * 0.3 * Math.max(0, Math.sin(-ph) + 0.3);
    const el = [sh[0] + side * 0.03, sh[1] - 0.29 * Math.cos(a), sh[2] + 0.29 * Math.sin(a)];
    const b = a + e, hand = [el[0] + side * 0.01, el[1] - 0.26 * Math.cos(b), el[2] + 0.26 * Math.sin(b)];
    return { el: el, hand: hand };
  };
  const figure = function (ctx, x, y, hh, yaw, ph, amt, t) {
    const s = hh / (1.78 * CP), cy = Math.cos(yaw), sy = Math.sin(yaw);
    const L = leg(1, ph, amt), R = leg(-1, ph + Math.PI, amt);
    const drop = Math.min(L.ank[1], R.ank[1]) - 0.075;              // keep the lower foot on the ground
    const br = Math.sin(t / 900) * 0.004 * (1 - amt), lean = 0.05 * amt, tw = 0.05 * amt * Math.sin(ph);
    const pel = [0, 0.97, 0], chest = [0, 1.36 + br, lean];
    const shL = [0.165, 1.42 + br, lean - tw], shR = [-0.165, 1.42 + br, lean + tw];
    const AL = arm(1, ph + Math.PI, amt, shL), AR = arm(-1, ph, amt, shR);
    const neck = [0, 1.5 + br, lean + 0.01], head = [0, 1.63 + br, lean + 0.025];
    // local -> screen
    const P = function (q) {
      const qy = q[1] - drop, wx = q[0] * cy + q[2] * sy, wz = -q[0] * sy + q[2] * cy;
      return [x + wx * s, y - qy * CP * s + wz * SPn * s, wz * CP + qy * SPn];
    };
    const parts = [];
    const cap = function (a, b, w, c, z) { const A = P(a), B = P(b); parts.push({ k: 'c', A: A, B: B, w: w * s, c: c, z: (z !== undefined ? z : (A[2] + B[2]) / 2) }); };
    // legs, boots
    [L, R].forEach(function (G) { cap(G.hip, G.knee, 0.15, COL.jeans); cap(G.knee, G.ank, 0.115, COL.jeans); cap(G.ank, G.toe, 0.1, COL.boot); });
    // body: jacket over hips and chest, collar, neck
    cap([0.11, 0.93, 0], [-0.11, 0.93, 0], 0.19, COL.jeans);                       // hips
    cap([0, 0.99, 0.005], [0, 1.31 + br, lean * 0.85], 0.28, COL.jacket);           // body
    cap([0.12, 1.0, 0], [-0.12, 1.0, 0], 0.17, COL.jacket);                         // jacket hem
    cap(shL, shR, 0.15, COL.jacket);                                                 // shoulders
    cap([0, 1.4 + br, lean + 0.05], [0, 1.46 + br, lean + 0.06], 0.1, COL.shirt);
    cap(neck, [0, 1.55 + br, lean + 0.02], 0.09, COL.skin);
    // arms: sleeves and hands
    [[shL, AL], [shR, AR]].forEach(function (S) { cap(S[0], S[1].el, 0.1, COL.jacket); cap(S[1].el, S[1].hand, 0.085, COL.jacket); const H = P(S[1].hand); parts.push({ k: 'h', A: H, r: 0.045 * s, z: H[2] + 0.01 }); });
    const Hd = P(head), back = [head[0] - 0.035 * 0, head[1] + 0.015, head[2] - 0.035];
    parts.push({ k: 'head', A: Hd, B: P(back), z: Hd[2] });
    parts.sort(function (a, b) { return a.z - b.z; });
    ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    // soft shadow under the feet
    const g = ctx.createRadialGradient(x, y, 0, x, y, 0.42 * s);
    g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x, y, 0.42 * s, 0.17 * s, 0, 0, 6.2832); ctx.fill();
    const draw = function (o, out) {
      if (o.k === 'c') {
        ctx.strokeStyle = out ? 'rgba(0,0,0,.55)' : o.c[0]; ctx.lineWidth = o.w + (out ? 1.4 : 0);
        ctx.beginPath(); ctx.moveTo(o.A[0], o.A[1]); ctx.lineTo(o.B[0], o.B[1]); ctx.stroke();
        if (!out) { ctx.strokeStyle = o.c[1]; ctx.globalAlpha = 0.55; ctx.lineWidth = o.w * 0.38; ctx.beginPath(); ctx.moveTo(o.A[0] - o.w * 0.2, o.A[1] - o.w * 0.08); ctx.lineTo(o.B[0] - o.w * 0.2, o.B[1] - o.w * 0.08); ctx.stroke(); ctx.globalAlpha = 1; }
      } else if (o.k === 't') {
        ctx.beginPath(); o.Q.forEach(function (q, i) { if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath();
        if (out) { ctx.strokeStyle = 'rgba(0,0,0,.75)'; ctx.lineWidth = o.w + 2; ctx.stroke(); return; }
        const xs = o.Q.map(function (q) { return q[0]; }), gx = ctx.createLinearGradient(Math.min.apply(0, xs) - o.w / 2, 0, Math.max.apply(0, xs) + o.w / 2, 0);
        gx.addColorStop(0, COL.jacket[1]); gx.addColorStop(0.55, COL.jacket[0]); gx.addColorStop(1, '#15181c');
        ctx.fillStyle = gx; ctx.strokeStyle = gx; ctx.lineWidth = o.w; ctx.fill(); ctx.stroke();
        // zip line down the front, only when the front faces the camera
        if (cy > 0.2) { const a = P([0, 0.98, 0.08]), b = P([0, 1.4 + br, lean + 0.09]); ctx.strokeStyle = 'rgba(0,0,0,.45)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      } else if (o.k === 'h') {
        ctx.fillStyle = out ? 'rgba(0,0,0,.75)' : COL.skin[0]; ctx.beginPath(); ctx.arc(o.A[0], o.A[1], o.r + (out ? 1 : 0), 0, 6.2832); ctx.fill();
      } else {
        const r = 0.105 * s, rh = 0.125 * s * CP + 0.05 * s * SPn;
        if (out) { ctx.fillStyle = 'rgba(0,0,0,.75)'; ctx.beginPath(); ctx.ellipse(o.A[0], o.A[1], r + 1, rh + 1, 0, 0, 6.2832); ctx.fill(); return; }
        const gs = ctx.createRadialGradient(o.A[0] - r * 0.35, o.A[1] - rh * 0.3, r * 0.1, o.A[0], o.A[1], r * 1.2);
        gs.addColorStop(0, COL.skin[1]); gs.addColorStop(1, COL.skin[0]);
        ctx.fillStyle = gs; ctx.beginPath(); ctx.ellipse(o.A[0], o.A[1], r, rh, 0, 0, 6.2832); ctx.fill();
        // hair: a cap that sits toward the back of the head, so you see the face walking towards you
        ctx.save(); ctx.beginPath(); ctx.ellipse(o.A[0], o.A[1], r, rh, 0, 0, 6.2832); ctx.clip();
        const fx = (o.A[0] - o.B[0]), fy = (o.A[1] - o.B[1]), f = Math.max(0, cy);   // f: how much the face is turned to us
        const gh = ctx.createLinearGradient(o.A[0], o.A[1] - rh, o.A[0], o.A[1] + rh);
        gh.addColorStop(0, COL.hair[1]); gh.addColorStop(1, COL.hair[0]);
        ctx.fillStyle = gh; ctx.beginPath(); ctx.ellipse(o.B[0] - fx * 0.6, o.B[1] - rh * (0.35 + 0.35 * f - 0.45 * Math.max(0, -cy)) - fy * 0.6, r * 1.15, rh * (1.05 - 0.25 * f + 0.2 * Math.max(0, -cy)), 0, 0, 6.2832); ctx.fill();
        ctx.restore();
        // ears and a hint of eyes and nose when facing us
        if (f > 0.35) { ctx.fillStyle = 'rgba(30,18,12,' + (0.55 * f) + ')'; const ex = r * 0.38 * cy, ey = o.A[1] + rh * 0.05; ctx.fillRect(o.A[0] - ex - 1.2, ey, 2.2, 1.4); ctx.fillRect(o.A[0] + ex - 1, ey, 2.2, 1.4); }
      }
    };
    parts.forEach(function (o) { draw(o, true); });
    parts.forEach(function (o) { draw(o, false); });
    ctx.restore();
  };
  const frame = function (now) {
    if (!V) return;
    V.raf = requestAnimationFrame(frame);
    const dt = Math.min(0.05, (now - V.last) / 1000); V.last = now;
    const ctx = V.ctx, D = V.D; ctx.fillStyle = '#05070a'; ctx.fillRect(0, 0, V.W, V.H);
    if (!V.img.complete || !V.img.naturalWidth) { ctx.fillStyle = '#2fb5a8'; ctx.font = '13px Arial'; ctx.textAlign = 'center'; ctx.fillText('Loading ' + D.n + '…', V.W / 2, V.H / 2); return; }
    step(dt); if (V.D !== D) return;
    const G = V.G = geo(), k = clamp(V.H / 760, 0.85, 1.35);
    ctx.drawImage(V.img, -G.cx, -G.cy, G.pw, G.ph);
    // destination ring
    if (V.mark && now - V.mark.t < 700) { const a = 1 - (now - V.mark.t) / 700, mx = V.mark.x / 100 * G.pw - G.cx, my = V.mark.y / 100 * G.ph - G.cy; ctx.strokeStyle = 'rgba(127,245,234,' + a + ')'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(mx, my, 14 * (1.4 - a), 6 * (1.4 - a), 0, 0, 6.2832); ctx.stroke(); }
    // signs, back to front
    V.hits = [];
    const gs = D.gates.slice().sort(function (a, b) { return a.z[1] - b.z[1]; });
    let near = null;
    gs.forEach(function (g) {
      const street = g.go === '@map' || g.go[0] === '>';
      const cx = (g.z[0] + g.z[2]) / 2 / 100 * G.pw - G.cx, cy = (street ? (g.z[1] + g.z[3]) / 2 : g.z[1]) / 100 * G.ph - G.cy - (street ? 0 : 6 * k);
      if (cx < -150 || cx > V.W + 150 || cy < -40 || cy > V.H + 60) return;
      const here = atDoor(g); if (here && !street) near = g;
      const lit = here || V.hover === g || V.door === g;
      const h = sign(ctx, label(D, g), cx, cy, street ? 'street' : D.st, lit, k); h.g = g; V.hits.push(h);
    });
    // walker
    setPitch(D.pitch || 0.6);
    const fh = Math.max(12, figPx(D, G, V.p[1])); V.fs = fh / (1.78 * CP);
    figure(ctx, V.p[0] / 100 * G.pw - G.cx, V.p[1] / 100 * G.ph - G.cy, fh, V.yaw || 0, V.ph || 0, V.amt || 0, now);
    // at a door: a small hint
    if (near) {
      const t = 'Click the sign to enter', fs = Math.round(11 * k); ctx.font = fs + 'px Arial,sans-serif';
      const w = ctx.measureText(t).width + 16, x = V.W / 2 - w / 2, y = V.H - 34 * k;
      ctx.fillStyle = 'rgba(5,7,10,.8)'; ctx.fillRect(x, y, w, 22 * k); ctx.strokeStyle = '#2fb5a8'; ctx.strokeRect(x + 0.5, y + 0.5, w - 1, 22 * k - 1);
      ctx.fillStyle = '#9fe9e1'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, V.W / 2, y + 11 * k);
    }
    // district name as you arrive
    const bt = (now - V.banner) / 1000;
    if (bt < 2.4) {
      const a = bt < 0.3 ? bt / 0.3 : bt > 1.8 ? (2.4 - bt) / 0.6 : 1;
      ctx.save(); ctx.globalAlpha = a; ctx.font = 'bold ' + Math.round(26 * k) + 'px Arial,sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.shadowColor = '#000'; ctx.shadowBlur = 12; ctx.fillStyle = '#e8fffd'; ctx.fillText(D.n.toUpperCase(), V.W / 2, 46 * k);
      ctx.fillStyle = '#2fb5a8'; ctx.fillRect(V.W / 2 - 40 * k, 64 * k, 80 * k, 2); ctx.restore();
    }
  };

  /* ---------- pictures on Torn pages ---------- */
  const keyOf = function (u) {
    const a = document.createElement('a'); a.href = /^https?:/.test(u) ? u : 'https://www.torn.com/' + u;
    const q = new URLSearchParams(a.search), path = a.pathname.replace(/^\//, '');
    return path + (q.get('sid') ? '?sid=' + q.get('sid') : '') + (q.get('step') ? '?step=' + q.get('step') : '');
  };
  const KEYMAP = {}; for (const id in PL) KEYMAP[keyOf(PL[id].u)] = id;
  const districtOf = function (id) { for (let i = 0; i < DS.length; i++) if (DS[i].gates.some(function (g) { return g.go === id; })) return DS[i]; return null; };
  let headFor = null;
  const head = function () {
    const old = document.querySelector('.ts-head');
    const id = LS.get('head', true) ? KEYMAP[keyOf(window.TS_LOC ? window.TS_LOC() : location.href)] : null;
    if (!id) { if (old) old.remove(); headFor = null; return; }
    if (old && headFor === id) return;
    const host = document.querySelector('.content-wrapper'); if (!host) return;
    if (old) old.remove();
    const P = PL[id], D = districtOf(id), h = document.createElement('div');
    h.className = 'ts-head'; h.style.backgroundImage = 'url("' + src(P.p) + '")';
    const s = document.createElement('div'); s.className = 'ts-sign ts-' + (D ? D.st : 'board'); s.textContent = P.n; h.appendChild(s);
    const b = document.createElement('div'); b.className = 'ts-go'; b.textContent = 'Back to the street'; b.onclick = function () { open(D && D.id); }; h.appendChild(b);
    host.insertBefore(h, host.firstChild); headFor = id;
  };

  /* ---------- way in: a link under City in the sidebar, or a small tab on the left ---------- */
  const launcher = function () {
    if (document.getElementById('ts-nav') || document.getElementById('ts-tab')) return;
    const city = document.querySelector('#sidebar a[href*="city.php"], #nav-city a');
    if (city) {
      const row = city.closest('div[class*="area-desktop"], li, div') || city.parentNode, a = document.createElement('a');
      a.id = 'ts-nav'; a.textContent = 'Torn Streets'; a.onclick = function (e) { e.preventDefault(); open(); };
      row.parentNode.insertBefore(a, row.nextSibling);
    } else {
      const t = document.createElement('div'); t.id = 'ts-tab'; t.textContent = 'STREETS'; t.onclick = function () { open(); }; document.body.appendChild(t);
    }
  };

  window.TornStreets = { open: open, close: close };
  launcher(); head();
  let lastUrl = location.href;
  setInterval(function () { if (location.href !== lastUrl || !document.querySelector('.ts-head')) { lastUrl = location.href; head(); } launcher(); }, 1000);   // page.php views change without a reload; reads the page only
  if (window.TS_PREVIEW) open();
})();
