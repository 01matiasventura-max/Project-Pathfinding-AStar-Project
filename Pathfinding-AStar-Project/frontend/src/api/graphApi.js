const BASE_URL = "http://127.0.0.1:8000";

export async function fetchGraph({ lat, lon, radius = 1000, network = "drive" }) {
    const url = `${BASE_URL}/api/graph?lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lon)}&radius=${encodeURIComponent(radius)}&network=${encodeURIComponent(network)}`;

    const res = await fetch(url);

    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Backend error ${res.status}: ${text}`);
    }

    return await res.json();
}
