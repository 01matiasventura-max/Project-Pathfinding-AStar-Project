export function dfs(adj, startId, goalId) {
    const stack = [startId];
    const visited = new Set();
    const parent = new Map();
    const visitedOrder = [];

    while (stack.length > 0) {
        const cur = stack.pop();
        if (visited.has(cur)) continue;

        visited.add(cur);
        visitedOrder.push(cur);

        if (cur === goalId) break;

        const neighbors = adj.get(cur) || [];
        for (let i = neighbors.length - 1; i >= 0; i--) {
            const to = neighbors[i].to;
            if (!visited.has(to)) {
                if (!parent.has(to)) parent.set(to, cur);
                stack.push(to);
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
