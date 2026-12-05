const express = require('express');
const cors = require('cors');
const { spawn } = require('child_process');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'docs')));

// সার্ভার 24/7 জাগিয়ে রাখার জন্য হেলথ চেক রুট
app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

app.post('/api/analyze', (req, res) => {
    const { locations, roads, startId } = req.body;

    let input = `${locations.length}\n`;
    locations.forEach(loc => {
        const safeName = loc.name.trim().replace(/\s+/g, '_');
        input += `${loc.id} ${loc.type} ${safeName}\n`;
    });

    input += `${roads.length}\n`;
    roads.forEach(r => {
        input += `${r.u} ${r.v} ${r.status}\n`;
    });

    input += `${startId}\n`;

    const exeName = process.platform === 'win32' ? 'shelterpath.exe' : './shelterpath';
    const exePath = path.join(__dirname, exeName);

    const startTime = process.hrtime.bigint();
    const cpp = spawn(exePath);

    let stdout = '';
    let stderr = '';

    cpp.stdout.on('data', (data) => { stdout += data.toString(); });
    cpp.stderr.on('data', (data) => { stderr += data.toString(); });

    cpp.on('error', (err) => {
        if (!res.headersSent) {
            res.status(500).json({ error: 'C++ binary not found!', details: err.message });
        }
    });

    cpp.on('close', () => {
        if (res.headersSent) return;

        const endTime = process.hrtime.bigint();
        const executionTimeMs = Number(endTime - startTime) / 1e6;

        const result = {
            startingVillage: '',
            nearestShelter: null,
            roadSegments: null,
            route: [],
            bfsMessage: '',
            components: [],
            connectedVillages: [],
            isolatedVillages: [],
            executionTimeMs: executionTimeMs.toFixed(2),
            rawOutput: stdout
        };

        const lines = stdout.split(/\r?\n/);
        for (const line of lines) {
            if (line.startsWith('Starting Village:')) {
                result.startingVillage = line.split(':')[1].trim();
            } else if (line.startsWith('Nearest Shelter:')) {
                result.nearestShelter = line.split(':')[1].trim();
            } else if (line.startsWith('Road Segments:')) {
                result.roadSegments = parseInt(line.split(':')[1].trim(), 10);
            } else if (line.startsWith('Evacuation Route:')) {
                result.route = line.split(':')[1].trim().split('->').map(s => s.trim());
            } else if (line.includes('No shelter reachable') || line.includes('already an Emergency Shelter') || line.includes('Invalid starting')) {
                result.bfsMessage = line.trim();
            } else if (line.startsWith('Component ')) {
                const match = line.match(/^Component\s+(\d+)\s+\((.+?)\):\s*(.*)$/);
                if (match) {
                    result.components.push({
                        id: parseInt(match[1], 10),
                        status: match[2],
                        nodes: match[3].trim().split(/\s+/).filter(Boolean)
                    });
                }
            } else if (line.startsWith('Shelter-Connected Villages:')) {
                const val = line.split(':')[1].trim();
                result.connectedVillages = val === 'None' ? [] : val.split(/\s+/).filter(Boolean);
            } else if (line.startsWith('Isolated Villages:')) {
                const val = line.split(':')[1].trim();
                result.isolatedVillages = val === 'None' ? [] : val.split(/\s+/).filter(Boolean);
            }
        }

        res.json(result);
    });

    cpp.stdin.write(input);
    cpp.stdin.end();
});

app.listen(PORT, () => {
    console.log(`ShelterPath Server running on port ${PORT}`);
});