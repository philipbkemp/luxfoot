async function init() {
    await Promise.all([
        loadMeta(),
        loadSeasons()
    ]);
    unload();
}

async function loadSeasons() {

}

init();