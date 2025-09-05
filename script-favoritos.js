function toggleFavoritos() {
  document.getElementById("favoritos-painel").classList.toggle("ativo");
  renderizarFavoritos();
}

function renderizarFavoritos() {
  const lista = document.getElementById("lista-favoritos");
  if (!lista) return;
  lista.innerHTML = "";

  const favs = new Set(JSON.parse(localStorage.getItem("favoritos") || "[]"));
  if (favs.size === 0) {
    lista.innerHTML = "<p>Nenhum produto favoritado.</p>";
    return;
  }

  const produtos = window.produtos || JSON.parse(localStorage.getItem("produtosCache") || "[]");

  favs.forEach(id => {
    const prod = produtos.find(p => p.id === id);
    if (!prod) return;

  const li = document.createElement("li");
li.innerHTML = `
  <img src="${prod.imagens[0]}" alt="${prod.nome}">
  <div class="info">
    <p><strong>${prod.nome}</strong></p>
    <small>${prod.marca || ""}</small>
  </div>
  <button class="remover" data-id="${prod.id}">&times;</button>
`;
lista.appendChild(li);

  });

  document.querySelectorAll("#lista-favoritos .remover").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = parseInt(btn.dataset.id, 10);
      const favs = new Set(JSON.parse(localStorage.getItem("favoritos") || "[]"));
      favs.delete(id);
      localStorage.setItem("favoritos", JSON.stringify(Array.from(favs)));
      renderizarFavoritos();
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const fecharBtn = document.getElementById("fechar-favoritos");
  if (fecharBtn) {
    fecharBtn.addEventListener("click", () => {
      document.getElementById("favoritos-painel").classList.remove("ativo");
    });
  }
});
