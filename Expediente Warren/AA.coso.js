let boton2 = document.getElementById("BotonNoche");
let cajaNoche = document.getElementById("cajaNoche");
let cajaNoche2 = document.getElementById("cajaNoche2");
let cajaNoche3 = document.getElementById("cajaNoche3");
let cajaNoche4 = document.getElementById("cajaNoche4");
let FondoNoche = document.getElementById("fondoNoche");
boton2.addEventListener('click', () => {
    cajaNoche.setAttribute("class", "cajaNoche");
    cajaNoche2.setAttribute("class", "cajaNoche");
    cajaNoche3.setAttribute("class", "cajaNoche");
    cajaNoche4.setAttribute("class", "cajaNoche");
    FondoNoche.setAttribute("class", "fondoNoche");
});
console.log(boton2);

let boton3 = document.getElementById("BotonDia");
boton3.addEventListener('click', () => {
    cajaNoche.setAttribute("class", "cajaDia");
    cajaNoche2.setAttribute("class", "cajaDia");
    cajaNoche3.setAttribute("class", "cajaDia");
    cajaNoche4.setAttribute("class", "cajaDia");
    FondoNoche.setAttribute("class", "fondoDia");
});
console.log(boton3)

let botonFotos = document.getElementById("botonFotos");
let cajaFotos = document.getElementById("cajaFotos");
botonFotos.addEventListener('click', () => {
    cajaFotos.setAttribute("class", "cajaFotos");
});
console.log(botonFotos)