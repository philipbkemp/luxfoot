async function init() {
    await Promise.all([
        loadMeta(),
        loadSeason()
    ]);
    unload();
}

async function loadSeason() {

}

init();