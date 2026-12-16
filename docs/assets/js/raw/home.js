async function init() {
    await Promise.all([
        loadMeta(),
        loadHome()
    ]);
    unload();
}

async function loadHome() {

}

init();