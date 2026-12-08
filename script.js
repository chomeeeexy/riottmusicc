// LISTA DE PRODUCTOS

const productos = [

    // VINILOS

    {
        nombre: "B-Day",
        artista: "Beyoncé",
        genero: "Pop",
        formatos: ["Vinilo"],
        src: "img/bday.jpg"
    },

    {
        nombre: "Help!",
        artista: "The Beatles",
        genero: "Alternativo",
        formatos: ["Vinilo"],
        src: "img/help.jpg"
    },

    {
        nombre: "A Prueba de Fuego",
        artista: "Grupo Niche",
        genero: "Salsa",
        formatos: ["Vinilo"],
        src: "img/a-prueba-de-fuego.jpg"
    },

    {
        nombre: "Selected Ambient Works 85-92",
        artista: "Aphex Twin",
        genero: "Experimental",
        formatos: ["Vinilo"],
        src: "img/selected-ambient.jpg"
    },

    {
        nombre: "Operation: Doomsday",
        artista: "MF DOOM",
        genero: "Hip-Hop",
        formatos: ["Vinilo"],
        src: "img/operation-doomsday.jpg"
    },

    // CDS

    {
        nombre: "Animal",
        artista: "Ke$ha",
        genero: "Pop",
        formatos: ["CD"],
        src: "img/animal.jpg"
    },

    {
        nombre: "Santogold",
        artista: "Santigold",
        genero: "Pop",
        formatos: ["CD", "Vinilo"],
        src: "img/santogold.jpg"
    },

    {
        nombre: "Vulgar Display of Power",
        artista: "Pantera",
        genero: "Alternativo",
        formatos: ["CD"],
        src: "img/vulgar-display.jpg"
    },

    {
        nombre: "Godsmack",
        artista: "Godsmack",
        genero: "Alternativo",
        formatos: ["CD", "Vinilo"],
        src: "img/godsmack.jpg"
    },

    {
        nombre: "De Ti Depende",
        artista: "Héctor Lavoe",
        genero: "Salsa",
        formatos: ["CD"],
        src: "img/de-ti-depende.jpg"
    },

    {
        nombre: "Fruko El Bueno",
        artista: "Fruko y Sus Tesos",
        genero: "Salsa",
        formatos: ["CD", "Vinilo"],
        src: "img/fruko.jpg"
    },

    {
        nombre: "Arca",
        artista: "Arca",
        genero: "Experimental",
        formatos: ["CD"],
        src: "img/arca.jpg"
    },

    {
        nombre: "Post",
        artista: "Björk",
        genero: "Experimental",
        formatos: ["CD", "Vinilo"],
        src: "img/post.jpg"
    },

    {
        nombre: "Megan Act II",
        artista: "Megan Thee Stallion",
        genero: "Hip-Hop",
        formatos: ["CD"],
        src: "img/megan-act-ii.jpg"
    },

    {
        nombre: "No One Ever Really Dies",
        artista: "N.E.R.D",
        genero: "Hip-Hop",
        formatos: ["CD", "Vinilo"],
        src: "img/no-one-ever.jpg"
    }

];


// CATEGORIAS

const categorias = [
    "Todos",
    "Pop",
    "Salsa",
    "Alternativo",
    "Hip-Hop",
    "Experimental"
];


// PRECIOS

const precios = {
    Vinilo: 130000,
    CD: 40000
};


// CARRITO

let cantidad = 0;
let total = 0;


// FORMATEAR PRECIO

function formatoPrecio(precio) {
    return "$" + precio.toLocaleString("es-CO") + " COP";
}


// MOSTRAR PRODUCTOS

function mostrarProductos(formato, categoria) {

    let id;

    if (formato === "Vinilo") {
        id = "productos-vinilos";
    } else {
        id = "productos-cds";
    }

    const contenedor = document.getElementById(id);

    const filtrados = productos.filter(producto => {

        const mismoFormato = producto.formatos.includes(formato);

        const mismaCategoria =
            categoria === "Todos" ||
            producto.genero === categoria;

        return mismoFormato && mismaCategoria;

    });

    const tarjetas = filtrados.map(producto => {

        return `
            <article class="producto">

                <img
                    src="${producto.src}"
                    alt="Portada de ${producto.nombre} de ${producto.artista}"
                >

                <h3>${producto.nombre}</h3>

                <p>Artista: ${producto.artista}</p>

                <p>Género: ${producto.genero}</p>

                <p class="precio-producto">
                    ${formatoPrecio(precios[formato])}
                </p>

                <button class="agregar">
                    Agregar al carrito
                </button>

            </article>
        `;

    });

    contenedor.innerHTML = tarjetas.join("");

    const botones = contenedor.querySelectorAll(".agregar");

    botones.forEach(boton => {

        boton.addEventListener("click", function() {
            agregarCarrito(formato);
        });

    });

}


// CREAR CATEGORIAS

function crearCategorias(formato) {

    let id;

    if (formato === "Vinilo") {
        id = "categorias-vinilos";
    } else {
        id = "categorias-cds";
    }

    const contenedor = document.getElementById(id);

    categorias.forEach(categoria => {

        const boton = document.createElement("button");

        boton.textContent = categoria;

        if (categoria === "Todos") {
            boton.classList.add("activa");
        }

        boton.addEventListener("click", function() {

            const botones = contenedor.querySelectorAll("button");

            botones.forEach(b => {
                b.classList.remove("activa");
            });

            boton.classList.add("activa");

            mostrarProductos(formato, categoria);

        });

        contenedor.appendChild(boton);

    });

}


// AGREGAR AL CARRITO

function agregarCarrito(formato) {

    cantidad++;

    total += precios[formato];

    document.getElementById("contador").textContent = cantidad;

    document.getElementById("total").textContent =
        formatoPrecio(total);

}


// INICIAR TIENDA

const formatos = ["Vinilo", "CD"];

for (const formato of formatos) {

    crearCategorias(formato);

    mostrarProductos(formato, "Todos");

}
