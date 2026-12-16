async function init() {
    await Promise.all([
        loadMeta(),
        loadClub()
    ]);
    unload();
}

async function loadClub() {

}

init();