export function bindControls() {
    const algoSelect = document.getElementById("algoSelect");
    const radiusInput = document.getElementById("radiusInput");

    const btnSetStart = document.getElementById("btnSetStart");
    const btnSetEnd = document.getElementById("btnSetEnd");
    const btnLoadGraph = document.getElementById("btnLoadGraph");
    const btnRun = document.getElementById("btnRun");
    const btnClear = document.getElementById("btnClear");

    const status = document.getElementById("status");
    const progressSlider = document.getElementById("progressSlider");

    // Progreso (debes tener estos IDs en index.html)
    const progressBar = document.getElementById("progressBar");
    const progressText = document.getElementById("progressText");

    const state = {
        mode: null, // "start" | "end" | null
    };

    function setProgress(percent, detailText = "") {
        const p = Math.max(0, Math.min(100, Number(percent) || 0));
        if (progressSlider) progressSlider.value = String(p);
        if (progressBar) progressBar.value = p;
        if (progressText) progressText.textContent = detailText || `${p.toFixed(0)}%`;
    }

    function setStatus(msg) {
        if (status) status.textContent = msg;
    }

    function resetProgress() {
        if (progressBar) progressBar.value = 0;
        if (progressSlider) progressSlider.value = 0;
        if (progressText) progressText.textContent = "0%";
    }

    function onScrub(fn) {
        if (!progressSlider) return;
        // live updates while dragging
        progressSlider.addEventListener('input', (e) => {
            const v = Number(e.target.value || 0);
            fn(Math.max(0, Math.min(100, v)));
        });
        progressSlider.addEventListener('change', (e) => {
            const v = Number(e.target.value || 0);
            fn(Math.max(0, Math.min(100, v)));
        });
    }

    // --- botones START/END ---
    btnSetStart?.addEventListener("click", () => {
        state.mode = "start";
        setStatus("Modo: poner START. Haz clic en el mapa.");
    });

    btnSetEnd?.addEventListener("click", () => {
        state.mode = "end";
        setStatus("Modo: poner END. Haz clic en el mapa.");
    });

    // --- getters ---
    function getAlgorithm() {
        // normalizamos a mayúsculas: "BFS" | "DFS" | "ASTAR"
        return (algoSelect?.value || "astar").toString().toUpperCase();
    }

    function getRadius() {
        const val = Number(radiusInput?.value || 1000);
        return Number.isFinite(val) ? val : 1000;
    }

    function getMode() {
        return state.mode;
    }

    function clearMode() {
        state.mode = null;
    }

    // --- events ---
    function onLoadGraph(fn) {
        btnLoadGraph?.addEventListener("click", fn);
    }

    function onRun(fn) {
        if (!btnRun) {
            console.warn('Falta el botón con id="btnRun" en el HTML');
            return;
        }
        btnRun.addEventListener("click", fn);
    }

    function onClear(fn) {
        btnClear?.addEventListener("click", fn);
    }

    return {
        getAlgorithm,
        getRadius,
        onLoadGraph,
        onRun,
        onClear,
        setStatus,
        getMode,
        clearMode,

        // ✅ nuevo: progreso
        setProgress,
        resetProgress,
        onScrub,
    };
}
