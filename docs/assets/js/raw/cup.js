async function init() {
    await Promise.all([
        loadMeta(),
        loadCup()
    ]);
    unload();
}

async function loadCup() {

}

init();