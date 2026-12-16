async function init() {
    await Promise.all([
        loadMeta(),
        loadInt()
    ]);
    unload();
}

async function loadInt() {

}

init();