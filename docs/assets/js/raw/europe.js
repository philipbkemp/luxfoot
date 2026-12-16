async function init() {
    await Promise.all([
        loadMeta(),
        loadEurope()
    ]);
    unload();
}

async function loadEurope() {

}

init();