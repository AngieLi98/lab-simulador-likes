const tituloPublicacion = document.getElementById("titulo");
const descripcionPublicacion = document.getElementById("descripcion");
const imagenPublicacion = document.getElementById("image-input");
const botonPublicacion = document.getElementById("boton-publicar");
const contenedor = document.getElementById("contenedor");

botonPublicacion.addEventListener("click", function (event) {
  event.preventDefault();

  const file = imagenPublicacion.files[0];
  const titulo = tituloPublicacion.value.trim();
  const descripcion = descripcionPublicacion.value.trim();

  if (titulo === "" || descripcion === "" || !file) {
    contenedor.textContent = "Por favor rellana todos los campos";
    return;
  }

  const card = document.createElement("section");
  card.classList.add("card");

  const img = document.createElement("img");
  const tituloCard = document.createElement("h2");
  const parrafo = document.createElement("p");
  const botonContador = document.createElement("button");
  const icono = document.createElement("span");

  tituloCard.textContent = titulo;
  parrafo.textContent = descripcion;
  botonContador.textContent = 0;
  icono.innerHTML = "&hearts;";

  icono.classList.add("corazon");

  botonContador.addEventListener("click", function () {
    let contador = Number(botonContador.textContent);
    contador += 1;
    botonContador.textContent = contador
    icono.style.color = "red"
  })


  if (file && file.type.startsWith("image/")) {
    const imageUrl = URL.createObjectURL(file);
    img.src = imageUrl;
    // Guardamos la URL para luego liberarla si es necesario
    img.dataset.currentUrl = imageUrl;
  }

  card.appendChild(tituloCard);
  card.appendChild(parrafo);
  card.appendChild(img);
  card.appendChild(icono);
  card.appendChild(botonContador);

  contenedor.appendChild(card);

  tituloPublicacion.value = "";
  descripcionPublicacion.value = "";
  imagenPublicacion.value = "";
});
