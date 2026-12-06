# 🌊 ShelterPath: Flood Evacuation Planner

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-14b8a6?style=for-the-badge&logo=github)](https://tuhin1-max.github.io/ShelterPath/)
[![Backend](https://img.shields.io/badge/Backend-C%2B%2B%20%2B%20Node.js-0ea5e9?style=for-the-badge&logo=cplusplus)](https://shelterpath.onrender.com/health)
[![Docker](https://img.shields.io/badge/Deployed%20With-Docker%20%26%20Render-2496ED?style=for-the-badge&logo=docker)](https://render.com)

**ShelterPath** is a real-time, interactive **Flood Evacuation Planning System** powered by a live **C++ Graph Algorithm Engine (BFS & DFS)**. Built around a real-world map of Sunamganj, Bangladesh, it helps emergency responders and residents find the shortest safe route to the nearest flood shelter and instantly detect isolated (trapped) villages when floodwater blocks roads.

🔗 **Live Website:** [https://tuhin1-max.github.io/ShelterPath/](https://tuhin1-max.github.io/ShelterPath/)

---

## ✨ Key Features

- **🛣️ Nearest Shelter Routing (BFS):** Finds the shortest evacuation path (minimum road segments) from any selected village to the nearest reachable shelter using Breadth-First Search.
- **🚨 Isolated Village Detection (DFS):** Uses Depth-First Search to group the road network into connected components and flags trapped villages that have no access to any shelter.
- **🗺️ Interactive Real-Map UI:** Built with **Leaflet.js**, featuring **Real Street Map (CartoDB Voyager)**, **Satellite View**, and **Dark Mode** layers.
- **⚡ 1-Click Flood Simulation:** Click any road on the map to block (flood) or reopen it and watch the C++ backend recalculate routes in real time.
- **🛠️ Full Map Editor:** Dynamically **Add Villages**, **Add Shelters**, **Connect New Roads**, or **Delete Nodes** directly on the map.
- **📊 Live C++ Console Output:** Displays the exact raw stdout output and execution time (in milliseconds) returned by the compiled C++ binary.
- **🌐 Bilingual Interactive Guide (EN / বাংলা):** Includes a first-time Welcome Modal and a step-by-step interactive spotlight tour in both English and Bangla.
- **📱 Mobile Responsive:** Clean side-by-side layout on desktops and vertical map-first layout on mobile devices.

---

## 🧠 Algorithms & Complexity

| Algorithm / Operation | Purpose | Time Complexity | Space Complexity |
| :--- | :--- | :---: | :---: |
| **BFS (Breadth-First Search)** | Shortest path to the nearest reachable shelter | $O(V + E)$ | $O(V + E)$ |
| **DFS (Depth-First Search)** | Connected components & isolated village detection | $O(V + E)$ | $O(V + E)$ |
| **Route Reconstruction** | Traces the `parent[]` array back to the source village | $O(V)$ | $O(V)$ |

*Where $V$ = total locations (villages + shelters) and $E$ = total operational (open) roads.*

---

## 🛠️ Tech Stack & Architecture

- **Core Algorithm Engine:** C++ (`shelterpath.cpp`)
- **Backend API:** Node.js, Express.js, CORS (`server.js`) — spawns the compiled C++ binary and parses stdout into JSON.
- **Frontend UI:** HTML5, Tailwind CSS, Vanilla JavaScript, Leaflet.js (`docs/`).
- **Deployment:**
  - **Frontend:** GitHub Pages (served from `/docs`)
  - **Backend:** Render (Dockerized Linux container compiling `g++ shelterpath.cpp -o shelterpath`)

---

## 📂 Project Structure

```text
ShelterPath-Web/
├── docs/                   # Frontend (GitHub Pages)
│   ├── index.html          # Main UI & Modals
│   ├── style.css           # Custom map & tour styles
│   ├── app.js              # Map logic, editor & C++ API integration
│   └── tour.js             # Bilingual (EN/BN) interactive guide
├── shelterpath.cpp         # Core C++ BFS & DFS engine
├── server.js               # Node.js Express API bridge
├── Dockerfile              # Docker config for Render deployment
├── package.json            # Node dependencies
└── .gitignore              # Git ignore rules
```

---

## 🚀 Run Locally

### Prerequisites
- **Node.js** (v18 or higher)
- **G++** (MinGW on Windows or `g++` on Linux/macOS)

### Steps
1. **Clone the repository:**
   ```bash
   git clone https://github.com/tuhin1-max/ShelterPath.git
   cd ShelterPath
   ```

2. **Install Node.js dependencies:**
   ```bash
   npm install
   ```

3. **Compile the C++ engine:**
   - **Windows:**
     ```bash
     g++ shelterpath.cpp -o shelterpath.exe
     ```
   - **Linux / macOS:**
     ```bash
     g++ shelterpath.cpp -o shelterpath
     ```

4. **Start the server:**
   ```bash
   node server.js
   ```
   Open `http://localhost:3000` in your browser. *(Note: To test against the local backend, temporarily change the `fetch` URL in `docs/app.js` to `/api/analyze`.)*

---

## 👨‍🎓 Academic Information

- **Author:** Md. Tuhin Ahammed (`ID: 2567CSE01267`)
- **Course:** Algorithm
- **Submitted To:** Noor Easrib Tiba, Lecturer, Department of CSE, MIU