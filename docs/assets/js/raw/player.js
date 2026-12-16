async function init() {
    await Promise.all([
        loadMeta(),
        loadPlayer()
    ]);
    unload();
}

async function loadPlayer() {

}

init();