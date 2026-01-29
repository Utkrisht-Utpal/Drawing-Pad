const svg = document.getElementById("drawingArea");
const clearBtn = document.getElementById("clearBtn");

let drawing = false;
let line = null;
let points = "";

svg.addEventListener("mousedown", function (e) {
    drawing = true;
    points = e.offsetX + "," + e.offsetY;

    line = document.createElementNS("http://www.w3.org/2000/svg", "polyline");
    line.setAttribute("points", points);
    line.setAttribute("fill", "none");
    line.setAttribute("stroke", "black");
    line.setAttribute("stroke-width", "5");

    svg.appendChild(line);
});

svg.addEventListener("mousemove", function (e) {
    if (!drawing) return;

    points += " " + e.offsetX + "," + e.offsetY;
    line.setAttribute("points", points);
});

svg.addEventListener("mouseup", function () {
    drawing = false;
    line = null;
});

svg.addEventListener("mouseleave", function () {
    drawing = false;
    line = null;
});

clearBtn.addEventListener("click", function () {
    svg.innerHTML = "";
    drawing = false;
});
