function pintar(elemento, color = 'green') {
    elemento.style.backgroundColor = color;
}

const ele = document.getElementById("ele1");
const parrafo = document.getElementById("parrafo1");

ele.addEventListener("click", function () {
    pintar(ele); // usa el color por defecto: green
});

parrafo.addEventListener("click", function () {
    pintar(parrafo, "yellow"); 
});

