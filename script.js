
// --- Dados dos produtos (mantidos) ---
const produtos = [
  {
    id: 1,
    nome: "Chuteira Campo Nike Air Zoom Mercurial Vapor 15 Elite FG Roxa",
    descricao: "Chuteira de alta performance para jogadores de velocidade.",
    preco: "R$ 799,90",
    precoNumero: 799.90,
    cores: ["roxo"],
    classificacao: "masculino",
    idade: "adulto",
    estilo: "esportivo",
    sola: "campo",
    marca: "nike",
    tipo: "chuteira",
    tamanhos: ["37","38","39","40","41","42"],
    imagens: [
      "imagems/produtos/vapo 15/vapor 1.png",
      "imagems/produtos/vapo 15/vapor 2.png",
      "imagems/produtos/vapo 15/vapor 3.png",
      "imagems/produtos/vapo 15/vapor 4.png",
      "imagems/produtos/vapo 15/vapor 5.png"
    ]
  },
  {
    id: 2,
    nome: "Chuteira Campo Adidas F50 Primeknit Elite FG Messi Marrom Branco e Azul Claro",
    descricao: "Modelo laceless para máximo desempenho em campo.",
    preco: "R$ 899,90",
    precoNumero: 899.90,
    cores: ["marrom","branco","azul"],
    classificacao: "masculino",
    idade: "adulto",
    estilo: "esportivo",
    sola: "campo",
    marca: "adidas",
    tipo: "chuteira",
    tamanhos: ["38","39","40","41","42","43"],
    imagens: [
      "imagems/logo/produtos/adidas f50 elite.png",
      "imagems/produtos/f50 primeknit/f50 1.png",
      "imagems/produtos/f50 primeknit/f50 2.png",
      "imagems/produtos/f50 primeknit/f50 3.png",
      "imagems/produtos/f50 primeknit/f50 4.png"
    ]
  },
  {
    id: 3,
    nome: "Chuteira Campo Puma Future 8 Ultimate - Preto+Roxo",
    descricao: "Conforto e agilidade para jogadores criativos.",
    preco: "R$ 1.499,90",
    precoNumero: 1499.90,
    cores: ["preto","roxo"],
    classificacao: "masculino",
    idade: "adulto",
    estilo: "esportivo",
    sola: "campo",
    marca: "puma",
    tipo: "chuteira",
    tamanhos: ["36","37","38","39","40"],
    imagens: [
      "imagems/produtos/future 8/future 1.png",
      "imagems/produtos/future 8/future 2.png",
      "imagems/produtos/future 8/future 3.png",
      "imagems/produtos/future 8/future 4.png",
      "imagems/produtos/future 8/future 5.png",
      "imagems/produtos/future 8/future 6.png"
    ]
  }, 
  {
    id: 4,
    nome: "Tênis Nike Air Force 1 07 Masculino",
    descricao: "ESTILO LENDÁRIO COM SOFISTICAÇÃO.",
    preco: "R$ 759,99",
    precoNumero: 759.99,
    cores: ["branco"],
    classificacao: "masculino",
    idade: "adulto",
    estilo: "casual",
    sola: "casual",
    marca: "nike",
    tipo: "tenis",
    tamanhos: ["36","37","38","39","40"],
    imagens: [
      "imagems/produtos/air force/air force 1 M.PNG",
      "imagems/produtos/air force/air force 1 M 2.PNG",
      "imagems/produtos/air force/air force 1 M 3.PNG",
      "imagems/produtos/air force/air force 1 M 4.PNG",
      "imagems/produtos/air force/air force 1 M 5.PNG"
    ]
  },
  {
    id: 5,
    nome: "Tênis Nike Air Max 90 Masculino",
    descricao: "Amarre os cadarços e sinta o legado...",
    preco: "R$ 899,99 no Pix",
    precoNumero: 899.99,
    cores: ["branco"],
    classificacao: "masculino",
    idade: "adulto",
    estilo: "casual",
    sola: "casual",
    marca: "nike",
    tipo: "tenis",
    tamanhos: ["36","37","38","39","40"],
    imagens: [
      "imagems/produtos/air max/max 1.PNG",
      "imagems/produtos/air max/max 2.PNG",
      "imagems/produtos/air max/max 3.PNG",
      "imagems/produtos/air max/max 4.PNG",
      "imagems/produtos/air max/max 5.PNG",
      "imagems/produtos/air max/max 6.PNG",
      "imagems/produtos/air max/max 7.PNG",
      "imagems/produtos/air max/max 8.PNG"
    ]
  },
  {
    id: 6,
    nome: "Tênis Nike Court Vision Low Masculino",
    descricao: "Amarre os cadarços e sinta o legado...",
    preco: "R$ 408,49 no Pix",
    precoNumero: 408.49,
    cores: ["preto"],
    cores: ["branco"],
    classificacao: "masculino",
    idade: "adulto",
    estilo: "casual",
    sola: "casual",
    marca: "nike",
    tipo: "tenis",
    tamanhos: ["36","37","38","39","40"],
    imagens: [
      "imagems/produtos/court vision/low 1.PNG",
      "imagems/produtos/court vision/low 2.PNG",
      "imagems/produtos/court vision/low 3.PNG",
      "imagems/produtos/court vision/low 4.PNG",
      "imagems/produtos/court vision/low 5.PNG",
      "imagems/produtos/court vision/low 6.PNG",
      "imagems/produtos/court vision/low 7.PNG"
    ]
  },
{
  id: 7,
  nome: "Chuteira Nike Mercurial Vapor 15",
  preco: "R$ 799,90",
  imagens: ["imagems/produtos/court vision/low 1.PNG", "imagems/produtos/court vision/low 2.PNG", "imagems/produtos/court vision/low 3.PNG"],
  tamanhos: ["38","39","40"],
  marca: "Nike",
  modelos: [
    { nome: "Roxo", imagem: "imagems/produtos/air max/max 8.PNG" },
    { nome: "Preto", imagem: "imagems/produtos/air max/max 1.PNG" },
    { nome: "Branco", imagem: "img/merc-vapor-branco.png" }
  ]
}

];

// --- Utilidades ---
const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

function parsePrecoTexto(txt){
  const num = txt.replace(/[^\d,.-]/g,'').replace('.', '').replace(',', '.');
  const val = parseFloat(num);
  return isNaN(val) ? 0 : val;
}

// Carrinho mantido na navbar via localStorage
let carrinho = [];
function carregarCarrinho(){
  try{ carrinho = JSON.parse(localStorage.getItem("carrinho")||"[]"); }
  catch{ carrinho = []; }
}
function salvarCarrinho(){ localStorage.setItem("carrinho", JSON.stringify(carrinho)); }
function atualizarContadorNavbar(){
  const el = $("#contador-carrinho");
  if(!el) return;
  const total = carrinho.reduce((s,i)=> s + (i.quantidade||1),0);
  el.textContent = total;
}

// Favoritos
function getFavoritos(){
  try{ return new Set(JSON.parse(localStorage.getItem("favoritos")||"[]")); }
  catch{ return new Set(); }
}
function setFavoritos(set){
  localStorage.setItem("favoritos", JSON.stringify(Array.from(set)));
}
function toggleFavorito(id){
  const favs = getFavoritos();
  if(favs.has(id)) favs.delete(id);
  else favs.add(id);
  setFavoritos(favs);
  // atualizar ícones na página atual
  $$(".fav-btn[data-id]").forEach(btn => {
    const pid = parseInt(btn.dataset.id,10);
    btn.classList.toggle("ativo", favs.has(pid));
    btn.setAttribute("aria-pressed", btn.classList.contains("ativo"));
    btn.title = btn.classList.contains("ativo") ? "Remover dos favoritos" : "Adicionar aos favoritos";
    btn.innerText = btn.classList.contains("ativo") ? "❤" : "♡";
  });
}

// Adiciona ao carrinho (usado nos cards)
function addAoCarrinho(item){
  const existente = carrinho.find(i => i.id === item.id);
  if(existente){ existente.quantidade = (existente.quantidade||1)+1; }
  else{ carrinho.push({ id:item.id, nome:item.nome, preco:item.precoNumero, img:item.imagens?.[0]||"", quantidade:1 }); }
  salvarCarrinho();
  atualizarContadorNavbar();
}

// Inicialização segura por página
document.addEventListener("DOMContentLoaded", () => {
  carregarCarrinho();
  atualizarContadorNavbar();

  // Catálogo: montar busca e bind de cards se houver grid
  const grid = $(".grid-produtos");
  if(grid){
    // ligar busca
    const searchInput = $(".search-wrapper input") || $(".search");
    const searchBtn = $(".search-wrapper button");
    const doSearch = () => aplicarFiltrosECriterios();

    if(searchInput){
      searchInput.addEventListener("input", doSearch);
    }
    if(searchBtn){
      searchBtn.addEventListener("click", doSearch);
    }

    // Ordenação
    const selectOrd = $("#ordenar");
    if(selectOrd){
      selectOrd.addEventListener("change", doSearch);
    }

    // Filtros checkboxes
    $$(".filtro").forEach(f => f.addEventListener("change", doSearch));

    // Fav buttons nos cards existentes
    $$(".produto-card").forEach(card => {
      const idAttr = card.getAttribute("onclick");
      // manter click para produto.html, mas adicionaremos botão favorito
      const pid = parseInt((card.dataset.id || (idAttr||'').match(/id=(\d+)/)?.[1] || "0"), 10);
      if(!pid) return;
      const favBtn = document.createElement("button");
      favBtn.className = "fav-btn";
      favBtn.dataset.id = String(pid);
      const favs = getFavoritos();
      favBtn.classList.toggle("ativo", favs.has(pid));
      favBtn.innerText = favs.has(pid) ? "❤" : "♡";
      favBtn.title = favBtn.classList.contains("ativo") ? "Remover dos favoritos" : "Adicionar aos favoritos";
      favBtn.setAttribute("aria-pressed", favBtn.classList.contains("ativo"));
      favBtn.addEventListener("click", (e)=>{
        e.stopPropagation();
        toggleFavorito(pid);
      });
      card.appendChild(favBtn);

      // Adicionar botão de carrinho + manter clique para detalhes no título apenas
      const actions = document.createElement("div");
      actions.className = "produto-actions";
      const addBtn = document.createElement("button");
      addBtn.addEventListener("click", (e)=>{
        e.stopPropagation();
        // Encontrar o produto pelos dados no card
        const pName = card.querySelector("h3")?.textContent?.trim() || "";
        const prod = produtos.find(p => p.nome.startsWith(pName.slice(0,12))) || produtos.find(p => p.id===pid);
        if(prod){
          addAoCarrinho(prod);
        }
      });
      actions.appendChild(addBtn);
      card.appendChild(actions);
    });

    // Função principal de filtragem + busca + ordenação
    function aplicarFiltrosECriterios(){
      const filtros = {};
      $$(".filtro:checked").forEach(f=>{
        if(!filtros[f.dataset.filtro]) filtros[f.dataset.filtro]=[];
        filtros[f.dataset.filtro].push(f.value);
      });
      const termo = ( ($(".search-wrapper input")||$(".search"))?.value || "" ).toLowerCase().trim();
      const ordem = $("#ordenar")?.value || "";

      $$(".produto-card").forEach(card => {
        let mostrar = true;
        const dataset = card.dataset;

        // filtros (dataset value vs grupo)
        for(const chave in filtros){
          const esperado = filtros[chave];
          const val = dataset[chave];
          if(esperado.length && (!val || !esperado.includes(val))){
            mostrar = false; break;
          }
        }

        // busca texto (nome do produto)
        if(mostrar && termo){
          const nome = (card.querySelector("h3")?.textContent || "").toLowerCase();
          const cor = dataset.cor||"";
          const marca = dataset.marca||"";
          if( !nome.includes(termo) && !cor.includes(termo) && !marca.includes(termo) ){
            mostrar = false;
          }
        }

        card.style.display = mostrar ? "block" : "none";
      });

      // ordenação simples pelo preço (quando existir preçoNumero nos dados embutidos)
      const container = grid;
      const cardsVisiveis = $$(".produto-card").filter(c => c.style.display !== "none");
      if(ordem){
        cardsVisiveis.sort((a,b)=>{
          const pa = parsePrecoTexto(a.querySelector("p")?.textContent||"0");
          const pb = parsePrecoTexto(b.querySelector("p")?.textContent||"0");
          if(ordem==="menor-preco") return pa - pb;
          if(ordem==="maior-preco") return pb - pa;
          return 0;
        }).forEach(c => container.appendChild(c));
      }
    }

    // primeira aplicação
    aplicarFiltrosECriterios();
  }

  // Página de produto: povoar DOM se existir
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get("id")||"",10);
  if(!isNaN(id)){
    const produto = produtos.find(p => p.id === id);
    if(produto){
      const nomeEl = $("#nome-produto");
      const descEl = $("#descricao-produto");
      const precoEl = $("#preco-produto");
      const tamanhosDiv = $("#tamanhos");
      const imgPrincipal = $("#img-principal");
      const miniaturasDiv = $("#miniaturas");

      if(nomeEl) nomeEl.textContent = produto.nome;
      if(descEl) descEl.textContent = produto.descricao;
      if(precoEl) precoEl.textContent = produto.preco;

      if(tamanhosDiv){
        tamanhosDiv.innerHTML = "";
        produto.tamanhos.forEach(t=>{
          const span = document.createElement("span");
          span.textContent = t;
          tamanhosDiv.appendChild(span);
        });
      }
      if(imgPrincipal) imgPrincipal.src = produto.imagens[0] || "";
      if(miniaturasDiv){
        miniaturasDiv.innerHTML = "";
        produto.imagens.forEach(img=>{
          const m = document.createElement("img");
          m.src = img;
          m.className = "thumb";
          m.addEventListener("click", ()=>{ if(imgPrincipal) imgPrincipal.src = img; });
          miniaturasDiv.appendChild(m);
        });
      }

      const addBtn = $("#btn-add-produto");
      if(addBtn){
        addBtn.addEventListener("click", ()=> addAoCarrinho(produto));
      }

      // botão favorito na página de produto
      const favPageBtn = $("#btn-favorito");
      if(favPageBtn){
        const favs = getFavoritos();
        favPageBtn.classList.toggle("ativo", favs.has(produto.id));
        favPageBtn.textContent = favs.has(produto.id) ? "❤ Favorito" : "♡ Favoritar";
        favPageBtn.addEventListener("click", ()=>{
          toggleFavorito(produto.id);
          const set = getFavoritos();
          favPageBtn.classList.toggle("ativo", set.has(produto.id));
          favPageBtn.textContent = set.has(produto.id) ? "❤ Favorito" : "♡ Favoritar";
        });
      }
    }
  }
});
