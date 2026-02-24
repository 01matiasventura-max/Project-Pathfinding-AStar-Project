from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import osmnx as ox

# (Opcional) para mejorar consistencia de logs/caché
ox.settings.use_cache = True
ox.settings.log_console = False

app = FastAPI(title="Pathfinding API", version="1.0.0")

# ✅ CORS: permite que tu frontend (Vite) llame al backend
# Vite normalmente corre en http://localhost:5173
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"status": "ok", "message": "Backend funcionando", "docs": "/docs"}

@app.get("/api/graph")
def get_graph(lat: float, lon: float, radius: int = 1000, network: str = "drive"):
    """
    Devuelve un grafo de calles basado en OpenStreetMap (OSMnx).

    Params:
    - lat, lon: punto central
    - radius: radio en metros (ej: 800, 1000, 1500)
    - network: tipo de red -> "drive", "walk", "bike"

    Response:
    - nodes: [{id, lat, lon}]
    - edges: [{from, to, weight}]   weight = longitud en metros
    """

    # ✅ Validaciones básicas
    if radius < 200 or radius > 5000:
        raise HTTPException(status_code=400, detail="radius debe estar entre 200 y 5000 metros")

    if network not in ("drive", "walk", "bike"):
        raise HTTPException(status_code=400, detail="network debe ser: drive, walk o bike")

    try:
        # Descargar grafo desde OSM
        G = ox.graph_from_point((lat, lon), dist=radius, network_type=network)

        # Convertir a GeoDataFrames (nodos y aristas)
        nodes_gdf, edges_gdf = ox.graph_to_gdfs(G)

        # ✅ Armar NODOS (id + lat/lon)
        nodes = []
        for node_id in nodes_gdf.index:
            geom = nodes_gdf.loc[node_id].geometry
            nodes.append({
                "id": int(node_id),
                "lat": float(geom.y),
                "lon": float(geom.x),
            })

        # ✅ Armar ARISTAS (from -> to con peso)
        # OSMnx/NetworkX: data["length"] casi siempre existe, pero usamos .get por seguridad
        edges = []
        for u, v, data in G.edges(data=True):
            edges.append({
                "from": int(u),
                "to": int(v),
                "weight": float(data.get("length", 1.0)),  # metros
            })

        return {
            "meta": {
                "center": {"lat": lat, "lon": lon},
                "radius": radius,
                "network": network,
                "nodes_count": len(nodes),
                "edges_count": len(edges),
            },
            "nodes": nodes,
            "edges": edges,
        }

    except Exception as e:
        # Si OSMnx falla (internet, zona sin datos, etc.)
        raise HTTPException(status_code=500, detail=f"Error generando grafo: {str(e)}")
