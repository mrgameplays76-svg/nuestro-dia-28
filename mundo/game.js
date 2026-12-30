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
function cabinArt(c, r, ox, oy, editing) {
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
        wall(.5, 0, 6, 84, walls[b]);
        for(let i = 0; i < 12; i++)wall(.5 + i * .5, 0, .03, 84, '#162f2f35');
        wall(.5, 0, 6, 7, '#643e2d');
        wall(.5, 80, 6, 6, '#dda069');
        for (const x of [
            .5,
            6.34
        ])wall(x, 0, .16, 83, '#834a34');
        wall(2, 23, 2, 48, '#543934');
        wall(2.1, 27, 1.8, 40, '#a4d8da');
        wall(2.1, 27, 1.8, 16, '#72945f');
        wall(2.95, 27, .1, 40, '#fff0ce');
        wall(2.1, 46, 1.8, 3, '#fff0ce');
        wall(1.87, 20, 2.24, 5, '#dfa361');
        for(let i = 0; i < 9; i++)wall(.9 + .6 * i, 72 - Math.sin(i * .8) * 4, .1, 4, i % 2 ? '#ffde91' : '#ffbb89');
    }
    for(let x = 1; x <= 6; x++)for(let y = 1; y <= 6; y++)tile(x - .5, y - .5, 1.01, 1.01, 0, floor[(x + y) % 2]);
    tile(2.45, 2.55, 2.7, 2.9, 1, '#974c43');
    tile(2.54, 2.64, 2.52, 2.72, 1, '#f7c990');
    tile(2.62, 2.72, 2.36, 2.56, 1, '#a95c48');
    for(let j = 0; j < 5; j++)tile(2.75 + j * .44, 3.9, .21, .21, 1, '#f7c990');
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
    const step = v.walking ? Math.sin(t / 95) : 0, sleep = v.pose === 1, sit = v.pose === 2;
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
    if (v.hat) {
        r(-11, -50, 22, 6, coat);
        r(-13, -45, 29, 4, '#ffe0a3');
    }
    if (v.pose === 3) {
        r(-5, -62, 12, 5, '#ff7881');
        r(-2, -57, 6, 4, '#ff7881');
    }
    c.restore();
}
export { layout, valid, newer };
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
    let inside = false, room = layout(), selected = -1, editing = false, goal = -1, face = 1, back = false, walking = false, pose = 0, until = 0, coat = 0, hair = 0, hat = true, long = false;
    let quality = 1, light = 0, cap = 60, nextFrame = 0, prevPad = false, sequence = 0, prior = false;
    let weather = 0, meal = false;
    const night = ()=>light === 2 || light === 0 && [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            20,
            21,
            22,
            23
        ].includes(Number(new Date().toLocaleString('en-GB', {
            timeZone: 'America/Santiago',
            hour: '2-digit',
            hourCycle: 'h23'
        })));
    let dark = night();
    const skin = ()=>({
            coat,
            hair,
            hat,
            long
        });
    function walkable(x, y) {
        return !inside ? free(x, y) : x >= 1 && x <= 6 && y >= 1 && y <= 6 && !room.items.some((f)=>f.x === x && f.y === y);
    }
    function updateRoom(v) {
        if (!newer(v, room)) return;
        room = v;
        if (inside) {
            route = [];
            goal = -1;
            if (!walkable(Math.round(player.x), Math.round(player.y))) player = {
                ...spawn
            };
        }
        dirty = true;
        persist();
    }
    function change(f) {
        const next = structuredClone(room);
        f(next);
        if (!valid(next) || next.items.some((o)=>o.x === Math.round(player.x) && o.y === Math.round(player.y) || other?.inside && o.x === Math.round(other.x) && o.y === Math.round(other.y))) {
            by('warning').textContent = 'Deja libre el paso y la salida';
            return;
        }
        by('warning').textContent = '';
        next.rev = room.rev + 1;
        next.author = role;
        room = next;
        persist();
        send('layout', room);
        dirty = true;
    }
    function stamp() {
        send('position', {
            ...player,
            ...skin(),
            inside,
            face,
            back,
            pose,
            walking,
            seq: ++sequence,
            session
        });
    }
    function enter(on) {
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
        by('place').textContent = inside ? 'La cabaña' : 'San Fabián';
        by('door').textContent = inside ? 'Valle' : 'Cabaña';
        by('maker').hidden = !editing;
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
        by('quality').textContent = [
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
        by('picked').textContent = selected < 0 ? 'Selecciona un mueble' : labels[selected] + ' · toca el piso';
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
        if (i === 2) {
            meal = true;
            persist();
            say('¡Desayuno listo! Llévalo a la mesa.');
            return;
        }
        if (i === 5) {
            say(meal ? 'Desayuno servido para dos ♥' : 'Prepara el desayuno en la cocina');
            meal = false;
            persist();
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
        const x = Math.round(p.x), y = Math.round(p.y), hit = room.items.findIndex((f)=>f.x === x && f.y === y);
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
        }
    });
    bind('roomEdit', ()=>toggleEdit(true));
    bind('decorBtn', ()=>toggleEdit(true));
    bind('done', ()=>toggleEdit(false));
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
        quality = (quality + 1) % 3;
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
            room,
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
        room = valid(v2.room) ? v2.room : layout();
        if (newer(v?.peer, room)) room = v.peer;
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
        quality = [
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
        say('Toca el suelo o usa las flechas para caminar');
    }
    addEventListener('message', (e)=>{
        if (!embedded || e.origin !== location.origin || e.source !== parent) return;
        const { valley, value } = e.data || {};
        if (valley === 'init') init(value);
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
                if (joined) send('layout', room);
            }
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
        goal = -1;
        pose = 0;
        route = path(from, target, walkable);
        if (dist(from, player) > .02) route.unshift(from);
        dirty = true;
    }
    const left = ()=>flowers.findIndex((_, i)=>!(save.flowers & 1 << i));
    const near = ()=>flowers.findIndex((f, i)=>!(save.flowers & 1 << i) && dist(f, player) < 1.15);
    function action() {
        if (!ready || editing) return;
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
            if (editing) toggleEdit(false);
            else if (menu.hidden) by('home').click();
            else settings(false);
            return;
        }
        if (!menu.hidden || editing) return;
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
            const p = inverse(pt(cam.x + (e.clientX - innerWidth / 2) * cv.width / innerWidth, cam.y + (e.clientY - middle()) * cv.height / innerHeight));
            if (inside) {
                roomTap(p);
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
        if (t < nextFrame - 1) return;
        const pace = 1000 / (quality === 0 ? 30 : cap);
        nextFrame = Math.max(nextFrame + pace, t + pace * .45);
        const dt = clamp((t - t0) / 1000, 0, .05);
        t0 = t;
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
        const prevX = player.x, prevY = player.y;
        const speed = (keys.has('shift') || pad?.buttons[1]?.pressed || Math.hypot(drag?.u || 0, drag?.v || 0) > 90 ? 6 : 3.5) * dt;
        walking = false;
        if (editing) {
            dx = 0;
            dy = 0;
        }
        if ((dx || dy) && menu.hidden) {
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
                if (!route.length) persist();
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
        if (t > until) pose = 0;
        if (!route.length && goal >= 0) {
            const g = goal;
            goal = -1;
            if (g === 10 && dist(player, porch) < 1.4) enter(true);
            else if (g < 8) use(g);
        }
        if (other && t - other.at > 6500) other = null;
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
        if (!dirty && !walking && !other && dist(cam, focus) < .25 && !showPerf && t - lastFrame < 100) return;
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
            cabinArt(c, room, ox, oy, editing);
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
        if (other && !!other.inside === inside) {
            const visitor = project(pt(other.sx, other.sy));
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
            if (!inside && quality > 0 && o.kind === 'pine') {
                c.fillStyle = dark ? '#0c223136' : '#34513733';
                c.beginPath();
                c.ellipse(x + 17, y + 3, 34, 9, .26, 0, 7);
                c.fill();
            }
            if (o.kind === 'pine' && Math.abs(o.x - target.x) < 31 && o.y > target.y && o.y - target.y < 110) c.globalAlpha = .42;
            if (o.kind === 'cabin' && o.y > target.y && o.y - target.y < 149 && Math.abs(o.x - target.x) < 122) c.globalAlpha = .39;
            if (o.kind === 'player') avatar(c, x, y, o.id === role ? {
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
            c.fillStyle = inside ? '#20214433' : '#121d50a6';
            c.fillRect(0, 0, cv.width, cv.height);
            for (const o of objects)if (o.kind === 'lamp' || o.kind === 'cabin' || o.kind === 'flower' || o.kind === 'furniture' && o.id === 6) {
                const x = o.x + ox, y = o.y + oy - 23, r = o.kind === 'flower' ? 22 : 85;
                const g = c.createRadialGradient(x, y, 2, x, y, r);
                g.addColorStop(0, '#ffdf7999');
                g.addColorStop(1, '#ffbd5200');
                c.fillStyle = g;
                c.fillRect(x - r, y - r, r * 2, r * 2);
            }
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
        if (!inside && !reduced && quality > 0 && !weather) {
            for(let i = 0; i < (quality === 1 ? 14 : 32); i++){
                c.fillStyle = dark ? '#ffe586aa' : '#ffefd888';
                c.fillRect(Math.floor((i * 163 + t * .012 + ox * .25 + 2000) % cv.width), Math.floor((i * 67 + Math.sin(i + t * .001) * 12 + oy * .25 + 1000) % cv.height), 2, 2);
            }
        }
        const got = flowers.filter((_, i)=>save.flowers & 1 << i).length;
        const text = inside ? closest() >= 0 ? [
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
            const label = inside ? 'Toca un mueble para usarlo' : got < 3 ? 'Flores del valle · ' + got + ' / 3' : save.decor.some(Boolean) ? 'Jardín en flor' : 'Planta las flores junto a la cabaña';
            if (msg.textContent !== label) msg.textContent = label;
        }
        count++;
        if (t - startFPS > 1000) {
            fps = Math.round(count * 1000 / (t - startFPS));
            count = 0;
            startFPS = t;
        }
        const status = showPerf ? fps + ' FPS · ' + (game ? 'Phaser' : 'Canvas') : other ? other.inside === inside ? 'Juntos ♥' : other.inside ? 'En la cabaña' : 'En el valle' : 'Nuestro Mundo · 2.0';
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
