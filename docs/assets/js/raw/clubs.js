async function init() {
    await Promise.all([
        loadMeta(),
        loadClubs()
    ]);
    unload();
}

async function loadClubs() {

}

init();