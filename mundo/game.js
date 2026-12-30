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
function path(start, goal, allowed = free) {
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
            if (allowed(x, y)) queue.push({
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
const chileDate = ()=>new Intl.DateTimeFormat('sv-SE', {
        timeZone: 'America/Santiago'
    }).format(new Date());
const month40 = +chileDate().slice(5, 7), season40 = Math.floor(month40 % 12 / 3);
const age40 = Math.max(0, (+chileDate().slice(0, 4) - 2026) * 12 + month40 - 7 - Number(+chileDate().slice(-2) < 28));
const event40 = {
    '01-01': 'Año nuevo',
    '02-14': 'San Valentín',
    '10-31': 'Halloween',
    '12-25': 'Navidad'
}[chileDate().slice(5)] || '';
const tree40 = pt(8, 12);
function oak(c, x, y, t) {
    const palette = [
        [
            '#2c6453',
            '#589550',
            '#a0ba58'
        ],
        [
            '#a54139',
            '#e16f36',
            '#feb956'
        ],
        [
            '#3b676c',
            '#80b7b2',
            '#e3efe0'
        ],
        [
            '#60784d',
            '#da8894',
            '#ffcab9'
        ]
    ][season40];
    const rect = (a, b, w, h, f)=>{
        c.fillStyle = f;
        c.fillRect(Math.round(a), Math.round(b), w, h);
    };
    c.save();
    c.translate(x, y);
    c.fillStyle = '#1f372c4a';
    c.beginPath();
    c.ellipse(1, 1, 36, 11, 0, 0, 7);
    c.fill();
    rect(-7, -50, 14, 51, '#53332d');
    rect(-6, -44, 6, 44, '#ad693d');
    rect(-13, -5, 26, 6, '#72452f');
    const n = Math.min(24, age40 + 3);
    for(let j = 0; j < n; j++){
        const a = j * 2.4, p = Math.sqrt(j) * 11, dx = Math.cos(a) * p, dy = -60 + Math.sin(a) * p * .66;
        for(let k = 0; k < 7; k++)rect(dx * k / 6 - 3, -28 + (dy + 28) * k / 6, 7, 8, '#6b4332');
    }
    for(let j = 0; j < n; j++){
        const a = j * 2.4, p = Math.sqrt(j) * 11, dx = Math.cos(a) * p + Math.sin(t / 1100 + j), dy = -60 + Math.sin(a) * p * .66;
        rect(dx - 22, dy - 10, 44, 23, palette[0]);
        rect(dx - 15, dy - 18, 30, 30, palette[1]);
        rect(dx - 19, dy - 12, 28, 16, palette[1]);
        rect(dx - 12, dy - 20, 21, 9, palette[2]);
        if (j >= 3) {
            rect(dx + 2, dy - 4, 5, 5, '#fff0c6');
            rect(dx + 4, dy - 6, 2, 9, '#ffd275');
        }
    }
    rect(-5, -26, 4, 6, '#ff8b81');
    rect(1, -26, 4, 6, '#ff8b81');
    rect(-3, -23, 6, 6, '#ff8b81');
    c.restore();
}
function fauna(c, x, y, t) {
    c.save();
    c.translate(x, y);
    c.fillStyle = '#1d392d44';
    c.fillRect(-12, -2, 22, 4);
    c.fillStyle = '#f9e7c2';
    const h = Math.round(Math.max(0, Math.sin(t / 240)) * 5);
    c.translate(0, -h);
    c.fillRect(-9, -10, 14, 10);
    c.fillRect(1, -16, 10, 11);
    c.fillRect(2, -25, 3, 10);
    c.fillRect(7, -24, 3, 9);
    c.fillRect(-13, -9, 5, 5);
    c.fillStyle = '#58332e';
    c.fillRect(8, -13, 2, 3);
    c.restore();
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
            [
                '#95b966',
                '#92b863',
                '#9dbf6b'
            ],
            [
                '#c6a664',
                '#c59d59',
                '#c0a563'
            ],
            [
                '#bcd9ce',
                '#b4d5cd',
                '#ccdfd4'
            ],
            [
                '#84ba72',
                '#a5d278',
                '#91bf69'
            ]
        ][season40];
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
const labels = [
    'Radio',
    'Cama',
    'Cocina',
    'Sillón',
    'Maceta',
    'Mesa',
    'Lámpara',
    'Librero'
];
const palettes = [
    '#80b679',
    '#dc786e',
    '#5f96ba',
    '#ca9856',
    '#a084ba'
];
const spawn = pt(6, 6);
function layout() {
    return {
        rev: 0,
        author: 0,
        wall: 0,
        floor: 0,
        items: [
            [
                1,
                3
            ],
            [
                2,
                1
            ],
            [
                5,
                1
            ],
            [
                4,
                5
            ],
            [
                1,
                5
            ],
            [
                4,
                3
            ],
            [
                6,
                3
            ],
            [
                1,
                1
            ]
        ].map(([x, y])=>({
                x,
                y,
                dir: 0
            }))
    };
}
function valid(r) {
    if (!r || !Number.isSafeInteger(r.rev) || r.rev < 0 || ![
        0,
        1
    ].includes(r.author) || ![
        0,
        1,
        2
    ].includes(r.wall) || ![
        0,
        1,
        2
    ].includes(r.floor) || !Array.isArray(r.items) || r.items.length !== labels.length) return false;
    if (r.rev > 1e12 || r.clocks !== undefined && (!Array.isArray(r.clocks) || ![
        11,
        12
    ].includes(r.clocks.length) || !r.clocks.every((n)=>Number.isSafeInteger(n) && n >= 0 && n <= r.rev * 2 + 1))) return false;
    if (r.windows !== undefined && ![
        0,
        1,
        2
    ].includes(r.windows)) return false;
    if (r.pet != null && (![
        1,
        2
    ].includes(r.pet.kind) || typeof r.pet.name !== 'string' || r.pet.name.length > 16)) return false;
    const blocked = new Set();
    for (const f of r.items){
        if (!f || !Number.isInteger(f.x) || !Number.isInteger(f.y) || ![
            0,
            1,
            2,
            3
        ].includes(f.dir)) return false;
        if (!f.x && !f.y) continue;
        const k = f.x * 10 + f.y;
        if (k === 66 || blocked.has(k) || f.x < 1 || f.x > 6 || f.y < 1 || f.y > 6) return false;
        blocked.add(k);
    }
    const cells = new Set([
        66
    ]);
    for (const i of cells)for (const d of [
        10,
        1,
        -1,
        -10
    ]){
        const j = i + d;
        if (j >= 11 && j <= 66 && j % 10 >= 1 && j % 10 <= 6 && !blocked.has(j)) cells.add(j);
    }
    return cells.size + blocked.size === 36;
}
const newer = (a, b)=>valid(a) && (a.rev > b.rev || a.rev === b.rev && a.author > b.author);
function clocks(r) {
    const c = r.clocks ?? Array(11).fill(r.rev * 2 + r.author);
    return c.length === 11 ? [
        ...c,
        0
    ] : c;
}
function parts(r) {
    return [
        r.wall,
        r.floor,
        ...r.items,
        r.pet || null,
        r.windows || 0
    ];
}
function combine(a, b) {
    if (!valid(b)) return a;
    const ac = clocks(a), bc = clocks(b), av = parts(a), bv = parts(b);
    const values = av.map((v, i)=>bc[i] > ac[i] || bc[i] === ac[i] && JSON.stringify(bv[i]) > JSON.stringify(v) ? bv[i] : v);
    const ticks = ac.map((n, i)=>Math.max(n, bc[i]));
    const out = {
        rev: Math.max(a.rev, b.rev),
        author: Math.max(a.rev * 2 + a.author, b.rev * 2 + b.author) % 2,
        wall: values[0],
        floor: values[1],
        items: values.slice(2, 10),
        pet: values[10],
        windows: values[11],
        clocks: ticks
    };
    if (!valid(out)) {
        out.rev++;
        out.author = 0;
        const order = out.items.map((_, i)=>i).sort((i, j)=>ticks[i + 2] - ticks[j + 2] || i - j);
        for (const i of order){
            const f = out.items[i];
            if (!f.x) continue;
            if (out.items.some((p, j)=>j !== i && p.x === f.x && p.y === f.y) || !out.items.some((p, k)=>p.x && out.items.some((q, j)=>k !== j && q.x === p.x && q.y === p.y))) {
                out.items[i] = {
                    x: 0,
                    y: 0,
                    dir: f.dir
                };
                ticks[i + 2] = out.rev * 2;
            }
            if (valid(out)) break;
        }
        if (!valid(out)) return newer(a, b) ? a : b;
    }
    return JSON.stringify(parts(out)) === JSON.stringify(av) && ticks.every((v, i)=>v === ac[i]) ? a : out;
}
function cabinArt(c, r, ox, oy, editing, suite = 0, t = 0) {
    const walls = [
        [
            '#406857',
            '#345447'
        ],
        [
            '#935c54',
            '#73463d'
        ],
        [
            '#426078',
            '#34435c'
        ]
    ][r.wall];
    const floor = [
        [
            '#cf9260',
            '#db9f6a'
        ],
        [
            '#ae7556',
            '#bb805d'
        ],
        [
            '#dcb680',
            '#ebc996'
        ]
    ][r.floor];
    function face(color, ...a) {
        c.fillStyle = color;
        c.beginPath();
        for (const [x, y, z] of a){
            const p = project(pt(x, y));
            c.lineTo(ox + p.x, oy + p.y - z);
        }
        c.fill();
    }
    function tile(x, y, w, h, z, f) {
        face(f, [
            x,
            y,
            z
        ], [
            x + w,
            y,
            z
        ], [
            x + w,
            y + h,
            z
        ], [
            x,
            y + h,
            z
        ]);
    }
    tile(.5, .5, 6, 6, -12, '#512f2c');
    tile(.5, .5, 6, 6, -6, '#895635');
    for(let b = 0; b < 2; b++){
        const wall = (x, y, w, h, f)=>{
            const v = (a, z)=>b ? [
                    .5,
                    a,
                    z
                ] : [
                    a,
                    .5,
                    z
                ];
            face(f, v(x, y), v(x + w, y), v(x + w, y + h), v(x, y + h));
        };
        if (suite === 2) {
            wall(.5, 0, 6, 7, '#673c31');
            for(let j = 0; j <= 11; j++)wall(.5 + j * .53, 0, .12, 31, '#ae7546');
            wall(.5, 27, 6, 5, '#ffce82');
            continue;
        }
        wall(.5, 0, 6, 84, walls[b]);
        for(let i = 0; i < 12; i++)wall(.5 + i * .5, 0, .03, 84, '#162f2f35');
        wall(.5, 0, 6, 7, '#643e2d');
        wall(.5, 80, 6, 6, '#dda069');
        for (const x of [
            .5,
            6.34
        ])wall(x, 0, .16, 83, '#834a34');
        if (r.windows === 2) {
            wall(2, 22, 2, 39, '#553436');
            wall(2.1, 26, 1.8, 31, '#a56242');
            for(let j = 0; j < 7; j++)wall(2.14 + j * .24, 29, .2, 12 + j % 3 * 4, palettes[j % 5]);
        } else {
            wall(2, 23, 2, 48, '#543934');
            wall(2.1, 27, 1.8, 40, '#a4d8da');
            wall(2.1, 27, 1.8, 16, '#72945f');
            wall(2.95, 27, .1, 40, '#fff0ce');
            wall(2.1, 46, 1.8, 3, '#fff0ce');
            wall(1.87, 20, 2.24, 5, '#dfa361');
            if (r.windows === 1) {
                wall(1.87, 23, .5, 51, '#90404d');
                wall(3.63, 23, .5, 51, '#90404d');
                wall(1.87, 67, 2.26, 7, '#cf7972');
            }
        }
        if (b === 1 && suite === 1) {
            wall(4.4, 0, 1.2, 60, '#382527');
            wall(4.5, 0, 1, 55, '#a1653d');
            wall(5.18, 24, .1, 4, '#ffca6e');
        }
        for(let i = 0; i < 9; i++)wall(.9 + .6 * i, 72 - Math.sin(i * .8) * 4, .1, 4, i % 2 ? '#ffde91' : '#ffbb89');
    }
    for(let x = 1; x <= 6; x++)for(let y = 1; y <= 6; y++)tile(x - .5, y - .5, 1.01, 1.01, 0, floor[(x + y) % 2]);
    if (suite === 2) {
        tile(1.47, 1.47, 2.9, 2.9, 1, '#f9d298');
        tile(1.62, 1.62, 2.6, 2.6, 1, '#348897');
        for(let i = 0; i < 8; i++)tile(1.8 + i % 3 * .8 + .1 * Math.sin(t / 500 + i), 1.84 + i * .28, .45, .045, 2, '#84d8cf');
    } else if (suite === 1) {
        tile(1.5, 1.5, 3, 3, 1, '#304953');
        for(let j = 0; j < 4; j++)tile(1.6 + j * .72, 1.6, .06, 2.8, 1, '#cfda9e');
    } else {
        tile(2.45, 2.55, 2.7, 2.9, 1, '#974c43');
        tile(2.54, 2.64, 2.52, 2.72, 1, '#f7c990');
        tile(2.62, 2.72, 2.36, 2.56, 1, '#a95c48');
        for(let j = 0; j < 5; j++)tile(2.75 + j * .44, 3.9, .21, .21, 1, '#f7c990');
    }
    tile(5.6, 5.6, .8, .8, 1, '#604338');
    if (editing) for(let x = 1; x <= 6; x++)for(let y = 1; y <= 6; y++)tile(x - .45, y - .45, .9, .9, 2, '#fff5b940');
}
function furniture(c, x, y, i, d) {
    c.save();
    c.translate(x, y);
    if (d % 2) c.scale(-1, 1);
    const r = (x, y, w, h, f)=>{
        c.fillStyle = f;
        c.fillRect(x, y, w, h);
    };
    const wood = '#774733', ink = '#412c31', cream = '#ffecbc';
    c.fillStyle = '#34232445';
    c.beginPath();
    c.ellipse(0, 0, 22, 9, 0, 0, 7);
    c.fill();
    if (d > 1) c.scale(.87, 1);
    if (i === 4) {
        r(-10, -15, 20, 16, '#b05f43');
        r(-13, -19, 26, 6, '#eb9059');
        for(let k = 0; k < 6; k++)r(-14 + 5 * k, -26 - k % 3 * 6, 8, 10 + k % 3 * 6, k % 2 ? '#408354' : '#70ab5b');
    } else if (i === 6) {
        r(-9, -4, 18, 5, wood);
        r(-2, -41, 4, 39, ink);
        r(-12, -50, 24, 14, cream);
        r(-15, -38, 30, 5, '#fcbe60');
        const g = c.createRadialGradient(0, -37, 3, 0, -37, 47);
        g.addColorStop(0, '#fff1b577');
        g.addColorStop(1, '#ffac3700');
        rGlow(g);
    } else if (i === 1 || i === 3) {
        const f = i === 1 ? '#377870' : '#8e4c49';
        r(-20, -27, 40, 28, wood);
        r(-22, -31, 44, 8, f);
        r(-20, -24, 40, 12, cream);
        r(-22, -18, 44, 16, i === 1 ? '#6ca48d' : '#c27565');
        r(-22, -6, 44, 5, f);
        r(-19, -22, 13, 6, '#fff8df');
        if (i === 3) for (const a of [
            -23,
            16
        ])r(a, -20, 8, 17, f);
    } else {
        const h = i === 7 ? 55 : 21;
        r(-17, -h, 34, h, wood);
        r(-19, -h - 3, 38, 5, '#f0bd79');
        r(-13, -h + 4, 26, h - 7, ink);
        if (i === 7) for(let k = 0; k < 3; k++){
            r(-14, -8 - k * 15, 28, 3, wood);
            for(let j = 0; j < 5; j++)r(-12 + j * 5, -18 - k * 15, 4, 10, palettes[(j + k) % 5]);
        }
        if (i === 0) {
            r(-15, -42, 30, 19, ink);
            r(-13, -40, 26, 15, '#d69042');
            r(-10, -38, 11, 11, ink);
            r(4, -37, 7, 4, '#bef7bb');
            r(6, -31, 4, 4, cream);
        }
        if (i === 2) {
            r(-15, -18, 30, 16, '#d9cdb2');
            r(-11, -13, 22, 9, ink);
            r(-18, -30, 36, 7, ink);
            r(-10, -40, 21, 12, '#73908a');
            r(-12, -42, 25, 4, cream);
        }
        if (i === 5) {
            r(-6, -32, 10, 9, cream);
            r(4, -30, 4, 5, wood);
        }
    }
    r(d < 2 ? -13 : 9, -5, 4, 4, cream);
    function rGlow(g) {
        c.fillStyle = g;
        c.fillRect(-50, -87, 100, 100);
    }
    c.restore();
}
function avatar(c, x, y, v, t) {
    const coat = palettes[v.coat] || palettes[0], hair = [
        '#382628',
        '#824932',
        '#eab461'
    ][v.hair] || '#382628';
    if (v.pose === 4 && t !== 200) {
        c.translate(0, -Math.round(Math.abs(Math.sin(t / 145)) * 6));
        c.rotate(Math.sin(t / 135) * .17);
    }
    const step = v.walking || v.pose === 4 ? Math.sin(t / 95) : 0, sleep = v.pose === 1, sit = v.pose === 2;
    c.save();
    c.translate(x, y);
    c.fillStyle = '#21142955';
    c.beginPath();
    c.ellipse(0, 0, 14, 5, 0, 0, 7);
    c.fill();
    if (v.face < 0) c.scale(-1, 1);
    c.translate(0, sit ? 6 : -Math.round(Math.abs(step) * 2));
    if (sleep) {
        c.translate(-20, -11);
        c.rotate(Math.PI / 2);
    }
    const r = (x, y, w, h, f)=>{
        c.fillStyle = f;
        c.fillRect(Math.round(x), Math.round(y), w, h);
    };
    const skin = '#e9ac7f', ink = '#2e2530';
    for (const a of [
        -1,
        1
    ]){
        const b = a * step * 4;
        r(a * 5 - 3, -12 + b, 7, 10, '#334055');
        r(a * 5 - 3, -5 + b, 9, 5, ink);
        r(a * 5 - 3, -2 + b, 9, 2, '#ffddab');
        r(a * 11 - 3, -24 - b, 6, 13, coat);
        r(a * 11 - 3, -14 - b, 6, 5, skin);
    }
    r(-10, -26, 20, 16, ink);
    r(-9, -25, 18, 13, coat);
    r(-8, -26, 16, 4, '#ffe1a1');
    r(1, -23, 3, 8, '#efad66');
    r(-12, -45, 24, 17, hair);
    r(-10, -48, 19, 5, hair);
    if (v.long) r(-13, -39, 7, 20, hair);
    if (!v.back) {
        r(-8, -40, 19, 13, skin);
        r(-11, -36, 4, 5, skin);
        r(-9, -42, 13, 5, hair);
        for (const a of [
            -3,
            6
        ])r(a, -35, 3, sleep || t % 4100 < 110 ? 1 : 4, ink);
        r(1, -29, 4, 1, '#9b5149');
        r(-7, -31, 4, 2, '#dd8069');
    } else r(-10, -34, 20, 6, hair);
    if (v.glasses && !v.back) {
        for (const a of [
            -6,
            3
        ]){
            r(a, -36, 8, 6, ink);
            r(a + 1, -35, 6, 4, '#b9e1db');
        }
        r(2, -34, 2, 1, ink);
    }
    if (v.scarf) {
        r(-10, -26, 20, 5, '#88ea97');
        r(2, -22, 5, 9, '#48ad75');
    }
    if (v.hat) {
        r(-11, -50, 22, 6, coat);
        r(-13, -45, 29, 4, '#ffe0a3');
    }
    if (v.car) {
        r(-27, -18, 56, 16, '#143a40');
        r(-26, -18, 53, 11, '#55aba3');
        r(-24, -16, 49, 3, '#94d5b9');
        for (const a of [
            -19,
            10
        ]){
            r(a, -9, 10, 10, ink);
            r(a + 3, -7, 5, 5, '#b9bea8');
        }
        r(22, -16, 6, 5, '#ffec9c');
        r(-26, -15, 4, 4, '#cc5554');
    }
    if (v.pose >= 5) {
        r(7, -24, 17, 5, coat);
        r(21, -24, 5, 5, skin);
        if (v.pose === 5) r(10, -16, 15, 4, coat);
    }
    if (v.pose === 3 || v.pose === 6) {
        r(-5, -62, 12, 5, '#ff7881');
        r(-2, -57, 6, 4, '#ff7881');
    }
    c.restore();
}
export { layout, valid, newer, combine };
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
        {
            ...project(tree40),
            kind: 'oak',
            id: 0
        },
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
    let inside = false, room = layout(), selected = -1, editing = false, goal = -1, face = 1, back = false, walking = false, pose = 0, until = 0, coat = 0, hair = 0, hat = true, long = false;
    const names40 = [
        'La cabaña',
        'Estudio',
        'Terraza'
    ];
    let suite = 0, rooms = [
        room,
        null,
        null
    ], plans = [
        null,
        null,
        null
    ], outfits = [
        null,
        null,
        null
    ], choice = 0, design = 0, glasses = false, car = false;
    let passenger = '', requestRide = 0, invitedSuite = 0, seenRide = 0, musicPower = 0;
    const riding = ()=>!!passenger && other?.session === passenger && other.car && !other.inside && !inside;
    by('ride').onclick = ()=>{
        if (!other?.car || other.inside || inside) return;
        passenger = other.session;
        car = false;
        route = [];
        trip = -1;
        goal = -1;
        settings(false);
        stamp();
        say('De paseo · muévete para bajar');
    };
    by('offer').onclick = ()=>{
        if (!car) return;
        requestRide = Date.now();
        talk('¿Vamos de paseo?');
    };
    let ambience, wind, pan, ambT = 0;
    by('nature').onclick = async ()=>{
        try {
            if (ambience) {
                const old = ambience;
                ambience = undefined;
                wind = undefined;
                pan = undefined;
                await old.close();
                by('nature').textContent = 'Sonido del río';
                return;
            }
            const ctx = new AudioContext();
            ambience = ctx;
            const src = ctx.createBufferSource(), sound = ctx.createBuffer(1, ctx.sampleRate * 3, ctx.sampleRate), data = sound.getChannelData(0);
            let v = 0;
            for(let i = 0; i < data.length; i++){
                v = v * .955 + .045 * (Math.random() * 2 - 1);
                data[i] = v;
            }
            src.buffer = sound;
            src.loop = true;
            wind = ctx.createGain();
            wind.gain.value = 0;
            pan = ctx.createStereoPanner();
            src.connect(wind);
            wind.connect(pan);
            pan.connect(ctx.destination);
            src.start();
            await ctx.resume();
            by('nature').textContent = 'Silenciar río';
        } catch  {
            say('Sonido ambiental no disponible');
        }
    };
    let transitionAt = 0, previous = null, playing = false, party = false, photoMode = false;
    function parcel() {
        rooms[suite] = room;
        return {
            ...rooms[0],
            annex: rooms.slice(1)
        };
    }
    function publicRoom(v) {
        if (!valid(v)) return null;
        const { rev, author, wall, floor, items, clocks, pet, windows } = v;
        return {
            rev,
            author,
            wall,
            floor,
            items,
            clocks,
            pet,
            windows
        };
    }
    function mergeHouses(v) {
        if (!valid(v)) return;
        rooms[suite] = room;
        const inbound = [
            v,
            v.annex?.[0],
            v.annex?.[1]
        ];
        let changed = false;
        for(let i = 0; i < 3; i++){
            const b = publicRoom(inbound[i]);
            if (!b) continue;
            const a = rooms[i], next = a ? combine(a, b) : b;
            if (next !== a) {
                rooms[i] = next;
                changed = true;
            }
        }
        if (changed) {
            room = rooms[suite];
            for (const r of rooms)if (r) r.pet = rooms[0].pet;
        }
        return changed;
    }
    function switchRoom(i) {
        if (!inside || editing || !rooms[i]) return;
        rooms[suite] = room;
        suite = i;
        room = rooms[i];
        selected = -1;
        previous = null;
        enter(true);
        say(names40[i]);
    }
    function build(i) {
        if (!inside || editing) return;
        if (rooms[i]) return switchRoom(i);
        const cost = i === 1 ? 6 : 10;
        if (journal.coins < cost) {
            settings(false);
            say('Faltan ' + (cost - journal.coins) + ' monedas');
            return;
        }
        const r = layout();
        r.wall = i;
        r.floor = i;
        r.pet = room.pet;
        for (const k of i === 1 ? [
            1,
            2
        ] : [
            1,
            2,
            7
        ])Object.assign(r.items[k], pt(0, 0));
        r.author = role;
        r.rev = 1;
        rooms[i] = r;
        journal.coins -= cost;
        switchRoom(i);
        send('layout', parcel());
    }
    function updateHouse() {
        by('property').hidden = !inside || editing;
        names40.forEach((title, i)=>{
            const b = by('suite' + i);
            b.textContent = rooms[i] ? title : 'Construir ' + title.toLowerCase() + ' · ' + (i === 1 ? 6 : 10);
            b.disabled = i === suite;
        });
        by('slot').textContent = 'Plano ' + (design + 1);
        by('restorePlan').disabled = !plans[design];
        by('wear').disabled = !outfits[choice];
        by('hanger').textContent = 'Conjunto ' + (choice + 1);
        by('glasses').textContent = glasses ? 'Quitar lentes' : 'Usar lentes';
        by('cook40').disabled = meal;
        by('cook40').hidden = !inside;
        by('cook40').textContent = 'Receta · ' + [
            'Desayuno',
            'Sopaipillas',
            'Picnic'
        ][recipe];
        by('drive').hidden = inside || editing;
        by('drive').textContent = car ? 'Bajar del auto' : 'Pasear en auto';
        by('party').textContent = party ? 'Apagar luces' : 'Luces de fiesta';
        by('undo').disabled = !previous;
        by('window40').hidden = suite === 2;
    }
    function saveStyle() {
        const { wall, floor, items, windows } = room;
        return structuredClone({
            wall,
            floor,
            items,
            windows
        });
    }
    function applyStyle(plan) {
        if (!plan) return;
        const before = room;
        change((r)=>Object.assign(r, structuredClone(plan)));
        if (room === before) {
            settings(false);
            say('Despeja la zona o vuelve a la entrada');
            return;
        }
        settings(false);
        say('Decoración aplicada');
        refresh();
    }
    function albumShot() {
        const a = document.createElement('a');
        a.download = 'San-Fabian-' + Date.now() + '.png';
        a.href = cv.toDataURL('image/png');
        a.click();
    }
    function frameMode(on) {
        photoMode = on;
        by('top40').hidden = on;
        by('tools').hidden = on || editing;
        by('message').hidden = on || editing;
        by('camera40').hidden = !on;
        by('photoNote').hidden = true;
        if (on) settings(false);
        dirty = true;
    }
    for(let i = 0; i < 3; i++)by('suite' + i).onclick = ()=>build(i);
    by('slot').onclick = ()=>{
        design = (design + 1) % 3;
        updateHouse();
    };
    by('savePlan').onclick = ()=>{
        plans[design] = saveStyle();
        persist();
        updateHouse();
        by('saved40').textContent = 'Plano ' + (design + 1) + ' guardado';
    };
    by('restorePlan').onclick = ()=>applyStyle(plans[design]);
    by('undo').onclick = ()=>{
        if (previous) applyStyle(previous);
    };
    by('hanger').onclick = ()=>{
        choice = (choice + 1) % 3;
        updateHouse();
    };
    by('saveLook').onclick = ()=>{
        outfits[choice] = {
            coat,
            hair,
            hat,
            long,
            glasses
        };
        persist();
        updateHouse();
        by('savedLook').textContent = 'Conjunto ' + (choice + 1) + ' guardado';
    };
    by('wear').onclick = ()=>{
        const v = outfits[choice];
        if (!v) return;
        coat = v.coat;
        hair = v.hair;
        hat = v.hat;
        long = v.long;
        glasses = v.glasses;
        refresh();
        stamp();
        persist();
    };
    by('drive').onclick = ()=>{
        passenger = '';
        car = !car;
        settings(false);
        stamp();
        say(car ? 'Elige una ruta en el mapa' : 'De vuelta a pie');
    };
    by('photo').onclick = ()=>frameMode(true);
    by('local40').hidden = by('postcards').hidden = !embedded;
    by('local40').onclick = ()=>cv.toBlob((blob)=>{
            if (blob) send('shot', blob);
        }, 'image/png');
    by('postcards').onclick = ()=>send('postcards');
    by('snap').onclick = albumShot;
    by('finish40').onclick = ()=>frameMode(false);
    by('portal40').hidden = !embedded;
    for (const id of [
        'games',
        'gallery',
        'cinema',
        'tree',
        'mail',
        'transport',
        'restaurant',
        'atlas',
        'dates',
        'social',
        'plaza',
        'closet',
        'capsules'
    ]){
        by('go' + id).onclick = ()=>{
            persist();
            settings(false);
            send('place', id);
        };
    }
    for (const id of [
        'power',
        'next',
        'radio'
    ])by('fm' + id).onclick = ()=>send(id);
    by('party').onclick = ()=>{
        party = !party;
        send('party', party && !reduced);
        settings(false);
        say(party ? 'Luces encendidas' : 'Luces apagadas');
    };
    by('glasses').onclick = ()=>{
        glasses = !glasses;
        refresh();
        persist();
        stamp();
    };
    function together() {
        return other && !!other.inside === inside && (!inside || (other.suite || 0) === suite);
    }
    function touch(which) {
        if (!together() || dist(other, player) > 1.8) {
            settings(false);
            say('Acérquense para compartir el gesto');
            return;
        }
        pose = which;
        until = performance.now() + 4500;
        talk([
            'Un abrazo ♥',
            'Un beso ♥',
            'De la mano'
        ][which - 5]);
    }
    ;
    [
        'embrace',
        'kiss',
        'hands'
    ].forEach((id, i)=>by(id).onclick = ()=>touch(5 + i));
    let quality = 1, light = 0, cap = 60, nextFrame = 0, prevPad = false, sequence = 0, prior = false;
    let weather = 0, meal = false, covered = false, autoQuality = true, samples = 0, slow = 0, recipe = 0;
    let chileHour = 12;
    const night = ()=>{
        chileHour = Number(new Date().toLocaleString('en-GB', {
            timeZone: 'America/Santiago',
            hour: '2-digit',
            hourCycle: 'h23'
        }));
        return light === 2 || light === 0 && (chileHour < 7 || chileHour >= 20);
    };
    let dark = night(), checkTime = 0;
    const stops = [
        {
            x: 9,
            y: 13,
            title: 'Río',
            verb: 'Pescar',
            icon: '≈'
        },
        {
            x: 3,
            y: 10,
            title: 'Huerto',
            verb: 'Sembrar',
            icon: '✿'
        },
        {
            x: 14,
            y: 8,
            title: 'Fogata',
            verb: 'Encender',
            icon: '♨'
        },
        {
            x: 16,
            y: 13,
            title: 'Mirador',
            verb: 'Mirar',
            icon: '☼'
        },
        {
            x: 5,
            y: 16,
            title: 'Refugio',
            verb: 'Adoptar',
            icon: '♥'
        },
        {
            x: 13,
            y: 5,
            title: 'Puesto',
            verb: 'Comprar',
            icon: '◆'
        }
    ];
    let spoken = '', spokenUntil = 0, invite = -1, acceptUntil = 0, lastInvite = '', invitedAt = 0;
    let energy = 90, food = 90, fun = 80, activeSeconds = 0;
    const rest = (x)=>clamp(Math.round(x), 0, 100);
    function talk(text) {
        spoken = text.trim().slice(0, 42);
        spokenUntil = Date.now() + 6500;
        settings(false);
        stamp();
        dirty = true;
    }
    by('chat').onsubmit = (e)=>{
        e.preventDefault();
        const field = by('phrase');
        if (field.value.trim()) {
            talk(field.value);
            field.value = '';
        }
    };
    by('dance').onclick = ()=>{
        pose = 4;
        until = performance.now() + 8500;
        fun = rest(fun + 15);
        talk('♪ ♫');
        persist();
    };
    by('feed').onclick = ()=>{
        if (room.pet) {
            petJoy = performance.now() + 2800;
            fun = rest(fun + 8);
            talk('¡A comer, ' + room.pet.name + '!');
            persist();
        }
    };
    by('invite').onclick = ()=>{
        invite = inside ? 6 : nearby();
        if (invite < 0) {
            settings(false);
            say('Visita un lugar para invitar');
            return;
        }
        invitedAt = Date.now();
        talk('Ven a ' + (inside ? 'la cabaña' : stops[invite].title));
    };
    by('accept').onclick = ()=>{
        if (Date.now() > acceptUntil || !other) return summary();
        const dest = other.invite;
        acceptUntil = 0;
        settings(false);
        if (dest === 6) {
            invitedSuite = other.suite || 0;
            if (!inside) by('door').click();
            else if (rooms[invitedSuite]) {
                switchRoom(invitedSuite);
                invitedSuite = 0;
            }
        } else if (stops[dest]) visit(dest);
    };
    let trip = -1, fishAt = 0, petPos = pt(0, 0), campUntil = 0, petJoy = 0;
    const journal = {
        coins: 0,
        crop: 0,
        fish: 0,
        visits: 0,
        scarf: false,
        fest: false
    };
    const fest = new Intl.DateTimeFormat('es-CL', {
        day: 'numeric',
        timeZone: 'America/Santiago'
    }).format(new Date()) === '28';
    const nearby = ()=>inside ? -1 : stops.findIndex((q)=>dist(player, q) < .85);
    function visit(i) {
        settings(false);
        if (inside) enter(false);
        move(stops[i]);
        trip = i;
        say('Camino a ' + stops[i].title.toLowerCase());
    }
    function activity(i) {
        const now = Date.now();
        if (!(journal.visits & 1 << i)) {
            journal.visits |= 1 << i;
            journal.coins += 2;
        }
        if (i === 0) {
            if (!fishAt) {
                fishAt = now + 1200 + Math.random() * 2200;
                say('Espera a que pique…');
                return persist();
            }
            const delay = now - fishAt;
            fishAt = 0;
            if (delay >= 0 && delay < 2300) {
                const n = Math.floor(Math.random() * 3);
                fun = rest(fun + 12);
                journal.fish |= 1 << n;
                journal.coins += 3;
                say([
                    'Trucha',
                    'Pejerrey',
                    'Perca'
                ][n] + ' · +3 monedas');
            } else say(delay < 0 ? '¡Muy pronto! Vuelve a lanzar' : 'Se escapó. Intenta otra vez');
        }
        if (i === 1) {
            if (!journal.crop) {
                journal.crop = now + 60000;
                say('Sembraste frutillas · 1 min');
            } else if (journal.crop > now) say('Faltan ' + Math.ceil((journal.crop - now) / 1000) + ' s');
            else {
                journal.crop = 0;
                journal.coins += 4;
                say('Frutillas cosechadas · +4 monedas');
            }
        }
        if (i === 2) {
            campUntil = performance.now() + 45000;
            pose = 2;
            until = campUntil;
            say('Un rato junto al fuego');
            stamp();
        }
        if (i === 3) {
            pose = 3;
            until = performance.now() + 4800;
            stamp();
            if (fest && !journal.fest) {
                journal.fest = true;
                say('¡Día 28! Llavero desbloqueado ♥');
            } else say('San Fabián · Nuestro mirador');
        }
        if (i === 4) {
            if (!room.pet) {
                by('adopt').hidden = false;
                settings(true);
                return persist();
            }
            petJoy = performance.now() + 2500;
            say(room.pet.name + ' ♥');
        }
        if (i === 5) {
            if (journal.scarf) say('Ya tienes la bufanda del valle');
            else if (journal.coins < 8) say('Bufanda · faltan ' + (8 - journal.coins) + ' monedas');
            else {
                journal.coins -= 8;
                journal.scarf = true;
                stamp();
                say('¡Bufanda verde equipada!');
            }
        }
        persist();
        dirty = true;
    }
    function summary() {
        updateHouse();
        by('needs').textContent = 'Energía ' + energy + ' · Saciedad ' + food + ' · Diversión ' + fun;
        by('social').hidden = !other;
        by('offer').hidden = !car;
        by('ride').hidden = !other?.car || inside || other.inside || riding();
        by('accept').hidden = !other || Date.now() > acceptUntil;
        by('feed').hidden = !room.pet;
        by('wallet').textContent = journal.coins + ' monedas · ' + [
            1,
            2,
            4
        ].filter((n)=>journal.fish & n).length + '/3 peces' + (journal.fest ? ' · Llavero 28 ♥' : '');
        by('passport').textContent = stops.filter((_, i)=>journal.visits & 1 << i).length + ' de 6 lugares · +2 monedas por descubrir cada lugar';
        by('buddy').hidden = !room.pet;
        by('buddy').textContent = 'Acariciar a ' + (room.pet?.name || '');
        by('adopt').hidden = !!room.pet || nearby() !== 4;
        stops.forEach((q, i)=>{
            by('stop' + i).textContent = q.icon + ' ' + q.title + (journal.visits & 1 << i ? ' ✓' : '');
        });
    }
    stops.forEach((_, i)=>by('stop' + i).onclick = ()=>visit(i));
    by('map').onclick = ()=>{
        const options = by('options');
        const show = menu.hidden || options.open;
        options.open = false;
        settings(show);
    };
    by('buddy').onclick = ()=>{
        settings(false);
        activity(4);
    };
    for (const kind of [
        1,
        2
    ])by(kind === 1 ? 'cat' : 'dog').onclick = ()=>{
        if (nearby() !== 4 || room.pet) return;
        const name = by('petname').value?.trim().slice(0, 16) || (kind === 1 ? 'Michi' : 'Chispa');
        change((r)=>r.pet = {
                kind,
                name
            });
        settings(false);
        petJoy = performance.now() + 2600;
        say('¡Bienvenido, ' + name + '!');
    };
    function drawStop(i, x, y, t) {
        c.save();
        c.translate(x, y);
        const block = (x, y, w, h, color)=>{
            c.fillStyle = color;
            c.fillRect(x, y, w, h);
        };
        const brown = '#6a4030', wood = '#c98249', cream = '#ffe9ae', green = '#508045';
        c.fillStyle = '#1f302b44';
        c.beginPath();
        c.ellipse(0, 0, 24, 8, 0, 0, 7);
        c.fill();
        if (i === 0) {
            block(-18, -6, 36, 6, brown);
            block(-19, -9, 38, 5, wood);
            for (const a of [
                -14,
                12
            ]){
                block(a, -15, 5, 19, brown);
                block(a, -16, 5, 3, cream);
            }
            block(-13, -30, 3, 18, cream);
            block(-10, -30, 13, 8, '#f87750');
        } else if (i === 1) {
            block(-19, -9, 38, 10, brown);
            for (const a of [
                -13,
                -2,
                9
            ]){
                block(a, -12, 8, 4, wood);
                if (journal.crop) {
                    block(a + 2, -20, 4, 10, green);
                    block(a - 2, -17, 11, 4, '#93c75b');
                    if (Date.now() >= journal.crop) block(a, -14, 6, 6, '#fc5262');
                }
            }
        } else if (i === 2) {
            for(let j = 0; j < 9; j++)block(Math.round(Math.cos(j * .7) * 15) - 4, Math.round(Math.sin(j * .7) * 6) - 5, 8, 6, j % 2 ? '#92867b' : '#cec2a3');
            block(-11, -7, 23, 4, brown);
            if (t < campUntil) {
                block(-7, -18, 14, 13, '#ff6642');
                block(-3, reduced ? -24 : -24 + Math.round(3 * Math.sin(t / 90)), 7, 18, '#ffc04d');
                block(-2, -12, 4, 6, cream);
            }
        } else if (i === 3) {
            block(-6, -25, 4, 24, brown);
            block(5, -25, 4, 24, brown);
            block(-13, -27, 27, 6, wood);
            block(-11, -25, 23, 2, cream);
            for (const a of [
                -10,
                3
            ]){
                block(a, -37, 10, 10, '#243944');
                block(a + 2, -35, 6, 6, '#8ed8de');
            }
        } else {
            const roof = i === 4 ? '#c95c49' : '#317b72';
            block(-17, -27, 34, 27, wood);
            block(-9, -18, 18, 18, brown);
            for(let j = 0; j < 5; j++)block(-21 + j * 4, -27 - j * 4, 42 - j * 8, 5, roof);
            if (i === 5) {
                block(-20, -15, 40, 14, brown);
                block(-21, -16, 42, 4, cream);
                for(let j = -18; j < 19; j += 10)block(j, -28, 5, 7, cream);
            } else {
                block(-4, -34, 8, 5, cream);
                block(-2, -29, 4, 2, cream);
            }
        }
        if (trip === i || !(journal.visits & 1 << i)) {
            const h = -57 + (reduced ? 0 : Math.round(Math.sin(t / 360) * 2));
            block(-4, h, 9, 6, cream);
            block(-2, h + 6, 5, 3, cream);
        }
        c.restore();
    }
    function drawPet(x, y, t) {
        const cat = room.pet.kind === 1, ink = '#392a31', fur = cat ? '#f1a457' : '#a3654a';
        c.save();
        c.translate(Math.round(x), Math.round(y));
        const r = (a, b, w, h, f)=>{
            c.fillStyle = f;
            c.fillRect(a, b, w, h);
        };
        r(-10, -3, 21, 5, '#1a202755');
        r(-7, -11, 14, 11, fur);
        r(-12, -13 + (reduced ? 0 : Math.round(Math.sin(t / 170) * 2)), 5, 8, fur);
        r(-7, -20, 16, 13, fur);
        r(-4, -12, 10, 5, '#ffe3b8');
        for (const a of [
            -7,
            5
        ]){
            r(a, cat ? -24 : -20, 5, cat ? 6 : 11, cat ? fur : ink);
            r(a < 0 ? -4 : 5, -16, 2, 3, ink);
        }
        r(0, -12, 3, 2, ink);
        r(-5, -7, 12, 2, '#83ebaf');
        if (t < petJoy) {
            r(-5, -33, 4, 4, '#ff7890');
            r(1, -33, 4, 4, '#ff7890');
            r(-3, -30, 6, 3, '#ff7890');
        }
        c.restore();
    }
    const skin = ()=>({
            coat,
            hair,
            hat,
            long,
            glasses,
            car,
            suite,
            scarf: journal.scarf
        });
    function walkable(x, y) {
        return !inside ? free(x, y) : x >= 1 && x <= 6 && y >= 1 && y <= 6 && !room.items.some((f)=>f.x === x && f.y === y);
    }
    function updateRoom(v) {
        const old = room;
        if (!mergeHouses(v)) return;
        if (room !== old) previous = null;
        if (!menu.hidden) updateHouse();
        if (editing) refresh();
        if (inside && old !== room) {
            route = [];
            goal = -1;
            if (!walkable(Math.round(player.x), Math.round(player.y))) player = {
                ...spawn
            };
        }
        if (!menu.hidden) summary();
        dirty = true;
        persist();
    }
    function change(f) {
        const next = structuredClone(room);
        f(next);
        if (!valid(next) || inside && next.items.some((o)=>o.x === Math.round(player.x) && o.y === Math.round(player.y) || together() && o.x === Math.round(other.x) && o.y === Math.round(other.y))) {
            by('warning').textContent = 'Deja libre el paso y la salida';
            return;
        }
        by('warning').textContent = '';
        next.rev = room.rev + 1;
        next.author = role;
        const before = parts(room);
        next.clocks = parts(next).map((v, i)=>JSON.stringify(v) === JSON.stringify(before[i]) ? clocks(room)[i] : next.rev * 2 + role);
        previous = saveStyle();
        room = next;
        rooms[suite] = room;
        for (const item of rooms)if (item) item.pet = room.pet;
        persist();
        send('layout', parcel());
        dirty = true;
    }
    function stamp() {
        send('position', {
            ...player,
            ...skin(),
            passenger,
            requestRide,
            inside,
            face,
            back,
            pose,
            walking,
            seq: ++sequence,
            session,
            spoken: Date.now() < spokenUntil ? spoken : "",
            invite,
            invitedAt
        });
    }
    function enter(on) {
        transitionAt = performance.now();
        car = false;
        passenger = '';
        if (on && invitedSuite && rooms[invitedSuite]) {
            rooms[suite] = room;
            suite = invitedSuite;
            room = rooms[suite];
        }
        invitedSuite = 0;
        if (!on) {
            rooms[suite] = room;
            suite = 0;
            room = rooms[0];
            previous = null;
        }
        trip = -1;
        fishAt = 0;
        petPos = pt(0, 0);
        route = [];
        goal = -1;
        keys.clear();
        drag = null;
        pose = 0;
        editing = false;
        inside = on;
        player = on ? {
            ...spawn
        } : {
            ...porch
        };
        cam = project(player);
        face = 1;
        back = false;
        settings(false);
        refresh();
        size();
        persist();
        stamp();
        say(on ? 'Toca un mueble para usarlo' : 'De vuelta en el valle');
    }
    function refresh() {
        updateHouse();
        by('map').hidden = editing;
        by('map').textContent = inside ? 'Casa' : 'Mapa';
        by('place').textContent = inside ? names40[suite] : 'San Fabián';
        by('door').textContent = inside ? 'Valle' : 'Cabaña';
        by('maker').hidden = !editing;
        by('info').hidden = editing;
        by('tools').hidden = editing;
        by('instructions').hidden = editing;
        by('locate').hidden = inside;
        by('act').hidden = editing;
        by('roomEdit').hidden = !inside || editing;
        by('look').textContent = 'Ropa · ' + (coat + 1);
        by('hair').textContent = 'Cabello · ' + (hair + 1 + (long ? 3 : 0));
        by('hat').textContent = hat ? 'Quitar gorro' : 'Usar gorro';
        by('light').textContent = [
            'Hora de Chile',
            'Día',
            'Noche'
        ][light];
        by('quality').textContent = (autoQuality ? 'Auto · ' : '') + [
            'Ahorro',
            'Normal',
            'Detalle alto'
        ][quality];
        by('limit').textContent = (quality === 0 ? 30 : cap) + ' FPS';
        by('limit').disabled = quality === 0;
        by('weather').textContent = [
            'Despejado',
            'Lluvia',
            'Nieve'
        ][weather];
        by('rotate').disabled = selected < 0;
        by('store').disabled = selected < 0 || !room.items[selected].x;
        by('picked').textContent = selected < 0 ? 'Selecciona un mueble' : labels[selected] + (room.items[selected].x ? ' · toca el piso' : ' guardado · elige lugar');
        by('decorBtn').hidden = !inside || editing;
        by('door').hidden = editing;
        by('message').hidden = editing;
        dirty = true;
    }
    function toggleEdit(on) {
        editing = on;
        by('warning').textContent = '';
        route = [];
        goal = -1;
        pose = 0;
        keys.clear();
        drag = null;
        settings(false);
        refresh();
        size();
    }
    function use(i) {
        if (i === 0) {
            if (embedded) send('radio');
            else say('La radio está en el portal privado');
            return;
        }
        pose = [
            0,
            1,
            3,
            2,
            3,
            3,
            0,
            3
        ][i];
        until = performance.now() + 5000;
        if (i === 1 || i === 3) {
            energy = rest(energy + (i === 1 ? 35 : 15));
            persist();
        }
        if (i === 5 && meal) food = rest(food + 35);
        if (i === 2) {
            meal = true;
            persist();
            stamp();
            say([
                'Desayuno listo',
                'Sopaipillas listas',
                'Picnic listo'
            ][recipe] + ' · Toca la mesa');
            return;
        }
        if (i === 5) {
            say(meal ? [
                'Desayuno para dos ♥',
                'Sopaipillas para dos ♥',
                'Picnic para dos ♥'
            ][recipe] : 'Prepara algo en la cocina');
            meal = false;
            persist();
            stamp();
            return;
        }
        if (i === 6) {
            light = dark ? 1 : 2;
            dark = night();
            persist();
        }
        say([
            '',
            'Descansando…',
            'Desayuno para dos',
            'Un ratito en el sillón',
            'Planta regada',
            'Mesa preparada',
            dark ? 'Luz de noche' : 'Luz de día',
            'Un cuento para dos'
        ][i]);
        stamp();
    }
    function closest() {
        return room.items.findIndex((o)=>o.x && dist(o, player) < 1.26);
    }
    function interact(i) {
        const f = room.items[i];
        if (dist(f, player) < 1.26) {
            route = [];
            goal = -1;
            use(i);
            return;
        }
        const options = dirs.map((d)=>pt(f.x + d.x, f.y + d.y)).filter((q)=>walkable(q.x, q.y));
        const choices = options.map((q)=>path(player, q, walkable)).sort((a, b)=>a.length - b.length);
        if (!choices.length) return say('Acércate al mueble');
        route = choices[0];
        goal = i;
    }
    function roomTap(p) {
        const x = Math.round(p.x), y = Math.round(p.y), hit = room.items.findIndex((f)=>f.x && f.x === x && f.y === y);
        const i = hit >= 0 ? hit : room.items.findIndex((f)=>f.x && dist(project(f), pt(project(p).x, project(p).y + 22)) < 18);
        if (editing) {
            if (hit >= 0 || selected === -1) selected = i;
            else if (walkable(x, y)) change((r)=>{
                Object.assign(r.items[selected], {
                    x,
                    y
                });
            });
            refresh();
            return;
        }
        if (i >= 0) return interact(i);
        if (x === 6 && y === 6 && dist(player, spawn) < 1) return enter(false);
        move(p);
    }
    const session = Math.random().toString(36).slice(2);
    const bind = (id, fn)=>{
        by(id).onclick = ()=>{
            fn();
            refresh();
            persist();
        };
    };
    bind('door', ()=>{
        if (inside) enter(false);
        else if (dist(player, porch) < 1.4) enter(true);
        else {
            settings(false);
            move(porch);
            goal = 10;
            say('Camino a la cabaña…');
        }
    });
    bind('roomEdit', ()=>toggleEdit(true));
    bind('decorBtn', ()=>toggleEdit(true));
    bind('done', ()=>toggleEdit(false));
    bind('window40', ()=>change((r)=>r.windows = ((r.windows || 0) + 1) % 3));
    bind('wall', ()=>change((r)=>r.wall = (r.wall + 1) % 3));
    bind('floor', ()=>change((r)=>r.floor = (r.floor + 1) % 3));
    bind('next', ()=>{
        selected = (selected + 1) % labels.length;
    });
    bind('rotate', ()=>{
        if (selected >= 0) change((r)=>r.items[selected].dir = (r.items[selected].dir + 1) % 4);
    });
    bind('store', ()=>{
        if (selected >= 0) change((r)=>Object.assign(r.items[selected], pt(0, 0)));
    });
    bind('look', ()=>{
        coat = (coat + 1) % palettes.length;
        stamp();
    });
    bind('cook40', ()=>{
        if (!meal) recipe = (recipe + 1) % 3;
        else by('cook40').title = 'Sirve primero la comida';
    });
    bind('hair', ()=>{
        hair = (hair + 1) % 3;
        if (!hair) long = !long;
        stamp();
    });
    bind('hat', ()=>{
        hat = !hat;
        stamp();
    });
    bind('light', ()=>{
        light = (light + 1) % 3;
        dark = night();
    });
    bind('weather', ()=>{
        weather = (weather + 1) % 3;
    });
    bind('quality', ()=>{
        if (autoQuality) {
            autoQuality = false;
            quality = 0;
        } else if (quality === 2) {
            autoQuality = true;
            quality = 1;
        } else quality++;
        size();
    });
    bind('limit', ()=>{
        cap = ({
            30: 60,
            60: 120,
            120: 144,
            144: 30
        })[cap];
    });
    bind('hug', ()=>{
        pose = 3;
        until = performance.now() + 3600;
        stamp();
        settings(false);
        say('♥');
    });
    function say(text) {
        msg.textContent = text;
        manualUntil = performance.now() + 2400;
    }
    function persist() {
        if (!ready) return;
        if (!inside) {
            save.x = Math.round(player.x);
            save.y = Math.round(player.y);
        }
        save.life = {
            autoQuality,
            recipe,
            plans,
            outfits,
            energy,
            food,
            fun,
            journal,
            room: parcel(),
            inside,
            pos: pt(Math.round(player.x), Math.round(player.y)),
            ...skin(),
            quality,
            cap,
            light,
            weather,
            meal
        };
        if (embedded) send('save', save);
        else try {
            localStorage.setItem('valley-1', JSON.stringify(save));
        } catch  {
            say('Sesión sin guardado local');
        }
    }
    function size() {
        scale = clamp(Math.max(innerWidth / 650, innerHeight / 630), .85, 2.25) * save.zoom;
        if (inside) scale = Math.max(.32, Math.min(innerWidth / 415, Math.max(125, innerHeight - (editing && innerWidth <= 440 ? 193 : 151)) / 300) * (editing ? 1 : save.zoom));
        else scale *= [
            1.24,
            1,
            .91
        ][quality];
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
        const v2 = v?.save?.life || {};
        if ([
            v2.energy,
            v2.food,
            v2.fun
        ].every(Number.isFinite)) {
            energy = rest(v2.energy);
            food = rest(v2.food);
            fun = rest(v2.fun);
        }
        for (const key of [
            'coins',
            'crop',
            'fish',
            'visits'
        ])if (Number.isSafeInteger(v2.journal?.[key]) && v2.journal[key] >= 0) journal[key] = v2.journal[key];
        journal.scarf = !!v2.journal?.scarf;
        journal.fest = !!v2.journal?.fest;
        rooms = [
            layout(),
            null,
            null
        ];
        mergeHouses(v2.room);
        mergeHouses(v?.peer);
        suite = v2.inside && [
            1,
            2
        ].includes(v2.suite) && rooms[v2.suite] ? v2.suite : 0;
        room = rooms[suite];
        if (Array.isArray(v2.plans)) plans = v2.plans.slice(0, 3).map((p)=>p && valid({
                ...layout(),
                ...p
            }) ? p : null);
        if (Array.isArray(v2.outfits)) outfits = v2.outfits.slice(0, 3);
        glasses = !!v2.glasses;
        inside = !!v2.inside;
        if (inside) player = Number.isInteger(v2.pos?.x) && Number.isInteger(v2.pos?.y) && walkable(v2.pos.x, v2.pos.y) ? {
            ...v2.pos
        } : {
            ...spawn
        };
        coat = palettes[v2.coat] ? v2.coat : role;
        hair = [
            0,
            1,
            2
        ].includes(v2.hair) ? v2.hair : 0;
        long = v2.long ?? !!role;
        hat = v2.hat ?? !role;
        autoQuality = v2.autoQuality ?? (v2.quality == null || v2.quality === 1);
        recipe = [
            1,
            2
        ].includes(v2.recipe) ? v2.recipe : 0;
        quality = autoQuality ? 1 : [
            0,
            1,
            2
        ].includes(v2.quality) ? v2.quality : 1;
        light = [
            0,
            1,
            2
        ].includes(v2.light) ? v2.light : 0;
        dark = night();
        weather = [
            0,
            1,
            2
        ].includes(v2.weather) ? v2.weather : 0;
        meal = !!v2.meal;
        cap = [
            30,
            60,
            120,
            144
        ].includes(v2.cap) ? v2.cap : 60;
        cam = project(player);
        ready = true;
        size();
        refresh();
        stamp();
        say(event40 || 'Toca el suelo o usa las flechas para caminar');
    }
    addEventListener('message', (e)=>{
        if (!embedded || e.origin !== location.origin || e.source !== parent) return;
        const { valley, value } = e.data || {};
        if (valley === 'init') init(value);
        if (valley === 'beat' && Number.isFinite(value)) musicPower = clamp(value, 0, 1);
        if (valley === 'covered') {
            covered = !!value;
            keys.clear();
            drag = null;
            dirty = true;
            t0 = 0;
            if (ambience) {
                if (covered) ambience.suspend().catch(()=>{});
                else ambience.resume().catch(()=>{});
            }
        }
        if (valley === 'shot' && photoMode) {
            by('photoNote').hidden = false;
            by('photoNote').textContent = value;
        }
        if (valley === 'player') {
            playing = !!value?.playing;
            by('tune40').textContent = value?.title || 'Radio 28 FM';
            by('fmpower').textContent = playing ? 'Pausar' : 'Reproducir';
        }
        if (valley === 'layout') updateRoom(value);
        if (valley === 'partner') {
            if (!value) other = null;
            else if (Number.isFinite(value.x) && Number.isFinite(value.y) && Math.abs(value.x) < 22 && Math.abs(value.y) < 22) {
                if (other?.session === value.session && value.seq <= other.seq) return;
                const joined = !other || other.session !== value.session;
                other = {
                    ...value,
                    at: performance.now(),
                    sx: joined || value.inside !== other?.inside ? value.x : other.sx,
                    sy: joined || value.inside !== other?.inside ? value.y : other.sy
                };
                if (joined) {
                    send('layout', parcel());
                    say('¡Ya están los dos aquí!');
                }
                if (value.car && value.requestRide > seenRide && Date.now() - value.requestRide < 15000) {
                    seenRide = value.requestRide;
                    say('¡Te invitaron! Abre Mapa y elige Subir al auto');
                }
                if (value.invitedAt > 0 && Date.now() - value.invitedAt < 20000 && Number.isInteger(value.invite) && value.invite >= 0 && value.invite <= 6 && lastInvite !== value.session + ':' + value.invitedAt) {
                    lastInvite = value.session + ':' + value.invitedAt;
                    acceptUntil = value.invitedAt + 20000;
                    by('accept').textContent = 'Ir a ' + (value.invite === 6 ? 'la cabaña' : stops[value.invite].title);
                    say('¡Te invitaron! Abre el mapa para ir');
                }
            }
            if (!menu.hidden) summary();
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
        passenger = '';
        const from = pt(Math.round(player.x), Math.round(player.y));
        trip = -1;
        fishAt = 0;
        goal = -1;
        pose = 0;
        route = path(from, target, walkable);
        if (dist(from, player) > .02) route.unshift(from);
        dirty = true;
    }
    const left = ()=>flowers.findIndex((_, i)=>!(save.flowers & 1 << i));
    const near = ()=>flowers.findIndex((f, i)=>!(save.flowers & 1 << i) && dist(f, player) < 1.15);
    function action() {
        if (!ready || editing || photoMode) return;
        if (inside) {
            const j = closest();
            if (j >= 0) use(j);
            else {
                pose = 3;
                until = performance.now() + 3000;
                stamp();
            }
            ;
            return;
        }
        if (nearby() >= 0) {
            activity(nearby());
            return;
        }
        const i = near();
        if (i >= 0) {
            save.flowers |= 1 << i;
            say(left() < 0 ? '¡Las tres! Vuelve a la cabaña.' : 'Una flor para el jardín');
            persist();
        } else if (left() >= 0) {
            move(flowers[left()]);
            say('Camino a la flor…');
        } else if (dist(player, porch) > 1.4) move(porch);
        else if (save.decor.every((x)=>x === 0)) {
            save.decor = [
                1,
                1,
                1
            ];
            persist();
            say('¡El jardín de los dos ya floreció!');
        } else {
            summary();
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
        if (on) summary();
        menu.hidden = !on;
        by('map').setAttribute('aria-expanded', String(on));
        by('info').setAttribute('aria-expanded', String(on));
        keys.clear();
        drag = null;
        if (!on) by('garden')?.remove();
        else menu.scrollTop = 0;
        dirty = true;
    }
    by('info').onclick = ()=>{
        if (editing) {
            toggleEdit(false);
            return;
        }
        const options = by('options');
        if (!menu.hidden && options.open) {
            settings(false);
            return;
        }
        settings(true);
        options.open = true;
        menu.scrollTop = options.offsetTop - 14;
    };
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
        say('Zoom · ' + Math.round(save.zoom * 100) + ' %');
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
        if (e.target?.tagName === 'INPUT' && k !== 'escape') return;
        if (k === 'escape') {
            e.preventDefault();
            if (photoMode) return frameMode(false);
            if (!menu.hidden) settings(false);
            else if (editing) toggleEdit(false);
            else settings(true);
            return;
        }
        if (!menu.hidden || editing || photoMode) return;
        if (k === 'm' && !e.repeat) by('map').click();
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
        if (photoMode) return;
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
            const p = inverse(pt(cam.x + (e.clientX - innerWidth / 2) * cv.width / innerWidth, cam.y + (e.clientY - middle()) * cv.height / innerHeight));
            if (inside) {
                roomTap(p);
                drag = null;
                return;
            }
            if (dist(project(tree40), pt(project(p).x, project(p).y + 44)) < 39) {
                drag = null;
                if (embedded) send('place', 'tree');
                else say('Árbol de los dos · ' + age40 + ' meses');
                return;
            }
            const j = stops.findIndex((f)=>dist(f, p) < .8 || dist(project(f), pt(project(p).x + 30, project(p).y + 26)) < 22);
            if (j >= 0) {
                if (nearby() === j) activity(j);
                else visit(j);
                drag = null;
                return;
            }
            const i = flowers.findIndex((f)=>dist(f, p) < 1.25);
            if (i >= 0 && i === near()) action();
            else if (p.x >= 4 && p.x <= 9 && p.y >= 2 && p.y <= 6.7) by('door').click();
            else move(i >= 0 ? flowers[i] : p);
        }
        drag = null;
    };
    cv.onpointercancel = ()=>{
        drag = null;
    };
    function middle() {
        return inside ? innerHeight * .5 + 37 * scale - (editing && innerWidth <= 440 ? 27 : 0) : innerHeight * .59;
    }
    function frame(t) {
        if (!ready || document.hidden) return;
        if (covered || photoMode && !dirty) {
            if (t - lastNet > 2000) {
                stamp();
                lastNet = t;
            }
            return;
        }
        if (t < nextFrame - 1) return;
        if (autoQuality && walking && t0 && t - t0 < 180 && quality === 1) {
            if (t - t0 > 42) slow++;
            if (++samples >= 70) {
                if (slow > 30) {
                    quality = 0;
                    size();
                    refresh();
                    say('Ahorro automático · Ajustable en controles');
                }
                samples = slow = 0;
            }
        }
        const pace = 1000 / (quality === 0 ? 30 : cap);
        nextFrame = t - nextFrame > pace ? t + pace : nextFrame + pace;
        const dt = clamp((t - t0) / 1000, 0, .05);
        t0 = t;
        if (!light && t > checkTime) {
            dark = night();
            checkTime = t + 60000;
        }
        if (menu.hidden && !editing) {
            activeSeconds += dt;
            if (activeSeconds >= 60) {
                energy = rest(energy - 2);
                food = rest(food - 3);
                fun = rest(fun - 1);
                activeSeconds = 0;
                persist();
            }
        }
        const down = (x, y)=>Number(keys.has(x) || keys.has(y));
        let dx = down('d', 'arrowright') - down('a', 'arrowleft'), dy = down('s', 'arrowdown') - down('w', 'arrowup');
        if (drag && Math.hypot(drag.u, drag.v) > 10) {
            dx = drag.u;
            dy = drag.v;
        }
        const pad = navigator.getGamepads?.()?.[0];
        if (pad && menu.hidden && !editing) {
            if (Math.hypot(pad.axes[0], pad.axes[1]) > .25) {
                dx = pad.axes[0];
                dy = pad.axes[1];
            }
            const pressed = !!pad.buttons[0]?.pressed;
            if (pressed && !prevPad) action();
            prevPad = pressed;
        }
        if (dx || dy || !riding()) passenger = '';
        if (riding()) {
            player.x = other.x;
            player.y = other.y;
            face = other.face;
            back = other.back;
        }
        if (wind && pan && ambience && t > ambT) {
            ambT = t + 160;
            wind.gain.setTargetAtTime(inside ? 0 : .32 / (1 + Math.abs(10.5 - player.x)), ambience.currentTime, .16);
            pan.pan.setTargetAtTime(clamp((10.5 - player.x) / 6, -1, 1), ambience.currentTime, .16);
        }
        const prevX = player.x, prevY = player.y;
        const speed = car ? 9 * dt : (keys.has('shift') || pad?.buttons[1]?.pressed || Math.hypot(drag?.u || 0, drag?.v || 0) > 90 ? 6 : 3.5) * dt;
        walking = false;
        if (editing) {
            dx = 0;
            dy = 0;
        }
        if ((dx || dy) && menu.hidden) {
            trip = -1;
            goal = -1;
            route = [];
            const a = dx + dy * 2, b = dy * 2 - dx, k = speed / Math.hypot(a, b);
            const x = player.x + a * k, y = player.y + b * k;
            if (walkable(Math.round(x), Math.round(player.y))) player.x = x;
            if (walkable(Math.round(player.x), Math.round(y))) player.y = y;
            walking = true;
        } else if (route.length && menu.hidden) {
            const q = route[0], d = dist(q, player);
            if (d <= speed) {
                player = route.shift();
            } else {
                player.x += (q.x - player.x) * speed / d;
                player.y += (q.y - player.y) * speed / d;
            }
            walking = true;
        }
        if (walking) {
            const u = player.x - prevX, v = player.y - prevY;
            if (Math.abs(u - v) > .001) face = u - v < 0 ? -1 : 1;
            back = u + v < -.001;
            pose = 0;
        }
        if (!route.length && trip >= 0) {
            if (nearby() === trip) say(stops[trip].title + ' · ' + (trip === 5 ? 'Bufanda por 8 monedas' : stops[trip].verb));
            trip = -1;
        }
        if (fishAt && (nearby() !== 0 || Date.now() > fishAt + 2300)) {
            fishAt = 0;
            say('Vuelve a lanzar');
        }
        if (t > until && pose) {
            pose = 0;
            stamp();
            dirty = true;
        }
        if (!route.length && goal >= 0) {
            const g = goal;
            goal = -1;
            if (g === 10 && dist(player, porch) < 1.4) enter(true);
            else if (g < 8) use(g);
        }
        if (other && t - other.at > 6500) {
            other = null;
            dirty = true;
            if (!menu.hidden) summary();
        }
        if (other) {
            const k = reduced ? 1 : 1 - Math.exp(-dt * 16);
            other.sx += (other.x - other.sx) * k;
            other.sy += (other.y - other.sy) * k;
        }
        if (prior && !walking) {
            persist();
            stamp();
        }
        prior = walking;
        if (t - lastNet > (walking ? 130 : 2000)) {
            stamp();
            lastNet = t;
            if (walking && t - lastStored > 1600) {
                persist();
                lastStored = t;
            }
        }
        const target = project(player), ease = reduced ? 1 : 1 - Math.exp(-dt * 10);
        const focus = inside && scale <= Math.min(innerWidth / 393, innerHeight / 280) ? project(pt(3.5, 3.5)) : target;
        cam.x += (focus.x - cam.x) * ease;
        cam.y += (focus.y - cam.y) * ease;
        if (inside && !editing && save.zoom <= 1) {
            cam.x = 768;
            cam.y = 208;
        }
        if (editing) {
            cam.x = 768;
            cam.y = 208;
        }
        const follow = pt(target.x + (nearby() >= 0 ? 28 : -face * 25), target.y + 6);
        if (!petPos.x || dist(petPos, follow) > 160) petPos = follow;
        const pk = reduced ? 1 : 1 - Math.exp(-dt * 5);
        petPos.x += (follow.x - petPos.x) * pk;
        petPos.y += (follow.y - petPos.y) * pk;
        const movingPeer = other && other.inside === inside && Math.hypot(other.sx - other.x, other.sy - other.y) > .03;
        if (!dirty && t - transitionAt > 450 && pose !== 4 && other?.pose !== 4 && !walking && !movingPeer && (!room.pet || dist(petPos, follow) < 1) && (dist(cam, focus) < .25 || editing || inside && save.zoom <= 1) && !showPerf && t - lastFrame < (reduced ? 350 : quality === 0 ? 120 : weather && !inside ? 33 : 66)) return;
        lastFrame = t;
        dirty = false;
        const ox = Math.round(cv.width / 2 - cam.x), oy = Math.round(middle() / scale - cam.y);
        c.imageSmoothingEnabled = false;
        c.fillStyle = inside ? '#142e30' : '#347d80';
        c.fillRect(0, 0, cv.width, cv.height);
        if (inside) {
            const g = c.createRadialGradient(cv.width / 2, cv.height / 2, 12, cv.width / 2, cv.height / 2, Math.max(cv.width, cv.height) * .59);
            g.addColorStop(0, '#426357');
            g.addColorStop(1, '#0c2028');
            c.fillStyle = g;
            c.fillRect(0, 0, cv.width, cv.height);
            for(let j = 0; j < 53; j++){
                c.fillStyle = j % 2 ? '#fbe89c58' : '#a5f0b044';
                c.fillRect(j * 163 % cv.width, Math.round(j * 79 % cv.height + (reduced ? 0 : Math.sin(t / 1200 + j) * 5)), 2, 2);
            }
            cabinArt(c, room, ox, oy, editing, suite, reduced ? 0 : t);
        } else {
            c.drawImage(sheet, ox, oy);
            if (!reduced) {
                c.fillStyle = '#bcebd985';
                for(let i = 0; i < 32; i++){
                    const p = project(pt(9.65 + i % 5 * .42, (i * .69 + t * .0003) % 21));
                    c.fillRect(ox + Math.round(p.x), oy + Math.round(p.y), 6 + i % 6, 1);
                }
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
            ...inside ? [] : things,
            {
                ...target,
                kind: 'player',
                id: role
            }
        ];
        if (inside) {
            room.items.forEach((f, i)=>{
                if (f.x) objects.push({
                    ...project(f),
                    kind: "furniture",
                    id: i
                });
            });
        } else {
            if (quality > 0) {
                for(let n = 0; n < 3; n++)objects.push({
                    ...project(pt(4 + n * 6, 14 + n % 2 * 3 + (reduced ? 0 : Math.sin(t / 1800 + n) * .7))),
                    kind: 'rabbit',
                    id: n
                });
            }
            stops.forEach((q, i)=>objects.push({
                    ...project(q),
                    x: project(q).x - 30,
                    y: project(q).y - 10,
                    kind: "stop",
                    id: i
                }));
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
        }
        if (together()) {
            const visitor = project(pt(other.sx, other.sy));
            if (riding() || car && other.passenger === session) {
                visitor.x = target.x + (riding() ? 14 : -14);
                visitor.y = target.y + (riding() ? 1 : -1);
            } else if (dist(other, player) < 1.81 && (pose >= 5 || other.pose >= 5)) {
                visitor.x = target.x + (role ? -1 : 1) * (pose === 7 || other.pose === 7 ? 42 : 20);
                visitor.y = target.y;
            } else if (dist(other, player) < .7) visitor.x += role ? -25 : 25;
            objects.push({
                ...visitor,
                kind: 'player',
                id: 1 - role
            });
        }
        if (room.pet && !editing) objects.push({
            ...petPos,
            kind: 'pet',
            id: 0
        });
        objects.sort((a, b)=>a.y - b.y);
        for (const o of objects){
            const x = Math.round(o.x + ox), y = Math.round(o.y + oy);
            if (x < -125 || x > cv.width + 125 || y < -50 || y > cv.height + 150) continue;
            if (!inside && quality > 0 && o.kind === 'pine') {
                c.fillStyle = dark ? '#0c223136' : '#34513733';
                c.beginPath();
                c.ellipse(x + 17, y + 3, 34, 9, .26, 0, 7);
                c.fill();
            }
            if (o.kind === 'pine' && Math.abs(o.x - target.x) < 57 && o.y > target.y && o.y - target.y < 110) c.globalAlpha = .25;
            if (o.kind === 'cabin' && o.y > target.y && o.y - target.y < 149 && Math.abs(o.x - target.x) < 122) c.globalAlpha = .39;
            if (o.kind === 'oak') {
                if (Math.abs(o.x - target.x) < 56 && o.y >= target.y && o.y - target.y < 116) c.globalAlpha = .45;
                oak(c, x, y, reduced ? 0 : t);
            } else if (o.kind === 'rabbit') fauna(c, x, y, reduced ? 0 : t);
            else if (o.kind === 'stop') drawStop(o.id, x, y, t);
            else if (o.kind === 'pet') drawPet(x, y, t);
            else if (o.kind === 'player') avatar(c, x, y, o.id === role ? {
                ...skin(),
                walking,
                pose,
                face,
                back
            } : other, reduced ? 200 : t);
            else if (o.kind === 'furniture') {
                furniture(c, x, y, o.id, room.items[o.id].dir);
                if (editing && o.id === selected) {
                    c.strokeStyle = '#fffac9';
                    c.lineWidth = 2;
                    c.strokeRect(x - 25, y - 58, 50, 67);
                }
            } else paint(c, o.kind, x, y, reduced ? 0 : t, o.id);
            c.globalAlpha = 1;
        }
        if (dark) {
            c.fillStyle = inside ? '#20214433' : '#121d5077';
            c.fillRect(0, 0, cv.width, cv.height);
            for (const o of objects)if (o.kind === 'lamp' || o.kind === 'stop' || o.kind === 'player' || o.kind === 'cabin' || o.kind === 'flower' || o.kind === 'furniture' && o.id === 6) {
                const x = o.x + ox, y = o.y + oy - 23, r = o.kind === 'flower' ? 22 : 85;
                const g = c.createRadialGradient(x, y, 2, x, y, r);
                g.addColorStop(0, o.kind === 'stop' || o.kind === 'player' ? '#ffdf7933' : '#ffdf7999');
                g.addColorStop(1, '#ffbd5200');
                c.fillStyle = g;
                c.fillRect(x - r, y - r, r * 2, r * 2);
            }
        }
        if (!editing && !photoMode) {
            const bubble = (p, line)=>{
                if (!line) return;
                c.font = 'bold 12px sans-serif';
                c.textAlign = 'center';
                const w = Math.min(cv.width - 12, c.measureText(line).width + 16);
                const x = clamp(p.x + ox, w / 2 + 4, cv.width - w / 2 - 4), y = Math.max(23, p.y + oy - 72);
                c.fillStyle = '#143631ee';
                c.fillRect(x - w / 2, y - 15, w, 22);
                c.fillStyle = '#fff4cc';
                c.fillText(line, x, y, Math.max(1, w - 10));
                c.textAlign = 'start';
            };
            if (together() && typeof other.spoken === 'string') bubble({
                ...project(pt(other.sx, other.sy)),
                y: project(pt(other.sx, other.sy)).y - 25
            }, other.spoken.slice(0, 42));
            if (Date.now() < spokenUntil) bubble(target, spoken);
        }
        if (!inside && !light && !dark && [
            7,
            8,
            18,
            19
        ].includes(chileHour)) {
            const sky = c.createLinearGradient(0, 0, cv.width, cv.height);
            sky.addColorStop(0, '#ffb75c55');
            sky.addColorStop(1, '#ac507b1f');
            c.fillStyle = sky;
            c.fillRect(0, 0, cv.width, cv.height);
        }
        if (!inside && weather) {
            c.fillStyle = weather === 1 ? '#445b7930' : '#bfddf449';
            c.fillRect(0, 0, cv.width, cv.height);
            if (!reduced) for(let j = 0; j < (quality === 0 ? 38 : 125); j++){
                const x = (j * 137 + t * .017) % cv.width, y = (j * 71 + t * (weather === 1 ? .32 : .051)) % cv.height;
                c.fillStyle = weather === 1 ? '#dbeefe95' : '#fffdf6db';
                c.fillRect(Math.floor(x), Math.floor(y), weather === 1 ? 1 : 3, weather === 1 ? 10 : 3);
            }
        }
        if ((fest || event40) && !reduced && quality > 0) {
            for(let j = 0; j < 28; j++){
                c.fillStyle = j % 2 ? '#fddb86' : '#9dffbc';
                c.fillRect((j * 73 + t * .012) % cv.width, (j * 83 + Math.sin(t / 640 + j) * 7) % cv.height, 2, 2);
            }
        }
        if (!inside && !reduced && quality > 0 && !weather) {
            for(let i = 0; i < (quality === 1 ? 14 : 32); i++){
                c.fillStyle = dark ? '#ffe586aa' : '#ffefd888';
                c.fillRect(Math.floor((i * 163 + t * .012 + ox * .25 + 2000) % cv.width), Math.floor((i * 67 + Math.sin(i + t * .001) * 12 + oy * .25 + 1000) % cv.height), 2, 2);
            }
        }
        if (party && playing && !reduced && quality > 0) {
            const hue = Math.floor(t / 50) % 360;
            const glow = c.createRadialGradient(target.x + ox, target.y + oy, 4, target.x + ox, target.y + oy, 180);
            glow.addColorStop(0, 'hsla(' + hue + ',75%,65%,' + (.07 + musicPower * .23) + ')');
            glow.addColorStop(1, 'transparent');
            c.fillStyle = glow;
            c.fillRect(0, 0, cv.width, cv.height);
        }
        if (!reduced && transitionAt > 0 && t >= transitionAt && t - transitionAt < 380) {
            c.globalAlpha = .68 * (1 - (t - transitionAt) / 380);
            c.fillStyle = '#142e28';
            c.fillRect(0, 0, cv.width, cv.height);
            c.globalAlpha = 1;
        }
        const got = flowers.filter((_, i)=>save.flowers & 1 << i).length;
        const place = nearby(), now = Date.now();
        const text = place >= 0 ? place === 0 && fishAt ? now < fishAt ? 'Espera…' : '¡Recoge!' : place === 1 && journal.crop ? now >= journal.crop ? 'Cosechar' : 'Ver huerto' : place === 4 && room.pet ? 'Acariciar' : place === 5 && journal.scarf ? 'Puesto' : stops[place].verb : inside ? closest() >= 0 ? [
            'Radio 28 FM',
            'Descansar',
            'Cocinar',
            'Sentarse',
            'Regar',
            'Servir',
            'Luz',
            'Leer'
        ][closest()] : 'Saludar' : near() >= 0 ? 'Recoger flor' : left() >= 0 ? 'Buscar flores' : dist(player, porch) > 1.4 ? 'Volver al jardín' : save.decor.some(Boolean) ? 'Decorar' : 'Plantar flores';
        if (text !== lastText) {
            act.textContent = text;
            lastText = text;
        }
        if (t > manualUntil) {
            const label = fishAt ? now < fishAt ? 'Atento al anzuelo…' : '¡Picó! Pulsa recoger' : place >= 0 ? stops[place].title + ' · ' + (place === 5 ? 'Bufanda · 8 monedas' : journal.coins + ' monedas') : inside ? 'Toca un mueble para usarlo' : got < 3 ? 'Flores del valle · ' + got + ' / 3' : save.decor.some(Boolean) ? 'Jardín en flor' : 'Planta las flores junto a la cabaña';
            if (msg.textContent !== label) msg.textContent = label;
        }
        count++;
        if (t - startFPS > 1000) {
            fps = Math.round(count * 1000 / (t - startFPS));
            count = 0;
            startFPS = t;
        }
        const status = showPerf ? fps + ' FPS · ' + (game ? 'Phaser' : 'Canvas') : other ? other.inside === inside ? 'Juntos ♥' : other.inside ? 'En la cabaña' : 'En el valle' : 'Nuestro Mundo · 4.0';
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
                target: 144,
                forceSetTimeOut: false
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
