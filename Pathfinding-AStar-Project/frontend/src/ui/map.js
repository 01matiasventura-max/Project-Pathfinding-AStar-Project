import L from "leaflet";
import "leaflet/dist/leaflet.css";

export function createMap({ onMapClick }) {
    const map = L.map("map").setView([-17.7833, -63.1821], 13); // Santa Cruz

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    map.on("click", (e) => onMapClick?.(e.latlng));

    return map;
}

export function addMarker(map, latlng, label) {
    const marker = L.marker(latlng).addTo(map);
    marker.bindPopup(label);
    return marker;
}

export function removeLayer(map, layer) {
    if (layer && map.hasLayer(layer)) map.removeLayer(layer);
}

/** ✅ Crea un "layer group" para poder limpiar todo junto */
export function createLayerGroup(map) {
    const group = L.layerGroup().addTo(map);
    return group;
}

/** ✅ Dibuja una polilínea a partir de una lista de coordenadas [{lat, lon}] */
export function drawPolyline(group, coords, options = {}) {
    if (!coords || coords.length < 2) return null;

    const latlngs = coords.map((p) => [p.lat, p.lon]);
    const line = L.polyline(latlngs, options).addTo(group);
    return line;
}

/** ✅ Dibuja un tramo (u->v) como línea */
export function drawEdgeSegment(group, a, b, options = {}) {
    if (!a || !b) return null;
    const line = L.polyline(
        [
            [a.lat, a.lon],
            [b.lat, b.lon],
        ],
        options
    ).addTo(group);
    return line;
}

/** ✅ Ajusta el zoom para ver toda la ruta */
export function fitToPolyline(map, polyline) {
    if (!polyline) return;
    map.fitBounds(polyline.getBounds(), { padding: [30, 30] });
}

