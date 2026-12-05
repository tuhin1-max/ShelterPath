#include<bits/stdc++.h>
using namespace std;
int n;
vector<vector<int>> adj_list;
class Location{
    public:
        int id;
        char type;      
        string name;
        Location(){

        }
        Location(int id, char type, string name) {
            this->id = id;
            this->type = type;
            this->name = name;
        }
};

bool vis_bfs[10008];
bool vis_dfs[10008];
int level[10008];
int parent[10008];

void printingEvacuationRoute(int src, vector<Location>& locations){ // time complexity: O(V)
    cout << "\nSection A: BFS (Nearest Shelter & Evacuation Route)\n";
    int nearest_shelter = -1;
    int min_dist = INT_MAX;
    for (int i = 1; i <= n; i++){
        if (locations[i].type == 'S' && vis_bfs[i]){
            if (level[i] < min_dist) {
                min_dist = level[i];
                nearest_shelter = i;
            }
        }
    }

    cout << "Starting Village: " << locations[src].name << endl;
    if (nearest_shelter == -1) {
        cout << "No shelter reachable" << endl;
    } 
    else {
        cout << "Nearest Shelter: " << locations[nearest_shelter].name << endl;
        cout << "Road Segments: " << min_dist << endl;
        vector<int> path;
        int curr = nearest_shelter;

        while (curr != -1) {
            path.push_back(curr);
            curr = parent[curr];
        }

        reverse(path.begin(), path.end());

        cout << "Evacuation Route: ";
        bool flag = true;
        for (int x : path) {
            if (!flag) {
                cout << " -> ";
            }
            cout << locations[x].name;
            flag = false;
        }
        cout << endl;
    }
}

void printingConnectivityReport(vector<int>& accessible_villages, vector<int>& isolated_villages, vector<Location>& locations){ // time complexity: O(V)
    cout << "\nShelter-Connected Villages: ";
    if (accessible_villages.empty()) {
        cout << "None";
    } 
    else {
        for (int id : accessible_villages) {
            cout << locations[id].name << " ";
        }
    }
    cout << "\nTotal Connected Villages: " << accessible_villages.size() << endl;

    cout << "\nIsolated Villages: ";
    if (isolated_villages.empty()) {
        cout << "None";
    } 
    else {
        for (int id : isolated_villages) {
            cout << locations[id].name << " ";
        }
    }
    cout << "\nTotal Isolated Villages: " << isolated_villages.size() << endl;
}

void bfs(int src){ // time complexity: O(V + E)
    queue<int>q;
    q.push(src);
    vis_bfs[src] = true;
    level[src] = 0;

    while(!q.empty()){
        int par = q.front();
        q.pop();

        for(int child : adj_list[par]){
            if(!vis_bfs[child]){
                q.push(child);
                vis_bfs[child] = true;
                level[child] = level[par]+1;
                parent[child] = par;
            }
        }
    }

}

void dfs(int src, vector<int>& component){ // time complexity: O(V + E)
    vis_dfs[src] = true;
    component.push_back(src);

    for(int child : adj_list[src]){
        if(vis_dfs[child] == false){
            dfs(child, component);
        }
    }
}

void analyzeConnectivity(vector<Location>& locations) { // time complexity: O(V + E)
    vector<int> accessible_villages;
    vector<int> isolated_villages;
    cout << "\nSection B: DFS (Village Connectivity Analysis)\n";
    int component_count = 0;

    for (int i = 1; i <= n; i++){
        if (!vis_dfs[i]){
            component_count++;
            vector<int> component;
            dfs(i, component); 

            bool is_shelter = false;
            for (int node : component){
                if (locations[node].type == 'S'){
                    is_shelter = true;
                    break;
                }
            }
            cout << "Component " << component_count << " (" << (is_shelter ? "Shelter Accessible" : "Isolated") << "): ";
            for(int node : component) {
                cout << locations[node].name << " ";
            }
            cout << endl;

            for (int node : component){
                if (locations[node].type == 'V'){
                    if (is_shelter){
                        accessible_villages.push_back(node);
                    } 
                    else{
                        isolated_villages.push_back(node);
                    }
                }
            }
        }
    }
    printingConnectivityReport(accessible_villages, isolated_villages, locations);
}

bool isValid(int src, vector<Location>& locations) { // time complexity: O(1)
    if (src < 1 || src > n) {
        cout << "Invalid starting location ID!" << endl;
        return false;
    }
    if (locations[src].type == 'S') {
        cout << locations[src].name << " is already an Emergency Shelter!" << endl;
        return false;
    }
    return true;
}

int main() { // time complexity: O(V + E)
    memset(vis_bfs, false, sizeof(vis_bfs));
    memset(vis_dfs, false, sizeof(vis_dfs));
    memset(level, -1, sizeof(level));
    memset(parent, -1, sizeof(parent));

    cout << "ShelterPath: Flood Evacuation Planner" << endl << endl;

    cout << "Enter total number of locations: ";
    cin >> n;
    adj_list.resize(n + 1);
    vector<Location> locations(n + 1);

    cout << "Enter location details (ID Type[V/S] Name):\n";
    for (int i = 1; i <= n; i++) {
        int id;
        char type;
        string name;
        cin >> id >> type >> name;
        locations[id] = Location(id, type, name);
    }

    int e;
    cout << "\nEnter total number of roads: ";
    cin >> e;

    cout << "Enter road details (Location1 Location2 Status[1=Open, 0=Blocked]):\n";
    while (e--) {
        int a, b, status;
        cin >> a >> b >> status;
        if (status == 1) {
            adj_list[a].push_back(b);
            adj_list[b].push_back(a);
        }
    }

    int src;
    cout << "\nEnter starting village ID for evacuation: ";
    cin >> src;

    if (isValid(src, locations)) {
        bfs(src);
        printingEvacuationRoute(src, locations);
    }

    analyzeConnectivity(locations);

    return 0;
}