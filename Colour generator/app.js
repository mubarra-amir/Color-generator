let btn = document.querySelector("button");

btn.addEventListener("click", function () {
    console.log("generate random colour");
    let randomcolour = getrandomcolour();
    let h3 = document.querySelector("h3");
    h3.innerText = randomcolour;
    let div = document.querySelector("div");
    div.style.backgroundColor = randomcolour;
});
function getrandomcolour() {
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);

    let colour = `rgb(${red},${green},${blue})`;
    return colour;
};