export function buildAdjacency(graphData) {
    // nodesMap: id -> {id, lat, lon}
    const nodesMap = new Map();
    for (const n of graphData.nodes) nodesMap.set(n.id, n);

    // adj: id -> [{to, weight}]
    const adj = new Map();
    for (const n of graphData.nodes) adj.set(n.id, []);

    for (const e of graphData.edges) {
        if (!adj.has(e.from)) adj.set(e.from, []);
        adj.get(e.from).push({ to: e.to, weight: e.weight });
    }

    return { nodesMap, adj };
}
