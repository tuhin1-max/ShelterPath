const map = L.map('map').setView([25.066, 91.398], 13);

const streetMap = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}', {
    attribution: '© Esri',
    maxZoom: 19
});

const satelliteMap = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
    attribution: '© Esri Satellite',
    maxZoom: 19
});

const darkMap = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', {
    attribution: '© Esri',
    maxZoom: 16
});

streetMap.addTo(map);

L.control.layers({
    "Real Street Map": streetMap,
    "Satellite View": satelliteMap,
    "Dark Mode Map": darkMap
}).addTo(map);

let locations = [];
let roads = [];
let startId = 1;
let currentMode = 'select';
let roadStartNode = null;
let layerGroup = L.layerGroup().addTo(map);

const presets = {
    normal: {
        startId: 1,
        locations: [
            { id: 1, type: 'V', name: 'Village_A', lat: 25.072, lng: 91.368 },
            { id: 2, type: 'V', name: 'Village_B', lat: 25.078, lng: 91.385 },
            { id: 3, type: 'V', name: 'Village_C', lat: 25.071, lng: 91.402 },
            { id: 4, type: 'V', name: 'Village_D', lat: 25.052, lng: 91.374 },
            { id: 5, type: 'V', name: 'Village_E', lat: 25.049, lng: 91.394 },
            { id: 6, type: 'V', name: 'Village_F', lat: 25.054, lng: 91.416 },
            { id: 7, type: 'S', name: 'Shelter_A', lat: 25.080, lng: 91.422 },
            { id: 8, type: 'S', name: 'Shelter_B', lat: 25.046, lng: 91.430 }
        ],
        roads: [
            { u: 1, v: 2, status: 1 },
            { u: 2, v: 3, status: 1 },
            { u: 3, v: 7, status: 1 },
            { u: 4, v: 5, status: 1 },
            { u: 5, v: 6, status: 0 },
            { u: 6, v: 8, status: 1 }
        ]
    },
    severe: {
        startId: 1,
        locations: [
            { id: 1, type: 'V', name: 'Rampur', lat: 25.075, lng: 91.365 },
            { id: 2, type: 'V', name: 'Madhupur', lat: 25.074, lng: 91.388 },
            { id: 3, type: 'V', name: 'Char_Para', lat: 25.055, lng: 91.375 },
            { id: 4, type: 'V', name: 'Nodi_Para', lat: 25.050, lng: 91.398 },
            { id: 5, type: 'V', name: 'Modhya_Para', lat: 25.063, lng: 91.412 },
            { id: 6, type: 'S', name: 'High_School', lat: 25.082, lng: 91.418 },
            { id: 7, type: 'S', name: 'Town_Hall', lat: 25.048, lng: 91.428 }
        ],
        roads: [
            { u: 1, v: 2, status: 1 },
            { u: 2, v: 6, status: 0 },
            { u: 2, v: 5, status: 1 },
            { u: 5, v: 6, status: 1 },
            { u: 2, v: 3, status: 0 },
            { u: 3, v: 4, status: 1 },
            { u: 4, v: 7, status: 0 }
        ]
    },
    clear: {
        startId: 1,
        locations: [
            { id: 1, type: 'V', name: 'Village_A', lat: 25.072, lng: 91.368 },
            { id: 2, type: 'V', name: 'Village_B', lat: 25.078, lng: 91.385 },
            { id: 3, type: 'V', name: 'Village_C', lat: 25.071, lng: 91.402 },
            { id: 4, type: 'V', name: 'Village_D', lat: 25.052, lng: 91.374 },
            { id: 5, type: 'V', name: 'Village_E', lat: 25.049, lng: 91.394 },
            { id: 6, type: 'V', name: 'Village_F', lat: 25.054, lng: 91.416 },
            { id: 7, type: 'S', name: 'Shelter_A', lat: 25.080, lng: 91.422 },
            { id: 8, type: 'S', name: 'Shelter_B', lat: 25.046, lng: 91.430 }
        ],
        roads: [
            { u: 1, v: 2, status: 1 },
            { u: 2, v: 3, status: 1 },
            { u: 3, v: 7, status: 1 },
            { u: 4, v: 5, status: 1 },
            { u: 5, v: 6, status: 1 },
            { u: 6, v: 8, status: 1 },
            { u: 2, v: 5, status: 1 }
        ]
    }
};

function setMode(mode) {
    currentMode = mode;
    roadStartNode = null;
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.remove('bg-teal-600', 'bg-red-600', 'text-white');
        btn.classList.add('bg-slate-800');
        btn.classList.add(btn.id === 'mode-delete' ? 'text-red-400' : 'text-slate-300');
    });
    const active = document.getElementById('mode-' + mode);
    active.classList.remove('bg-slate-800', 'text-slate-300', 'text-red-400');
    active.classList.add(mode === 'delete' ? 'bg-red-600' : 'bg-teal-600', 'text-white');
}

function loadPreset(key) {
    const p = JSON.parse(JSON.stringify(presets[key]));
    locations = p.locations;
    roads = p.roads;
    startId = p.startId;
    updateStartDropdown();
    runCppAnalysis();
}

function updateStartDropdown() {
    const sel = document.getElementById('startSelect');
    sel.innerHTML = '';
    locations.filter(l => l.type === 'V').forEach(v => {
        const opt = document.createElement('option');
        opt.value = v.id;
        opt.textContent = `[ID ${v.id}] ${v.name}`;
        if (v.id === Number(startId)) opt.selected = true;
        sel.appendChild(opt);
    });
}

function changeStart(val) {
    startId = Number(val);
    runCppAnalysis();
}

function deleteLocation(id) {
    const target = locations.find(l => l.id === id);
    if (!target) return;

    const villageCount = locations.filter(l => l.type === 'V').length;
    if (target.type === 'V' && villageCount <= 1) {
        alert('At least 1 village is required for BFS!');
        return;
    }

    locations = locations.filter(l => l.id !== id);
    roads = roads.filter(r => r.u !== id && r.v !== id);

    const idMap = {};
    locations.forEach((loc, index) => {
        const newId = index + 1;
        idMap[loc.id] = newId;
        loc.id = newId;
    });

    roads.forEach(r => {
        r.u = idMap[r.u];
        r.v = idMap[r.v];
    });

    if (id === Number(startId)) {
        const firstVillage = locations.find(l => l.type === 'V');
        startId = firstVillage ? firstVillage.id : 1;
    } else {
        startId = idMap[startId];
    }

    updateStartDropdown();
    runCppAnalysis();
}

map.on('click', (e) => {
    if (currentMode === 'village' || currentMode === 'shelter') {
        const type = currentMode === 'village' ? 'V' : 'S';
        const nextId = locations.length + 1;
        const defaultName = (type === 'V' ? 'Village_' : 'Shelter_') + nextId;
        const name = prompt(`Enter ${type === 'V' ? 'Village' : 'Shelter'} name (no spaces):`, defaultName);
        if (!name) return;
        locations.push({
            id: nextId,
            type,
            name: name.trim().replace(/\s+/g, '_'),
            lat: e.latlng.lat,
            lng: e.latlng.lng
        });
        updateStartDropdown();
        runCppAnalysis();
    }
});

async function runCppAnalysis() {
    try {
        const res = await fetch('https://shelterpath.onrender.com/api/analyze', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ locations, roads, startId })
        });
        const data = await res.json();
        if (data.error) {
            alert(data.error);
            return;
        }
        renderUI(data);
        renderMap(data);
    } catch (err) {
        document.getElementById('engineBadge').textContent = 'Server Offline';
    }
}

function renderUI(data) {
    document.getElementById('engineBadge').textContent = `C++ Engine Active • ${data.executionTimeMs} ms`;
    document.getElementById('rawConsole').textContent = data.rawOutput;

    const bfsPanel = document.getElementById('bfsPanel');
    if (data.nearestShelter) {
        const routeHtml = data.route
            .map(n => `<span class="px-2 py-0.5 rounded bg-teal-500/20 border border-teal-500/40 text-teal-300 text-xs font-mono">${n}</span>`)
            .join('<span class="text-slate-500">→</span>');
        bfsPanel.innerHTML = `
            <div class="flex justify-between"><span class="text-slate-400">Nearest Shelter:</span><span class="font-bold text-emerald-400">${data.nearestShelter}</span></div>
            <div class="flex justify-between"><span class="text-slate-400">Road Segments:</span><span class="font-bold text-white">${data.roadSegments}</span></div>
            <div class="pt-1"><div class="text-xs text-slate-400 mb-1.5">Evacuation Route:</div><div class="flex flex-wrap items-center gap-1">${routeHtml}</div></div>
        `;
    } else {
        bfsPanel.innerHTML = `<div class="p-2.5 rounded-lg bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-semibold">${data.bfsMessage || 'No shelter reachable from this village!'}</div>`;
    }

    document.getElementById('safeCount').textContent = data.connectedVillages.length;
    document.getElementById('isoCount').textContent = data.isolatedVillages.length;

    const compPanel = document.getElementById('componentsPanel');
    compPanel.innerHTML = data.components.map(c => {
        const isSafe = c.status.includes('Accessible');
        return `
            <div class="p-2 rounded-lg border ${isSafe ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-red-500/10 border-red-500/30'}">
                <div class="font-bold ${isSafe ? 'text-emerald-400' : 'text-red-400'}">Component ${c.id} (${c.status})</div>
                <div class="text-slate-300 mt-0.5 font-mono text-[11px]">${c.nodes.join(', ')}</div>
            </div>
        `;
    }).join('');
}

function renderMap(data) {
    layerGroup.clearLayers();
    const locById = Object.fromEntries(locations.map(l => [l.id, l]));
    const isolatedSet = new Set(data.isolatedVillages);

    const routeEdges = new Set();
    for (let i = 0; i < data.route.length - 1; i++) {
        const a = data.route[i], b = data.route[i + 1];
        routeEdges.add(`${a}|${b}`);
        routeEdges.add(`${b}|${a}`);
    }

    roads.forEach((r, idx) => {
        const u = locById[r.u], v = locById[r.v];
        if (!u || !v) return;
        const isRoute = r.status === 1 && routeEdges.has(`${u.name}|${v.name}`);

        const line = L.polyline([[u.lat, u.lng], [v.lat, v.lng]], {
            color: r.status === 0 ? '#ef4444' : (isRoute ? '#14b8a6' : '#475569'),
            weight: isRoute ? 6 : 4.5,
            opacity: 0.9,
            dashArray: r.status === 0 ? '8, 8' : null,
            className: isRoute ? 'pulse-route' : ''
        }).addTo(layerGroup);

        line.bindTooltip(`${u.name} ↔ ${v.name}: ${r.status === 1 ? 'OPEN (Click to Flood)' : 'BLOCKED (Click to Open)'}`, { sticky: true });
        line.on('click', (e) => {
            L.DomEvent.stopPropagation(e);
            roads[idx].status = roads[idx].status === 1 ? 0 : 1;
            runCppAnalysis();
        });
    });

    locations.forEach(loc => {
        const isStart = loc.id === Number(startId);
        const isShelter = loc.type === 'S';
        const isIso = isolatedSet.has(loc.name);

        const color = isShelter ? '#10b981' : (isIso ? '#ef4444' : '#0ea5e9');
        const marker = L.circleMarker([loc.lat, loc.lng], {
            radius: isStart ? 12 : 9,
            fillColor: color,
            color: isStart ? '#facc15' : '#0f172a',
            weight: isStart ? 4 : 2.5,
            fillOpacity: 0.95
        }).addTo(layerGroup);

        marker.bindTooltip(loc.name, {
            permanent: true,
            direction: 'top',
            offset: [0, -10],
            className: 'node-label'
        });

        marker.on('click', (e) => {
            L.DomEvent.stopPropagation(e);
            if (currentMode === 'delete') {
                deleteLocation(loc.id);
            } else if (currentMode === 'road') {
                if (!roadStartNode) {
                    roadStartNode = loc.id;
                    marker.setStyle({ color: '#f97316', weight: 4 });
                } else if (roadStartNode !== loc.id) {
                    roads.push({ u: roadStartNode, v: loc.id, status: 1 });
                    roadStartNode = null;
                    runCppAnalysis();
                }
            } else if (loc.type === 'V') {
                startId = loc.id;
                updateStartDropdown();
                runCppAnalysis();
            }
        });
    });
}

loadPreset('normal');