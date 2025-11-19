document.addEventListener("DOMContentLoaded", function () {
  const contacto = {
    tel: "11 31901727",
    email: "diegobonahora12@gmail.com",
    ubicacion: "Barrio Uno - Ezeiza",
    portfolio: "https://github.com/Diegobonahora"
  };

  const experiencias = [
    "Trabajo actual en Sialar (Seguridad) - Monitoreo de cámaras de vigilancia.",
    "Cuento con experiencia como panadero: supervisión del proceso de panificación.",
    "Atención al público y manejo de caja.",
    "Mantenimiento y limpieza de equipos de panadería."
  ];

  const educacion = [
    "Técnico en Computación - E.T N°35 Ing. Eduardo Latzina (2020 - Actualidad)"
  ];

  const extras = `
    Inglés intermedio. Estoy terminando la escuela técnica y actualmente trabajo en
    Sialar haciendo monitoreo de cámaras. Busco un empleo adicional a tiempo completo
    o parcial para tener un ingreso propio. Tengo metas personales como adquirir
    mi primer auto. Además, tengo buena flexibilidad horaria ya que curso por la noche.
  `;

  document.getElementById("tel").textContent = contacto.tel;
  document.getElementById("email").textContent = contacto.email;
  document.getElementById("ubicacion").textContent = contacto.ubicacion;

  const link = document.getElementById("portfolio");
  link.href = contacto.portfolio;
  link.textContent = contacto.portfolio;

  const listaExp = document.getElementById("lista-experiencia");
  experiencias.forEach(exp => {
    const li = document.createElement("li");
    li.textContent = exp;
    listaExp.appendChild(li);
  });

  const listaEdu = document.getElementById("lista-educacion");
  educacion.forEach(edu => {
    const li = document.createElement("li");
    li.textContent = edu;
    listaEdu.appendChild(li);
  });

  document.getElementById("extras").textContent = extras;

  // Mostrar contenido y hacer scroll automático después de la intro
  setTimeout(() => {
    const container = document.querySelector(".container");
    container.classList.remove("hidden");
    container.style.opacity = "1";
    container.style.transform = "translateY(0)";

    // Scroll suave hacia el perfil (foto)
    document.querySelector(".perfil").scrollIntoView({
      behavior: "smooth"
    });
  }, 2700);
});