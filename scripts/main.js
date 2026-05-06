// Constantes globales
const selectorTema = document.getElementById("selectorTema");
const root = document.querySelector(':root');

// Paletas color
const temaClaro = {
    header: '#F1C40F',
    main: '#FFFFFF',
    footer: '#B8860B',
    texto: '#1C1C1C'
};

const temaOscuro = {
    header: '#1A1A1A',
    main: '#2D2D2D',
    footer: '#000000',
    texto: '#E0E0E0'
};

// Inicio
document.addEventListener('DOMContentLoaded', function() {
    // Tema oscuro por defecto
    selectorTema.value = 'oscuro';
    aplicarTema(temaOscuro.header, temaOscuro.main, temaOscuro.footer, temaOscuro.texto);

    parsearXML(); // Cargar XML

    // Búsqueda en tiempo real
    const barraBusqueda = document.getElementById("barraBusqueda");
    barraBusqueda.addEventListener("input", function() {
        let textoBusqueda = this.value.toLowerCase();
        let tarjetas = document.querySelectorAll(".tarjeta");

        tarjetas.forEach(tarjeta => {
            let tituloTarjeta = tarjeta.querySelector("h3").textContent.toLowerCase();
            // Si el título contiene lo que buscas, se queda, si no, pues nada
            tituloTarjeta.includes(textoBusqueda) ? tarjeta.style.display = "flex" : tarjeta.style.display = "none";
        });
    });
});

// Aplicar colores CSS variables
function aplicarTema(colorHeader, colorMain, colorFooter, colorTexto) {
    root.style.setProperty('--color-header', colorHeader);
    root.style.setProperty('--color-main', colorMain);
    root.style.setProperty('--color-footer', colorFooter);
    root.style.setProperty('--color-texto', colorTexto);
}

// Cambio tema
selectorTema.addEventListener("change", function() {
    let temaElegido = selectorTema.value;

    if (temaElegido === 'claro') {
        aplicarTema(temaClaro.header, temaClaro.main, temaClaro.footer, temaClaro.texto);
    }
    else if (temaElegido === 'oscuro') {
        aplicarTema(temaOscuro.header, temaOscuro.main, temaOscuro.footer, temaOscuro.texto);
    }
    else if (temaElegido === 'personalizado') {
        document.getElementById("popupTema").style.display = "flex";
    }
});

// Popup tema personalizado
function cerrarPopupTema() {
    document.getElementById("popupTema").style.display = "none";
    selectorTema.value = 'oscuro'; // Volvemos al modo oscuro por defecto
}

function aplicarTemaPersonalizado() {
    let colorHeader = document.getElementById("colorHeader").value;
    let colorMain = document.getElementById("colorMain").value;
    let colorFooter = document.getElementById("colorFooter").value;
    let colorTexto = document.getElementById("colorTexto").value;

    aplicarTema(colorHeader, colorMain, colorFooter, colorTexto);
    document.getElementById("popupTema").style.display = "none";
    selectorTema.value = 'personalizado';
}

// Leer XML y crear tarjetas
function parsearXML() {
    fetch("data/datos.xml")
        .then(response => response.text())
        .then(strXML => {
            let parser = new DOMParser();
            let xml = parser.parseFromString(strXML, "text/xml");
            let campeones = xml.getElementsByTagName("campeon");

            // Por cada campeón en el XML, creamos una tarjeta
            for (let i = 0; i < campeones.length; i++) {
                let nombre = campeones[i].getElementsByTagName("nombre")[0].textContent;
                let desc = campeones[i].getElementsByTagName("descripcion")[0].textContent;
                let img = campeones[i].getElementsByTagName("imagen")[0].textContent;
                let otp = campeones[i].getElementsByTagName("otp")[0].textContent;
                crearTarjeta(img, nombre, desc, otp);
            }
        })
        .catch(error => {
            console.log("Error al cargar XML:", error);
        });
}

// Crear elemento tarjeta
function crearTarjeta(rutaImagen, titulo, descripcion, otp) {
    let contenedor = document.getElementById("contenedor-principal");
    let tarjeta = document.createElement("div");
    tarjeta.classList.add("tarjeta");

    tarjeta.innerHTML = `
        <img src="${rutaImagen}" alt="${titulo}">
        <h3>${titulo}</h3>
        <p>${descripcion}</p>
        <p class="otp-texto"><strong>OTP:</strong> ${otp}</p>
    `;
    contenedor.appendChild(tarjeta);
}

// Búsqueda manual
function buscarTarjetas() {
    let textoBusqueda = document.getElementById("barraBusqueda").value.toLowerCase();
    let tarjetas = document.querySelectorAll(".tarjeta");

    tarjetas.forEach(tarjeta => {
        let tituloTarjeta = tarjeta.querySelector("h3").textContent.toLowerCase();
        tituloTarjeta.includes(textoBusqueda) ? tarjeta.style.display = "flex" : tarjeta.style.display = "none";
    });
}

// Añadir tarjeta
function abrirPopupAnyadir() {
    document.getElementById("popupAnyadir").style.display = "flex";
}

function cerrarPopupAnyadir() {
    document.getElementById("popupAnyadir").style.display = "none";
    // Limpiamos el formulario
    document.getElementById("inputImagen").value = "";
    document.getElementById("inputTitulo").value = "";
    document.getElementById("inputDescripcion").value = "";
    document.getElementById("inputOtp").value = "";
}
function anyadirTarjetaDesdePopup() {
    let inputFile = document.getElementById("inputImagen");
    let titulo = document.getElementById("inputTitulo").value;
    let descripcion = document.getElementById("inputDescripcion").value;
    let otp = document.getElementById("inputOtp").value;

    // Si no hay imagen o título, no hacemos nada.
    if (!inputFile.files[0] || !titulo) {
        alert("Falta la imagen o el título.");
        return;
    }

    let lector = new FileReader();
    lector.onload = function(e) {
        crearTarjeta(e.target.result, titulo, descripcion, otp || "UKNWOWN");
        cerrarPopupAnyadir();
        console.log(`✅ Campeón ${titulo} añadido.`);
    };
    lector.readAsDataURL(inputFile.files[0]);
}