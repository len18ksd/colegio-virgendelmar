// Galería con subida de archivos
const galeriaForm = document.getElementById("galeriaForm");
const contenedorGaleria = document.getElementById("contenedorGaleria");

galeriaForm.addEventListener("submit", e => {
  e.preventDefault();
  const titulo = document.getElementById("tituloMedia").value;
  const archivo = document.getElementById("archivoMedia").files[0];

  if (!archivo) return;

  const div = document.createElement("div");
  div.classList.add("mediaItem");

  // Crear URL temporal para mostrar el archivo
  const url = URL.createObjectURL(archivo);

  if (archivo.type.startsWith("video")) {
    const video = document.createElement("video");
    video.src = url;
    video.controls = true;
    video.width = 250;
    div.appendChild(video);
  } else if (archivo.type.startsWith("image")) {
    const img = document.createElement("img");
    img.src = url;
    img.width = 250;
    div.appendChild(img);
  }

  const caption = document.createElement("p");
  caption.textContent = titulo;
  div.appendChild(caption);

  const btn = document.createElement("button");
  btn.textContent = "Eliminar";
  btn.onclick = () => div.remove();
  div.appendChild(btn);

  contenedorGaleria.appendChild(div);
  galeriaForm.reset();
});
// Eventos
const eventoForm = document.getElementById("eventoForm");
const listaEventos = document.getElementById("listaEventos");

eventoForm.addEventListener("submit", e => {
  e.preventDefault();
  const nombre = document.getElementById("eventoNombre").value;
  const fecha = document.getElementById("eventoFecha").value;

  if (!nombre || !fecha) return; // seguridad

  const li = document.createElement("li");
  li.textContent = `${fecha} - ${nombre}`;

  const btn = document.createElement("button");
  btn.textContent = "Eliminar";
  btn.onclick = () => li.remove();

  li.appendChild(btn);
  listaEventos.appendChild(li);

  eventoForm.reset();
});