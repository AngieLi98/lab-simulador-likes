const tituloPublicacion = document.getElementById("titulo");
const descripcionPublicacion = document.getElementById("descripcion");
const imagenPublicacion = document.getElementById("image-input");
const botonPublicacion = document.getElementById("boton-publicar");
const contenedor = document.getElementById("contenedor");


function obtenerPublicacion() {
  return JSON.parse(localStorage.getItem("publicacion")) || [];
}

function guardarPublicacion(publicaciones) {
  localStorage.setItem("publicacion", JSON.stringify(publicaciones));
}


// Convertir imagen a Base64
function convertirImagenBase64(file, callback) {
  const reader = new FileReader();
  reader.onload = function () {
    callback(reader.result);
  };
  reader.readAsDataURL(file);
}

function crearCard(publicacion) {
  const card = document.createElement("section");
  card.classList.add("card");

  const img = document.createElement("img");
  img.src = publicacion.imagen;

  const tituloCard = document.createElement("h2");
  tituloCard.textContent = publicacion.titulo;

  const parrafo = document.createElement("p");
  parrafo.textContent = publicacion.descripcion;

  const div = document.createElement("div");
  const botonContador = document.createElement("button");
  const icono = document.createElement("span");

  botonContador.textContent = publicacion.likes;
  icono.innerHTML = "&hearts;";
  icono.classList.add("corazon");

  // Likes 
  botonContador.addEventListener("click", function () {
    publicacion.likes++;
    botonContador.textContent = publicacion.likes;
    icono.style.color = "red";

    const publicaciones = obtenerPublicacion();
    guardarPublicacion(publicaciones);
  });

  div.appendChild(icono);
  div.appendChild(botonContador);

  card.appendChild(tituloCard);
  card.appendChild(parrafo);
  card.appendChild(img);
  card.appendChild(div);

  contenedor.appendChild(card);
}

// Publicacion 
botonPublicacion.addEventListener("click", function (event) {
  event.preventDefault();

  const titulo = tituloPublicacion.value.trim();
  const descripcion = descripcionPublicacion.value.trim();
  const file = imagenPublicacion.files[0];

  if (titulo === "" || descripcion === "" || !file) {
    contenedor.textContent = "Por favor rellena todos los campos";
    return;
  }

  convertirImagenBase64(file, function (imagenBase64) {
    const publicaciones = obtenerPublicacion();

    const nuevaPublicacion = {
      titulo,
      descripcion,
      imagen: imagenBase64,
      likes: 0
    };

    publicaciones.push(nuevaPublicacion);
    guardarPublicacion(publicaciones);

    crearCard(nuevaPublicacion);

    // Limpiar formulario
    tituloPublicacion.value = "";
    descripcionPublicacion.value = "";
    imagenPublicacion.value = "";
  });
});

document.addEventListener("DOMContentLoaded", function () {
  const publicaciones = obtenerPublicacion();
  publicaciones.forEach(crearCard);
});
