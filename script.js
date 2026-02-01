/**
 * Pair Palette
 * 
 * Absolute Black: #000000
 * Ultraviolet: #AC58E9
 * 
 * Cashmere: #F4EDE3
 * Royal Garnet: #90353D
 * 
 * Coast: #D4A964
 * Noel Royale: #3E0F2F
 * 
 * Evergreen: #1F3A34
 * Frosted Snow: #F4F8F9
 */

let animes = [];

const animesDiv = document.getElementById("animes");
const input = document.getElementById("animeInput");
const storageKey = "animes";

function loadAnimes() {
    const oldAnimes = localStorage.getItem(storageKey);
    if (oldAnimes) animes = JSON.parse(oldAnimes);

    renderItems();
}

function renderItems() {
    animesDiv.innerHTML = "";

    for (const [idx, anime] of Object.entries(animes)) {

        const container = document.createElement("div");
        container.style.marginTop = "10px";

        const text = document.createElement("p");
        text.textContent = anime;
        text.style.display = "inline";
        text.style.margin = "10px";

        const rmvbtn = document.createElement("button");
        rmvbtn.textContent = "remove"
        rmvbtn.style.fontSize = "0.8rem"
        rmvbtn.style.backgroundColor = "#09382f"
        rmvbtn.style.color = "gray"
        rmvbtn.onclick = () => removeAnime(idx);

        container.appendChild(rmvbtn);
        container.appendChild(text);

        animesDiv.appendChild(container);
    }
}

function saveAnimes() {
    localStorage.setItem(storageKey, JSON.stringify(animes));
}

function addAnime() {
    const value = input.value;

    if (!value) {
        alert("You cannot add an empty item");
        return;
    }

    animes.push(value);
    renderItems();
    input.value = "";
    saveAnimes();
}

function removeAnime(idx) {
    animes.splice(idx, 1);
    renderItems();
    saveAnimes();
}

document.addEventListener("DOMContentLoaded", loadAnimes);
