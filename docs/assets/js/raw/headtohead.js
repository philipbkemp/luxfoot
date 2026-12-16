async function init() {
    await Promise.all([
        loadMeta(),
        loadHeadToHead()
    ]);
    unload();
}

async function loadHeadToHead() {

}

init();