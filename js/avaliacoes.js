// ===== AVALIAÇÕES DO GOOGLE =====
// Preencha com avaliações REAIS, copiadas do Google. Enquanto estiver vazio, a seção não aparece no site.
// Para ver como fica, abra a página com ?exemplo no fim do endereço.
const AVALIACOES = {
  nota: "", // Ex.: "4,9"
  total: "", // quantidade de avaliações. Ex.: "32"
  link: "", // link do perfil da empresa no Google
  comentarios: [
    // { nome: "Nome no Google", estrelas: 5, texto: "Comentário completo" },
  ],
  frases: [
    // "Trecho curto de outra avaliação",
  ],
};
{
  const exemplo = new URLSearchParams(location.search).has("exemplo");
  const dados = exemplo
    ? {
        nota: "0,0",
        total: "00",
        link: "#avaliacoes",
        comentarios: [
          { nome: "Nome do cliente", estrelas: 5, texto: "Aqui entra o comentário do cliente, copiado do Google do jeito que ele escreveu." },
          { nome: "Outro cliente", estrelas: 5, texto: "Aqui entra um segundo comentário. Os dois cards ficam da mesma altura, mesmo com textos de tamanhos diferentes, como neste exemplo." },
        ],
        frases: ["Trecho curto de uma avaliação", "Outro trecho curto, um pouco maior", "Mais um trecho"],
      }
    : AVALIACOES;
  const secao = document.querySelector("#avaliacoes");
  const G =
    '<svg class="g" viewBox="0 0 48 48" role="img" aria-label="Google"><path fill="#EA4335" d="M24 9.5c3.5 0 6.700 1.200 9.200 3.600l6.900-6.900C35.900 2.400 30.500 0 24 0 14.600 0 6.500 5.400 2.600 13.200l8 6.200C12.400 13.700 17.700 9.500 24 9.500z"/><path fill="#4285F4" d="M47 24.600c0-1.600-.2-3.100-.4-4.600H24v9h12.900c-.6 3-2.300 5.500-4.800 7.200l7.700 6C44.400 38 47 31.900 47 24.600z"/><path fill="#FBBC05" d="M10.500 28.600c-.5-1.500-.8-3-.8-4.600s.3-3.100.8-4.600l-8-6.200C.9 16.500 0 20.100 0 24s.9 7.500 2.600 10.800l7.900-6.200z"/><path fill="#34A853" d="M24 48c6.500 0 11.900-2.100 15.900-5.800l-7.700-6c-2.200 1.500-4.900 2.300-8.200 2.300-6.300 0-11.600-4.200-13.500-9.900l-8 6.200C6.500 42.600 14.600 48 24 48z"/></svg>';
  // Os textos entram por textContent, então aspas e símbolos dos comentários não quebram a página.
  const el = (tag, classe, texto, html) => {
    const e = document.createElement(tag);
    if (classe) e.className = classe;
    if (html) e.innerHTML = html;
    if (texto) e.append(texto);
    return e;
  };
  const estrelas = (n) => {
    const e = el("span", "estrelas");
    e.style.setProperty("--cheias", (n / 5) * 100 + "%");
    e.setAttribute("role", "img");
    e.setAttribute("aria-label", String(n).replace(".", ",") + " de 5 estrelas");
    return e;
  };
  if (dados.nota || dados.comentarios.length || dados.frases.length) {
    const grade = secao.querySelector(".avaliacoes");
    if (exemplo) secao.querySelector("h2").after(el("p", "aviso", "Modelo de exemplo: estes textos não são avaliações reais."));
    if (dados.nota) {
      const r = el("div", "resumo");
      r.append(el("div", "origem", "Avaliações no Google", G));
      const n = el("div", "nota");
      n.append(el("strong", "", dados.nota), estrelas(exemplo ? 5 : parseFloat(dados.nota.replace(",", "."))));
      r.append(n);
      if (dados.total) r.append(el("p", "", dados.total + " avaliações de clientes"));
      if (dados.link) {
        const a = el("a", "btn outline", "Ver todas no Google");
        a.href = dados.link;
        if (!exemplo) Object.assign(a, { target: "_blank", rel: "noopener" });
        r.append(a);
      }
      grade.append(r);
    } else grade.classList.add("sem-nota");
    const lado = el("div", "depoimentos");
    dados.comentarios.forEach((c) => {
      const f = el("figure", "depoimento"),
        topo = el("figcaption"),
        quem = el("div");
      const iniciais = c.nome.trim().split(/\s+/);
      const avatar = el("span", "avatar", (iniciais[0][0] + (iniciais.length > 1 ? iniciais.at(-1)[0] : "")).toUpperCase());
      avatar.setAttribute("aria-hidden", "true");
      quem.append(el("b", "", c.nome), estrelas(c.estrelas));
      topo.append(avatar, quem, el("span", "", "", G));
      f.append(topo, el("blockquote", "", "“" + c.texto + "”"));
      lado.append(f);
    });
    if (dados.frases.length) {
      const fr = el("div", "frases");
      dados.frases.forEach((t) => fr.append(el("q", "", t)));
      lado.append(fr);
    }
    grade.append(lado);
    secao.hidden = false;
  }
}
