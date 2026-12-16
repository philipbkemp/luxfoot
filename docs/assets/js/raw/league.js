async function init() {
    await Promise.all([
        loadMeta(),
        loadLeague()
    ]);
    unload();
}

async function loadLeague() {

}

init();