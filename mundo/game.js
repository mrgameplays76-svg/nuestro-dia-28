const pt = (x, y)=>({
        x,
        y
    });
const project = ({ x, y })=>pt(768 + 32 * (x - y), 96 + 16 * (x + y));
const inverse = ({ x, y })=>pt((y - 96) / 32 + (x - 768) / 64, (y - 96) / 32 - (x - 768) / 64);
const dist = (a, b)=>Math.hypot(a.x - b.x, a.y - b.y);
const clamp = (v, min, max)=>Math.max(min, Math.min(max, v));
const pine = [
    [
        2,
        2
    ],
    [
        3,
        3
    ],
    [
        5,
        2
    ],
    [
        7,
        1
    ],
    [
        8,
        3
    ],
    [
        4,
        6
    ],
    [
        2,
        7
    ],
    [
        1,
        8
    ],
    [
        2,
        10
    ],
    [
        5,
        12
    ],
    [
        4,
        13
    ],
    [
        6,
        15
    ],
    [
        7,
        17
    ],
    [
        3,
        17
    ],
    [
        1,
        16
    ],
    [
        14,
        2
    ],
    [
        15,
        4
    ],
    [
        17,
        3
    ],
    [
        19,
        2
    ],
    [
        19,
        6
    ],
    [
        17,
        8
    ],
    [
        20,
        9
    ],
    [
        15,
        12
    ],
    [
        18,
        14
    ],
    [
        19,
        16
    ],
    [
        17,
        18
    ],
    [
        15,
        19
    ],
    [
        3,
        20
    ],
    [
        8,
        20
    ],
    [
        6,
        19
    ],
    [
        1,
        13
    ],
    [
        13,
        16
    ],
    [
        16,
        6
    ]
].map(([x, y])=>pt(x, y));
const flowers = [
    pt(6, 9),
    pt(16, 10),
    pt(13, 14)
], porch = pt(7, 7), plots = [
    pt(4, 8),
    pt(5, 8),
    pt(8, 6)
];
const dirs = [
    pt(1, 0),
    pt(0, 1),
    pt(-1, 0),
    pt(0, -1)
];
function free(x, y) {
    return x >= 1 && x <= 20 && y >= 1 && y <= 20 && (!(x >= 10 && x <= 11) || y === 10) && !(x >= 5 && x <= 8 && y >= 4 && y <= 6) && !pine.some((p)=>x === p.x && y === p.y);
}
function path(start, goal) {
    const queue = [
        {
            p: pt(Math.round(start.x), Math.round(start.y)),
            steps: []
        }
    ], seen = new Set();
    let best = queue[0];
    for(let i = 0; i < queue.length; i++){
        const n = queue[i], key = n.p.x * 32 + n.p.y;
        if (seen.has(key)) continue;
        seen.add(key);
        if (dist(n.p, goal) < dist(best.p, goal)) best = n;
        if (dist(best.p, goal) < .01) break;
        for (const d of dirs){
            const x = n.p.x + d.x, y = n.p.y + d.y;
            if (free(x, y)) queue.push({
                p: pt(x, y),
                steps: [
                    ...n.steps,
                    pt(x, y)
                ]
            });
        }
    }
    return best.steps;
}
function restore(v) {
    const safe = free(v?.x, v?.y) && Number.isInteger(v.x) && Number.isInteger(v.y);
    return {
        x: safe ? v.x : 8,
        y: safe ? v.y : 10,
        flowers: Number.isInteger(v?.flowers) ? v.flowers & 7 : 0,
        decor: plots.map((_, i)=>[
                0,
                1,
                2,
                3
            ].includes(v?.decor?.[i]) ? v.decor[i] : 0),
        zoom: clamp(Number(v?.zoom) || 1, .7, 1.7)
    };
}
function terrain(make) {
    const sheet = make();
    sheet.width = 1536;
    sheet.height = 908;
    const c = sheet.getContext('2d');
    let seed = 28;
    const rand = (n)=>(seed = seed * 16807 % 2147483647) % n;
    const tile = (x, y, w, h, f)=>{
        c.fillStyle = f;
        c.beginPath();
        c.moveTo(x - w, y);
        c.lineTo(x, y - h);
        c.lineTo(x + w, y);
        c.lineTo(x, y + h);
        c.fill();
    };
    c.fillStyle = '#347d80';
    c.fillRect(0, 0, 1536, 908);
    for(let i = 0; i < 4400; i++){
        c.fillStyle = i % 2 ? '#65bec044' : '#204d6c30';
        c.fillRect(rand(1536), rand(908), rand(18) + 3, 2);
    }
    for(let x = 0; x <= 21; x++)for(let y = 0; y <= 21; y++){
        const p = project(pt(x, y)), river = x === 10 || x === 11;
        if (river) continue;
        const road = y === 10 || x === 7 && y >= 6 && y <= 10 || x === 13 && y > 10 && y < 15;
        const f = road ? [
            '#dca967',
            '#edc27d'
        ] : x === 9 || x === 12 ? [
            '#bbc978',
            '#baca7d'
        ] : [
            '#95b966',
            '#92b863',
            '#9dbf6b'
        ];
        tile(p.x, p.y + 7, 33, 17, '#91704a');
        tile(p.x, p.y + 4, 33, 17, '#f2ca82');
        tile(p.x, p.y, 33, 17, f[rand(f.length)]);
        for(let i = 0; i < 20; i++){
            const a = rand(30) - 15, b = rand(30) - 15;
            c.fillStyle = road ? '#bd855955' : i % 2 ? '#527e4a55' : '#f6e99070';
            c.fillRect(p.x + a - b, p.y + Math.floor((a + b) / 2), rand(4) + 1, 2);
        }
        if (!road && rand(4) === 0) {
            c.fillStyle = '#fff0af';
            c.fillRect(p.x, p.y, 3, 3);
            c.fillRect(p.x + 5, p.y - 4, 3, 3);
        }
    }
    for(let i = 0; i < 440; i++){
        const a = pt(rand(210) / 10, rand(210) / 10);
        if (Math.abs(a.x - 10.5) < 1.1 || Math.abs(a.y - 10) < .57 || Math.abs(a.x - 7) < .6 && a.y < 10 || Math.abs(a.x - 13) < .6 && a.y < 15) continue;
        const { x, y } = project(a);
        c.fillStyle = '#598644';
        c.fillRect(x, y, 2, 5);
        c.fillRect(x + 3, y - 2, 2, 6);
        if (i % 3 === 0) {
            c.fillStyle = [
                '#ffdfa2',
                '#fff6e1',
                '#f49070'
            ][rand(3)];
            c.fillRect(x - 1, y - 1, 4, 3);
            c.fillRect(x + 2, y - 4, 4, 3);
        }
    }
    for(let i = 0; i < 32; i++){
        const { x, y } = project(pt(9.47, i * .67));
        if (Math.abs(i * .67 - 10) < 1) continue;
        c.fillStyle = '#edf6c962';
        c.fillRect(x, y, 10, 2);
        c.fillStyle = '#6c907b';
        c.fillRect(x - 7, y - 3, 6, 5);
    }
    for(let i = 0; i <= 32; i++){
        const { x, y } = project(pt(9.5 + i / 16, 10));
        c.fillStyle = i % 4 ? '#d49765' : '#894c3b';
        c.fillRect(x - 13, y - 4, 27, 9);
        for (const sign of [
            -1,
            1
        ]){
            c.fillStyle = '#a13d36';
            if (i % 8 === 0) c.fillRect(x + sign * 14, y - sign * 7 - 17, 4, 19);
            c.fillStyle = '#ed6245';
            c.fillRect(x + sign * 14, y - sign * 7 - 14, 4, 4);
        }
    }
    return sheet;
}
function paint(c, kind, x, y, t = 0, id = 0) {
    const r = (dx, dy, w, h, f)=>{
        c.fillStyle = f;
        c.fillRect(x + dx, y + dy, w, h);
    };
    const poly = (f, ...dots)=>{
        c.fillStyle = f;
        c.beginPath();
        for(let i = 0; i < dots.length; i += 2)c.lineTo(x + dots[i], y + dots[i + 1]);
        c.fill();
    };
    c.fillStyle = '#224e3940';
    c.beginPath();
    c.ellipse(x, y, kind === 'pine' ? 24 : 12, kind === 'pine' ? 10 : 5, 0, 0, 7);
    c.fill();
    if (kind === 'pine') {
        const h = 55 + id % 4 * 9;
        r(-5, -36, 10, 37, '#654331');
        for(let i = 0; i < 3; i++){
            const z = -12 - i * 17, w = 29 - i * 5;
            poly('#174d43', -w, z, 0, -h - i * 15, w, z, 0, z + 6);
            poly(i === 2 ? '#63a460' : '#367b50', -w, z, 0, -h - i * 15, 5, z - 10, -9, z - 4);
        }
    } else if (kind === 'cabin') {
        poly('#75412e', -100, -65, 0, -17, 0, 38, -100, -12);
        poly('#ae6137', 0, -17, 100, -66, 100, -12, 0, 38);
        for(let i = 1; i <= 6; i++)poly('#d58b49', 0, -17 + i * 8, 100, -66 + i * 8, 100, -64 + i * 8, 0, -15 + i * 8);
        poly('#482c32', -116, -64, -54, -131, 58, -76, 0, -8);
        poly('#874238', -113, -69, -54, -137, 58, -82, 0, -17);
        for(let i = 0; i < 9; i++)poly('#b95639', -110 + i * 12, -68 + i * 6, -55 + i * 12, -133 + i * 6, -46 + i * 12, -129 + i * 6, -101 + i * 12, -64 + i * 6);
        poly('#633b31', -3, -13, 58, -84, 112, -63);
        poly('#f7bd68', -4, -10, 58, -86, 114, -64, 112, -58, 58, -79, 0, -5);
        poly('#c68849', 4, -17, 57, -77, 102, -60, 99, -50);
        poly('#ffcc7f', -4, -10, 58, -86, 114, -64, 112, -58, 58, -79, 0, -5);
        r(48, -57, 12, 12, '#60382f');
        r(51, -54, 6, 6, '#ffdf94');
        r(-38, -136, 14, 32, '#663e39');
        r(-41, -139, 20, 6, '#c07651');
        for (const i of [
            -78,
            -44,
            62
        ]){
            const j = i > 0 ? -42 : Math.round(-9 + i * .48);
            r(i - 3, j - 3, 25, 28, '#59342d');
            r(i, j, 19, 21, '#ffd782');
            r(i + 8, j, 3, 21, '#9d5836');
            r(i, j + 10, 19, 2, '#9d5836');
        }
        poly('#4d322c', 15, -11, 41, -24, 41, 18, 15, 31);
        r(32, -2, 4, 4, '#ffce67');
    } else if (kind === 'player') {
        const coat = id ? '#f398a1' : '#597958', d = Math.round(Math.sin(t / 88) * 3);
        r(-8, -10 + d, 6, 10, '#373543');
        r(2, -10 - d, 6, 10, '#373543');
        r(-10, -23, 20, 15, '#243b39');
        r(-9, -22, 18, 12, coat);
        r(-7, -20, 14, 3, '#fff0af');
        r(-11, -41, 22, 19, '#3e292c');
        r(-8, -36, 17, 13, '#efb585');
        r(-9, -38, 12, 5, '#3e292c');
        r(-4, -31, 2, 3, '#291f26');
        r(4, -31, 2, 3, '#291f26');
        if (id) {
            r(-12, -34, 4, 14, '#392633');
            r(-11, -41, 6, 5, '#f79c95');
        } else {
            r(-11, -44, 22, 6, '#e9a349');
            r(-13, -39, 26, 4, '#f6bb53');
        }
    } else if (kind === 'flower') {
        y += Math.round(Math.sin(t / 450) * 2);
        r(-2, -20, 4, 22, '#366745');
        r(-8, -11, 8, 4, '#468447');
        const f = [
            '#fff3c5',
            '#ec7b8c',
            '#b79aff'
        ][id % 3];
        r(-4, -31, 8, 20, f);
        r(-10, -25, 20, 8, f);
        r(-4, -25, 8, 8, '#f5ad39');
    } else if (kind === 'lamp') {
        r(-2, -25, 4, 25, '#693829');
        r(-7, -36, 14, 15, '#714434');
        r(-5, -34, 10, 10, '#ffdf79');
    } else {
        r(-12, -15, 24, 10, '#7b483a');
        r(-12, -6, 4, 7, '#60352f');
        r(8, -6, 4, 7, '#60352f');
        r(-14, -9, 28, 4, '#efb377');
    }
}
export { pt, project, inverse, path, free, restore, terrain, paint };
function start() {
    const by = (id)=>document.getElementById(id), view = by('view'), msg = by('message'), act = by('act'), menu = document.querySelector('nav');
    const embedded = window.parent !== window;
    const send = (type, value)=>{
        if (embedded) parent.postMessage({
            valley: type,
            value
        }, location.origin);
    };
    const keys = new Set(), reduced = matchMedia('(prefers-reduced-motion:reduce)').matches;
    const make = ()=>document.createElement('canvas'), sheet = terrain(make), cv = make(), c = cv.getContext('2d');
    view.append(cv);
    const trees = pine.map((p, i)=>({
            ...project(p),
            kind: 'pine',
            id: i
        })), house = {
        ...project(pt(6.5, 5)),
        kind: 'cabin',
        id: 0
    };
    const things = [
        ...trees,
        house,
        ...[
            pt(9, 9),
            pt(12, 11),
            pt(7, 6),
            pt(15, 9)
        ].map((p)=>({
                ...project(p),
                kind: 'lamp',
                id: 0
            })),
        {
            ...project(pt(16, 9)),
            kind: 'seat',
            id: 0
        }
    ];
    let save = restore(null), player = pt(save.x, save.y), cam = project(player), route = [], slot = 0, other, role = 0, ready = false;
    let game, scale = 1, drag, t0 = 0, lastNet = 0, lastStored = 0, lastText = '', manualUntil = 0, showPerf = false, count = 0, startFPS = 0, fps = 0, dirty = true, lastFrame = 0;
    function say(text) {
        msg.textContent = text;
        manualUntil = performance.now() + 2400;
    }
    function persist() {
        if (!ready) return;
        save.x = Math.round(player.x);
        save.y = Math.round(player.y);
        if (embedded) send('save', save);
        else try {
            localStorage.setItem('valley-1', JSON.stringify(save));
        } catch  {
            say('Sesión sin guardado local');
        }
    }
    function size() {
        scale = clamp(Math.max(innerWidth / 650, innerHeight / 630), .85, 2.25) * save.zoom;
        const w = Math.round(innerWidth / scale), h = Math.round(innerHeight / scale);
        if (game?.scale?.resize) game.scale.resize(w, h);
        else {
            cv.width = w;
            cv.height = h;
        }
        dirty = true;
    }
    function init(v) {
        if (ready) return;
        save = restore(v?.save);
        player = pt(save.x, save.y);
        cam = project(player);
        role = v?.role === 1 ? 1 : 0;
        ready = true;
        size();
        say('Toca el suelo o usa las flechas para caminar');
    }
    addEventListener('message', (e)=>{
        if (!embedded || e.origin !== location.origin || e.source !== parent) return;
        const { valley, value } = e.data || {};
        if (valley === 'init') init(value);
        if (valley === 'partner') {
            if (!value) other = null;
            else if (Number.isFinite(value.x) && Number.isFinite(value.y) && free(Math.round(value.x), Math.round(value.y))) other = {
                ...pt(value.x, value.y),
                at: performance.now()
            };
            dirty = true;
        }
    });
    if (embedded) send('ready');
    else {
        let v;
        try {
            v = JSON.parse(localStorage.getItem('valley-1') || 'null');
        } catch  {}
        init({
            save: v
        });
    }
    function move(target) {
        const from = pt(Math.round(player.x), Math.round(player.y));
        route = path(from, target);
        if (dist(from, player) > .02) route.unshift(from);
        dirty = true;
    }
    const left = ()=>flowers.findIndex((_, i)=>!(save.flowers & 1 << i));
    const near = ()=>flowers.findIndex((f, i)=>!(save.flowers & 1 << i) && dist(f, player) < 1.15);
    function action() {
        if (!ready) return;
        const i = near();
        if (i >= 0) {
            save.flowers |= 1 << i;
            say(left() < 0 ? '¡Las tres! Vuelve a la cabaña.' : 'Una flor para el jardín');
            persist();
        } else if (left() >= 0) move(flowers[left()]);
        else if (dist(player, porch) > 1.4) move(porch);
        else if (save.decor.every((x)=>x === 0)) {
            save.decor = [
                1,
                1,
                1
            ];
            persist();
            say('¡El jardín de los dos ya floreció!');
        } else {
            menu.hidden = false;
            by('info').setAttribute('aria-expanded', 'true');
            by('garden')?.remove();
            const g = document.createElement('section');
            g.id = 'garden';
            const label = document.createElement('p');
            g.append(label);
            const update = ()=>label.textContent = 'Espacio ' + (slot + 1) + ' de 3 · ' + [
                    'Vacío',
                    'Flor',
                    'Farol',
                    'Banca'
                ][save.decor[slot]];
            for (const [i, t] of [
                'Otro espacio',
                'Flor',
                'Farol',
                'Banca',
                'Quitar'
            ].entries()){
                const b = document.createElement('button');
                b.textContent = t;
                b.onclick = ()=>{
                    if (!i) slot = (slot + 1) % 3;
                    else {
                        save.decor[slot] = i % 4;
                        persist();
                        dirty = true;
                    }
                    update();
                };
                g.append(b);
            }
            menu.prepend(g);
            update();
            menu.scrollTop = 0;
        }
        dirty = true;
    }
    function settings(on) {
        menu.hidden = !on;
        by('info').setAttribute('aria-expanded', String(on));
        keys.clear();
        drag = null;
        if (!on) by('garden')?.remove();
        dirty = true;
    }
    by('info').onclick = ()=>settings(menu.hidden);
    by('back').onclick = ()=>settings(false);
    by('locate').onclick = ()=>{
        settings(false);
        move(porch);
    };
    by('perf').onclick = ()=>{
        showPerf = !showPerf;
        by('perf').textContent = showPerf ? 'Ocultar rendimiento' : 'Ver rendimiento';
        settings(false);
    };
    by('home').onclick = ()=>{
        persist();
        if (embedded) send('exit');
        else location.href = '../';
    };
    act.onclick = ()=>{
        settings(false);
        action();
    };
    for (const id of [
        'minus',
        'plus'
    ])by(id).onclick = ()=>{
        save.zoom = clamp(save.zoom + (id === 'plus' ? .15 : -.15), .7, 1.7);
        size();
        persist();
    };
    addEventListener('resize', size);
    addEventListener('blur', ()=>{
        keys.clear();
        drag = null;
        persist();
    });
    addEventListener('pagehide', persist);
    addEventListener('keydown', (e)=>{
        const k = e.key.toLowerCase();
        if (k === 'escape') {
            if (menu.hidden) by('home').click();
            else settings(false);
            return;
        }
        if (!menu.hidden) return;
        if ([
            'arrowup',
            'arrowdown',
            'arrowleft',
            'arrowright',
            'w',
            'a',
            's',
            'd',
            'shift'
        ].includes(k)) {
            keys.add(k);
            e.preventDefault();
        }
        if (k === 'e' && !e.repeat) action();
    });
    addEventListener('keyup', (e)=>keys.delete(e.key.toLowerCase()));
    cv.onpointerdown = (e)=>{
        if (!menu.hidden) {
            settings(false);
            return;
        }
        cv.setPointerCapture(e.pointerId);
        drag = {
            x: e.clientX,
            y: e.clientY,
            u: 0,
            v: 0
        };
    };
    cv.onpointermove = (e)=>{
        if (drag) {
            drag.u = e.clientX - drag.x;
            drag.v = e.clientY - drag.y;
        }
    };
    cv.onpointerup = (e)=>{
        if (drag && Math.hypot(drag.u, drag.v) < 10) {
            const p = inverse(pt(cam.x + (e.clientX - innerWidth / 2) * cv.width / innerWidth, cam.y + (e.clientY - innerHeight * .59) * cv.height / innerHeight));
            const i = flowers.findIndex((f)=>dist(f, p) < 1.25);
            if (i >= 0 && i === near()) action();
            else if (p.x >= 5 && p.x <= 8 && p.y >= 4 && p.y <= 6) move(porch);
            else move(i >= 0 ? flowers[i] : p);
        }
        drag = null;
    };
    cv.onpointercancel = ()=>{
        drag = null;
    };
    function frame(t) {
        if (!ready || document.hidden) return;
        const dt = clamp((t - t0) / 1000, 0, .05);
        t0 = t;
        const down = (x, y)=>Number(keys.has(x) || keys.has(y));
        let dx = down('d', 'arrowright') - down('a', 'arrowleft'), dy = down('s', 'arrowdown') - down('w', 'arrowup');
        if (drag && Math.hypot(drag.u, drag.v) > 10) {
            dx = drag.u;
            dy = drag.v;
        }
        const speed = (keys.has('shift') ? 6 : 3.5) * dt;
        let walking = false;
        if ((dx || dy) && menu.hidden) {
            route = [];
            const a = dx + dy * 2, b = dy * 2 - dx, k = speed / Math.hypot(a, b);
            const x = player.x + a * k, y = player.y + b * k;
            if (free(Math.round(x), Math.round(player.y))) player.x = x;
            if (free(Math.round(player.x), Math.round(y))) player.y = y;
            walking = true;
        } else if (route.length && menu.hidden) {
            const q = route[0], d = dist(q, player);
            if (d <= speed) {
                player = route.shift();
                if (!route.length) persist();
            } else {
                player.x += (q.x - player.x) * speed / d;
                player.y += (q.y - player.y) * speed / d;
            }
            walking = true;
        }
        if (other && t - other.at > 5500) other = null;
        if (t - lastNet > (walking ? 130 : 2000)) {
            send('position', player);
            lastNet = t;
            if (walking && t - lastStored > 1600) {
                persist();
                lastStored = t;
            }
        }
        const target = project(player), ease = reduced ? 1 : 1 - Math.exp(-dt * 10);
        cam.x += (target.x - cam.x) * ease;
        cam.y += (target.y - cam.y) * ease;
        if (!dirty && !walking && dist(cam, target) < .25 && !showPerf && t - lastFrame < 100) return;
        lastFrame = t;
        dirty = false;
        const ox = Math.round(cv.width / 2 - cam.x), oy = Math.round(cv.height * .59 - cam.y);
        c.imageSmoothingEnabled = false;
        c.fillStyle = '#347d80';
        c.fillRect(0, 0, cv.width, cv.height);
        c.drawImage(sheet, ox, oy);
        if (!reduced) {
            c.fillStyle = '#bcebd985';
            for(let i = 0; i < 32; i++){
                const p = project(pt(9.65 + i % 5 * .42, (i * .69 + t * .0003) % 21));
                c.fillRect(ox + Math.round(p.x), oy + Math.round(p.y), 6 + i % 6, 1);
            }
        }
        for (const q of route){
            const a = project(q);
            c.fillStyle = '#fff0b9bb';
            c.fillRect(a.x + ox - 2, a.y + oy - 2, 5, 5);
        }
        if (!menu.hidden && document.getElementById('garden')?.id === 'garden') {
            const a = project(plots[slot]);
            c.strokeStyle = '#fff7bb';
            c.lineWidth = 2;
            c.beginPath();
            c.ellipse(a.x + ox, a.y + oy, 18, 9, 0, 0, 7);
            c.stroke();
        }
        const objects = [
            ...things,
            {
                ...target,
                kind: 'player',
                id: role
            }
        ];
        flowers.forEach((f, i)=>{
            if (!(save.flowers & 1 << i)) objects.push({
                ...project(f),
                kind: 'flower',
                id: i
            });
        });
        plots.forEach((p, i)=>{
            const n = save.decor[i];
            if (n) objects.push({
                ...project(p),
                kind: [
                    '',
                    'flower',
                    'lamp',
                    'seat'
                ][n],
                id: i
            });
        });
        if (other) {
            const visitor = project(other);
            if (dist(other, player) < .7) visitor.x += role ? -25 : 25;
            objects.push({
                ...visitor,
                kind: 'player',
                id: 1 - role
            });
        }
        objects.sort((a, b)=>a.y - b.y);
        for (const o of objects){
            const x = Math.round(o.x + ox), y = Math.round(o.y + oy);
            if (x < -125 || x > cv.width + 125 || y < -50 || y > cv.height + 150) continue;
            if (o.kind === 'pine' && Math.abs(o.x - target.x) < 31 && o.y > target.y && o.y - target.y < 110) c.globalAlpha = .42;
            paint(c, o.kind, x, y, reduced || o.kind === 'player' && !walking ? 0 : t, o.id);
            c.globalAlpha = 1;
        }
        const got = flowers.filter((_, i)=>save.flowers & 1 << i).length;
        const text = near() >= 0 ? 'Recoger flor' : left() >= 0 ? 'Buscar flores' : dist(player, porch) > 1.4 ? 'Volver al jardín' : save.decor.some(Boolean) ? 'Decorar' : 'Plantar flores';
        if (text !== lastText) {
            act.textContent = text;
            lastText = text;
        }
        if (t > manualUntil) {
            const label = got < 3 ? 'Flores del valle · ' + got + ' / 3' : save.decor.some(Boolean) ? 'Jardín en flor' : 'Planta las flores junto a la cabaña';
            if (msg.textContent !== label) msg.textContent = label;
        }
        count++;
        if (t - startFPS > 1000) {
            fps = Math.round(count * 1000 / (t - startFPS));
            count = 0;
            startFPS = t;
        }
        const status = showPerf ? fps + ' FPS · ' + (game ? 'Phaser' : 'Canvas') : other ? 'Ambos en el valle' : 'Nuestro Mundo · 1.0';
        if (by('status').textContent !== status) by('status').textContent = status;
    }
    size();
    let loop = 0;
    const fallback = (t)=>{
        frame(t);
        loop = requestAnimationFrame(fallback);
    };
    loop = requestAnimationFrame(fallback);
    const tag = document.createElement('script');
    tag.crossOrigin = 'anonymous';
    tag.referrerPolicy = 'no-referrer';
    tag.integrity = 'sha384-AvQiDMZAVLda3VtAoU5MCfBz8pzXhteb2CiUJeKBmPlWzpXj1uJ96Km11+YuFNu/';
    tag.src = 'https://cdn.jsdelivr.net/npm/phaser@3.90.0/dist/phaser.min.js';
    tag.onload = ()=>{
        const Phaser = window.Phaser;
        if (!Phaser) return;
        game = new Phaser.Game({
            type: Phaser.CANVAS,
            parent: 'view',
            canvas: cv,
            width: cv.width,
            height: cv.height,
            banner: false,
            audio: {
                noAudio: true
            },
            fps: {
                target: 60,
                forceSetTimeOut: true
            },
            input: {
                keyboard: false,
                mouse: false,
                touch: false
            },
            render: {
                pixelArt: true,
                clearBeforeRender: false
            },
            scene: {
                create () {
                    game = this.game;
                    cancelAnimationFrame(loop);
                    game.events.on('postrender', ()=>frame(performance.now()));
                    size();
                }
            }
        });
    };
    document.head.append(tag);
}
if (typeof document !== 'undefined') start();
