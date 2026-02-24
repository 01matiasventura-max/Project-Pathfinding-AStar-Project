import { haversineMeters } from "./haversine.js";

export function astar(nodesMap, adj, startId, goalId) {
    const open = new Set([startId]);
    const cameFrom = new Map();

    const gScore = new Map();
    const fScore = new Map();

    gScore.set(startId, 0);

    const startNode = nodesMap.get(startId);
    const goalNode = nodesMap.get(goalId);
    fScore.set(startId, startNode && goalNode ? haversineMeters(startNode, goalNode) : 0);

    const visitedOrder = [];

    while (open.size > 0) {
        let current = null;
        let bestF = Infinity;

        for (const id of open) {
            const f = fScore.get(id) ?? Infinity;
            if (f < bestF) {
                bestF = f;
                current = id;
            }
        }

        visitedOrder.push(current);

        if (current === goalId) {
            const path = reconstructPath(cameFrom, startId, goalId);
            return { visitedOrder, path, parent: cameFrom };
        }

        open.delete(current);

        const neighbors = adj.get(current) || [];
        for (const { to, weight } of neighbors) {
            const tentativeG = (gScore.get(current) ?? Infinity) + (weight ?? 1);

            if (tentativeG < (gScore.get(to) ?? Infinity)) {
                cameFrom.set(to, current);
                gScore.set(to, tentativeG);

                const toNode = nodesMap.get(to);
                const h = toNode && goalNode ? haversineMeters(toNode, goalNode) : 0;
                fScore.set(to, tentativeG + h);

                open.add(to);
            }
        }
    }

    return { visitedOrder, path: [], parent: cameFrom };
}

function reconstructPath(cameFrom, startId, goalId) {
    const path = [goalId];
    let cur = goalId;

    while (cameFrom.has(cur)) {
        cur = cameFrom.get(cur);
        path.push(cur);
    }

    path.reverse();
    return path[0] === startId ? path : [];
}
