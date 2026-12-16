async function init() {
    await Promise.all([
        loadMeta(),
        loadPlayers()
    ]);
    unload();
}

async function loadPlayers() {

}

init();