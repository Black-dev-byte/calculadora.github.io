
let expresion = "";
let historial = [];

const pantalla = document.getElementById("resultado");
const operacion = document.getElementById("operacion");

function actualizar() {
    pantalla.textContent = expresion || "0";
}

function agregar(valor) {
    expresion += valor;
    actualizar();
}

function limpiar() {
    expresion = "";
    pantalla.textContent = "0";
    operacion.textContent = "Sistema preparado";
}

function borrar() {
    expresion = expresion.slice(0, -1);
    actualizar();
}

function evaluar() {
    if (!/^[0-9+\-*/().%\sA-Za-z]*$/.test(expresion)) {
        throw new Error("Expresión no válida");
    }

    if (/[^0-9+\-*/().%\s]/.test(expresion.replace(/Math\.PI/g, ""))) {
        throw new Error("Expresión no válida");
    }

    return Function('"use strict"; return (' + expresion + ')')();
}

function calcular() {
    try {
        if (!expresion) return;

        let anterior = expresion;
        let resultado = evaluar();

        if (typeof resultado !== "number" ||
            !Number.isFinite(resultado)) {
            throw new Error("Resultado no válido");
        }

        expresion = String(Number(resultado.toPrecision(12)));

        operacion.textContent = anterior + " =";
        actualizar();

        historial.unshift(anterior + " = " + expresion);
        mostrarHistorial();

    } catch (error) {
        pantalla.textContent = "Error";
        operacion.textContent = "Operación incorrecta";
        expresion = "";
    }
}

function funcion(tipo) {
    try {
        if (!expresion) return;

        let numero = evaluar();
        let resultado;

        switch (tipo) {
            case "sin":
                resultado = Math.sin(numero * Math.PI / 180);
                break;

            case "cos":
                resultado = Math.cos(numero * Math.PI / 180);
                break;

            case "tan":
                resultado = Math.tan(numero * Math.PI / 180);
                break;

            case "sqrt":
                resultado = Math.sqrt(numero);
                break;

            case "log":
                resultado = Math.log10(numero);
                break;

            case "ln":
                resultado = Math.log(numero);
                break;
        }

        if (!Number.isFinite(resultado)) {
            throw new Error("Operación no válida");
        }

        let anterior = tipo + "(" + expresion + ")";

        expresion = String(Number(resultado.toPrecision(12)));

        operacion.textContent = anterior + " =";
        actualizar();

        historial.unshift(anterior + " = " + expresion);
        mostrarHistorial();

    } catch (error) {
        pantalla.textContent = "Error";
        operacion.textContent = "No se puede realizar";
        expresion = "";
    }
}

function mostrarHistorial() {
    const lista = document.getElementById("lista");

    lista.innerHTML = "";

    historial.forEach(item => {
        let li = document.createElement("li");

        li.textContent = item;

        li.onclick = () => {
            expresion = item.split(" = ")[1];
            actualizar();
        };

        lista.appendChild(li);
    });
}

function limpiarHistorial() {
    historial = [];

    document.getElementById("lista").innerHTML =
        "<li>Sin operaciones</li>";
}
