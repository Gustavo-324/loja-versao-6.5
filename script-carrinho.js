// carrinho.js

function carregarCarrinho() {
  try { return JSON.parse(localStorage.getItem("carrinho") || "[]"); }
  catch { return []; }
}
function salvarCarrinho(carrinho) {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function atualizarCarrinho() {
  const listaCarrinho = document.getElementById("lista-carrinho");
  const totalFinal = document.getElementById("total-final");
  const vazioMsg = document.getElementById("carrinho-vazio");
  const etapaCarrinho = document.getElementById("etapa-carrinho");

  let carrinho = carregarCarrinho();
  if (carrinho.length === 0) {
    vazioMsg.classList.remove("escondido");
    etapaCarrinho.classList.add("escondido");
    return;
  }

  vazioMsg.classList.add("escondido");
  etapaCarrinho.classList.remove("escondido");

  listaCarrinho.innerHTML = "";
  let total = 0;

  carrinho.forEach((item, i) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${item.img}">
      <div class="info">
        <p>${item.nome}</p>
        <small>Marca: ${item.marca || "-"} | Tam: ${item.tamanho || "-"}</small>
      </div>
      <div class="preco">R$ ${(item.preco * item.quantidade).toFixed(2)}</div>
      <button class="remover" data-index="${i}">×</button>
    `;
    listaCarrinho.appendChild(li);
    total += item.preco * item.quantidade;
  });

  totalFinal.textContent = total.toFixed(2);

  // Remover
  document.querySelectorAll(".remover").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.dataset.index);
      let carrinho = carregarCarrinho();
      carrinho.splice(idx, 1);
      salvarCarrinho(carrinho);
      atualizarCarrinho();
    });
  });
}

// Inicializar
document.addEventListener("DOMContentLoaded", atualizarCarrinho);
