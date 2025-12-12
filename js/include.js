function includeHTML() {
  document.querySelectorAll("[data-include]").forEach(async el => {
    const file = el.getAttribute("data-include");
    const response = await fetch(file);
    const html = await response.text();
    el.innerHTML = html;

    // ✅ Depois de incluir o header, marcar o link ativo
    if (file.includes("header.html")) {
      marcarLinkAtivo();
    }
  });
}

function marcarLinkAtivo() {
  const links = document.querySelectorAll("nav ul li a");
  const currentPage = window.location.pathname.split("/").pop();

  links.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
}

document.addEventListener("DOMContentLoaded", includeHTML);
