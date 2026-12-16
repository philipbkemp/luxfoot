async function loadMeta() {
    const r = await fetch("./data/meta.json");
    const metaData = await r.json();

    const ts = document.getElementById("updated_timestamp");
    if ( ts ) {
        ts.innerText = metaData.updated;
    }

    const cs = document.getElementById("current_season");
    if ( cs ) {
        cs.innerHTML = drawSeason(metaData.currentSeason);
        cs.setAttribute("href",`season.html?s=${metaData.currentSeason}`);
    }
}

function drawSeason(s) {
    return s.replace("-","&mdash;");
}

function unload() {
    setTimeout(()=>{
        document.querySelector("body").classList.remove("loading");
    },1000);

}