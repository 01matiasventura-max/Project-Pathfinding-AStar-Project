export function bfs(adj, startId, goalId) {
    const queue = [startId];
    const visited = new Set([startId]);
    const parent = new Map();
    const visitedOrder = [];
    
    while (queue.length > 0) {
        const cur = queue.shift();
        visitedOrder.push(cur);

        if (cur === goalId) break;

        const neighbors = adj.get(cur) || [];
        for (const { to } of neighbors) {
            if (!visited.has(to)) {
                visited.add(to);
                parent.set(to, cur);
                queue.push(to);
            }
        }
    }

    const path = reconstructPath(parent, startId, goalId);
    return { visitedOrder, path, parent };
}

function reconstructPath(parent, startId, goalId) {
    if (startId === goalId) return [startId];
    if (!parent.has(goalId)) return [];

    const path = [];
    let cur = goalId;
    while (cur !== undefined) {
        path.push(cur);
        if (cur === startId) break;
        cur = parent.get(cur);
    }
    path.reverse();
    return path[0] === startId ? path : [];
}
