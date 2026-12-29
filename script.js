const formulario = document.querySelector(".formulario");
const mascara = document.querySelector(".mascara-form");

function mostraForms() {
    formulario.style.left = "50%";
    formulario.style.transition = "2s";
    mascara.style.visibility = "visible";
    mascara.style.transition = "2s";
}

function esconderForm() {
    formulario.style.left = "-240px";
    mascara.style.visibility = "hidden";
    mascara.style.transition = "1.5s";
}


// coisa a resolver 
// parenteses() automaticos no input 
// e om fromulario resetar o tamnho e a responsividade