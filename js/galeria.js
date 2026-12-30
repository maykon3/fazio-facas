// Carrossel de fotos. Usa photo(), show() e request(), definidos no index.html de cada versão.
// Cada foto: [arquivo em img/, texto alternativo, título, segmento do formulário]
const GALERIA = [
  ["faca-corte-vinco", "Faca de corte e vinco ao lado da embalagem metalizada pronta", "Da faca à embalagem", "Embalagens"],
  ["rotulos-adesivos-facas", "Facas com lâminas em formato de estrela, balão, flor e etiqueta, vistas de lado", "Vários formatos na mesma faca", "Formatos especiais"],
  ["cartonagem-gillette-aberta", "Caixa rígida Gillette aberta, com berço para os produtos", "Caixa rígida com berço", "Cartonagem"],
  ["sob-medida-facas-os", "Duas facas sob medida com caixas planificadas, na oficina", "Facas sob medida", "Sob medida"],
  ["formatos-especiais-laminas", "Lâminas em formato de estrela, balão, flor e etiqueta", "Formatos especiais", "Formatos especiais"],
  ["embalagem-visor", "Caixa branca com visor e divisórias internas para copos", "Embalagem com visor", "Embalagens"],
  ["rotulos-adesivos-chapas", "Duas bases de madeira com lâminas em vários formatos, vistas de cima", "Lâminas montadas na base", "Formatos especiais"],
  ["cartonagem-gillette-fechada", "Caixas rígidas Gillette e Gillette Venus fechadas", "Cartonagem pronta", "Cartonagem"],
  ["formatos-especiais-detalhe", "Detalhe das lâminas curvadas em formatos especiais", "Detalhe das lâminas", "Formatos especiais"],
];
{
  const trilho = document.querySelector(".trilho"),
    anterior = document.querySelector(".seta.anterior"),
    proxima = document.querySelector(".seta.proxima");
  GALERIA.forEach(([arquivo, alt, titulo, segmento]) => {
    const b = document.createElement("button");
    b.className = "foto";
    b.setAttribute("aria-label", "Ampliar foto: " + alt);
    b.innerHTML = photo([arquivo, alt]) + "<span>Ampliar</span>";
    b.onclick = () =>
      show(titulo, alt + ".", "Pedir orçamento parecido", () => request(segmento), '<div class="photo">' + photo([arquivo, alt]) + "</div>");
    trilho.append(b);
  });
  const mover = (sentido) => {
    const passo = trilho.children[1].offsetLeft - trilho.children[0].offsetLeft;
    const suave = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    trilho.scrollBy({ left: sentido * passo, behavior: suave ? "smooth" : "auto" });
  };
  const atualizar = () => {
    anterior.disabled = trilho.scrollLeft < 5;
    proxima.disabled = trilho.scrollLeft + trilho.clientWidth > trilho.scrollWidth - 5;
  };
  anterior.onclick = () => mover(-1);
  proxima.onclick = () => mover(1);
  trilho.addEventListener("scroll", atualizar, { passive: true });
  addEventListener("resize", atualizar);
  atualizar();
}
