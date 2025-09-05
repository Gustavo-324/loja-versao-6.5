// --- Utilidades ---
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

function carregarCarrinho() {
  try { return JSON.parse(localStorage.getItem("carrinho") || "[]"); }
  catch { return []; }
}
function salvarCarrinho(carrinho) {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}
function atualizarContadorNavbar() {
  const el = $("#contador-carrinho");
  if (!el) return;
  const carrinho = carregarCarrinho();
  const total = carrinho.reduce((s, i) => s + (i.quantidade || 1), 0);
  el.textContent = total;
}

// Favoritos
function getFavoritos() {
  try { return new Set(JSON.parse(localStorage.getItem("favoritos") || "[]")); }
  catch { return new Set(); }
}
function setFavoritos(set) {
  localStorage.setItem("favoritos", JSON.stringify(Array.from(set)));
}
function toggleFavorito(id, btn) {
  const favs = getFavoritos();
  if (favs.has(id)) favs.delete(id);
  else favs.add(id);
  setFavoritos(favs);
  btn.classList.toggle("ativo", favs.has(id));
  btn.textContent = favs.has(id) ? "❤ Favorito" : "♡ Favoritar";
}

// Modal
function mostrarModal(produto, tamanho, modeloSel) {
  const modal = $("#modal-adicionado");
  const detalhes = $("#detalhes-adicionado");
  detalhes.innerHTML = `
    <img src="${modeloSel?.imagem || produto.imagens[0]}" alt="${produto.nome}">
    <p><strong>${modeloSel?.nome || produto.nome}</strong></p>
    <p>Marca: ${produto.marca || "-"}</p>
    <p>Tamanho: ${tamanho}</p>
    <p>Preço: ${produto.preco}</p>
  `;
  modal.style.display = "flex";
  $("#fechar-modal").onclick = () => modal.style.display = "none";
}

// --- Página Produto ---
document.addEventListener("DOMContentLoaded", () => {
  atualizarContadorNavbar();

  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id") || "", 10);

  if (isNaN(id)) return;
  const produto = produtos.find(p => p.id === id);
  if (!produto) return;

  // Preencher dados
  $("#nome-produto").textContent = produto.nome;
  $("#descricao-produto").textContent = produto.descricao;
  $("#preco-produto").textContent = produto.preco;

  const imgPrincipal = $("#img-principal");
  imgPrincipal.src = produto.imagens[0];

  // Miniaturas padrão
  const miniaturasDiv = $("#miniaturas");
  miniaturasDiv.innerHTML = "";
  produto.imagens.forEach(img => {
    const m = document.createElement("img");
    m.src = img;
    m.className = "thumb";
    m.addEventListener("click", () => { imgPrincipal.src = img; });
    miniaturasDiv.appendChild(m);
  });

  // Tamanhos
  const tamanhosDiv = $("#tamanhos");
  tamanhosDiv.innerHTML = "";
  produto.tamanhos.forEach(t => {
    const span = document.createElement("span");
    span.textContent = t;
    span.addEventListener("click", () => {
      $$("#tamanhos span").forEach(s => s.classList.remove("selecionado"));
      span.classList.add("selecionado");
    });
    tamanhosDiv.appendChild(span);
  });

  // Cores / Modelos
  const coresDiv = $("#cores");
  if (coresDiv) {
    coresDiv.innerHTML = "";
    if (produto.modelos && produto.modelos.length > 0) {
      produto.modelos.forEach((modelo, idx) => {
        const m = document.createElement("img");
        m.src = modelo.imagem;
        m.title = modelo.nome;
        if (idx === 0) {
          m.classList.add("selecionado");
          imgPrincipal.src = modelo.imagem;
        }
        m.addEventListener("click", () => {
          $$("#cores img").forEach(el => el.classList.remove("selecionado"));
          m.classList.add("selecionado");
          imgPrincipal.src = modelo.imagem;
          $("#nome-produto").textContent = modelo.nome;
        });
        coresDiv.appendChild(m);
      });
    }
  }

  // Botão adicionar ao carrinho
  $("#btn-adicionar").addEventListener("click", () => {
    let carrinho = carregarCarrinho();
    const tamanhoSel = $("#tamanhos span.selecionado")?.textContent || produto.tamanhos[0];
    const modeloSel = $$("#cores img.selecionado")[0];
    const modeloObj = produto.modelos?.find(m => m.imagem === modeloSel?.src) || null;

    const item = {
      id: produto.id,
      nome: modeloObj?.nome || produto.nome,
      preco: parseFloat(produto.preco.replace(/[^\d,]/g, '').replace(',', '.')) || 0,
      tamanho: tamanhoSel,
      marca: produto.marca || "",
      img: modeloObj?.imagem || produto.imagens[0],
      quantidade: 1
    };

    // Se já existe mesmo produto+tam+modelo, soma
    const existente = carrinho.find(p => p.id === item.id && p.tamanho === item.tamanho && p.img === item.img);
    if (existente) existente.quantidade += 1;
    else carrinho.push(item);

    salvarCarrinho(carrinho);
    atualizarContadorNavbar();
    mostrarModal(produto, tamanhoSel, modeloObj);
  });

  // Botão de favorito
  const favBtn = $("#btn-favorito");
  const favs = getFavoritos();
  favBtn.textContent = favs.has(produto.id) ? "❤ Favorito" : "♡ Favoritar";
  favBtn.classList.toggle("ativo", favs.has(produto.id));
  favBtn.addEventListener("click", () => toggleFavorito(produto.id, favBtn));
});
