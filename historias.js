// Histórias da família. Cada uma diz de onde vem e o quanto dá para confiar.
// nivel = chave de NIVEIS; p = pessoa que abre na árvore; q = pergunta ligada à história.
// {da onedia: Onedia} vira "da sua avó Onedia" quando ela é antepassada de quem lê, e "da Onedia" quando não é.
// {o antoniovelho| o desta árvore} usa o texto depois da barra quando não é.
const CONTADO = "fam";

const HISTORIAS = [
  {
    titulo: "O primo que fundou um jornal", capa: "--g2", nivel: CONTADO, p: "alexandre", q: "q-jornal",
    texto: [
      "Lucas Boquady era neto do Alexandre Bonfim e primo {da onedia: Onedia}. A família conta que ele e um sócio fundaram em 1928 o Rio Poti, o primeiro jornal de Crateús.",
      "Em 1933 ele foi embora a cavalo, com a mulher e dois filhos. Estudou Direito em Goiás, foi promotor e morreu em Brasília, em 1981."
    ],
    confia: "Só uma página da família conta isso. Não achamos outra fonte sobre o jornal.",
    fontes: [["Página sobre o Lucas Boquady", "https://boquady.blogspot.com/2009/11/o-pai-boquady-do-escritor.html"]],
    desenho: `<rect x="70" y="12" width="112" height="88" transform="rotate(7 126 56)" fill="none" stroke="currentColor" stroke-width="4"/>
      <g transform="rotate(-4 116 58)"><rect x="56" y="12" width="122" height="92" fill="currentColor"/>
      <text x="117" y="37" text-anchor="middle" font-family="Alfa Slab One,Rockwell,serif" font-size="22" fill="var(--capa)">RIO POTI</text>
      <rect x="66" y="54" width="44" height="30" fill="var(--capa)"/>
      <path d="M66 45h102M118 57h50M118 66h50M118 75h50M118 84h34M66 94h102" stroke="var(--capa)" stroke-width="4"/></g>`
  },
  {
    titulo: "A história da família, escrita à mão", capa: "--g3", nivel: CONTADO, p: "antoniovelho", q: "q-cronica",
    texto: [
      "Em novembro de 1897, o pai do Lucas, Clementino Ferreira Barros, escreveu uma crônica sobre os antepassados. Ela volta uns 150 anos no tempo. Um parente descreveu uma cópia com cerca de dez folhas de papel almaço, já desbotada.",
      "Clementino era genro do Alexandre. Com um cunhado e com Antonio Rodrigues Leitão, que deve ser {o antoniovelho| o Antônio mais velho desta árvore}, comprou as terras do Riacho do Mato."
    ],
    confia: "Duas páginas de parentes falam da crônica. Ainda não lemos o texto dela.",
    fontes: [["Página sobre o Clementino", "https://boquady.blogspot.com/2009/11/o-avo-clementino-de-boquady.html"], ["Quem viu uma cópia", "http://juniorbonfim.blogspot.com/2010/12/ainda-sobre-o-livro-de-maria-olivia.html"]],
    desenho: `<g transform="rotate(-5 104 60)"><rect x="50" y="14" width="106" height="90" fill="currentColor"/>
      <path d="M60 32q5-8 10 0t10 0 10 0 10 0 10 0 10 0 10 0 10 0M60 48q5-8 10 0t10 0 10 0 10 0 10 0 10 0 10 0M60 64q5-8 10 0t10 0 10 0 10 0 10 0M60 80q5-8 10 0t10 0 10 0" fill="none" stroke="var(--capa)" stroke-width="3.5"/></g>
      <path d="M212 6C176 10 142 40 130 80l-8 17 12-10c38-4 72-34 78-81Z" fill="currentColor" stroke="var(--capa)" stroke-width="4"/>
      <path d="M200 18C172 36 150 58 132 86" fill="none" stroke="var(--capa)" stroke-width="3.5"/>`
  },
  {
    titulo: "Seis irmãos casados com seis primos", capa: "--g1", nivel: "prov", p: "rosaria", q: "q-livro",
    texto: [
      "Izabel casou com Alexandre Bonfim. Josefa, irmã dela, casou com Joaquim Bezerra. Seis filhos de um casal casaram com seis filhos do outro.",
      "Sebastião e Rosária, os pais {da onedia: Onedia}, devem ser um desses seis casais. Em 1890 eles batizaram um filho, e os padrinhos foram o pai dele e a mãe dela. A história abre o livro Bonfim e Bezerra – No início uma só família, de 2010."
    ],
    confia: "O livro conta, e um casamento de 1889 ajuda a provar: um filho de Josefa e uma filha de Izabel precisaram de licença da igreja por serem primos-irmãos. O casamento de Sebastião e Rosária ainda não apareceu.",
    fontes: [["Trecho do livro", "https://coisasquegosto.wordpress.com/2011/04/11/uma-patria-chamada-bezerra-bonfim/"], ["Casamento de 1889", FS3 + "33S7-9P9W-GS3" + FT], ["Batismo de 1890", FS3 + "33SQ-GP9P-9SJC" + FT]],
    desenho: `<g fill="none" stroke="currentColor" stroke-width="6">${[46, 114, 182].map(x => [33, 80].map(y => `<circle cx="${x}" cy="${y}" r="14"/><circle cx="${x + 17}" cy="${y}" r="14"/>`).join("")).join("")}</g>`
  },
  {
    titulo: "Como nasceu o nome Bonfim", capa: "--g1", nivel: CONTADO, p: "alexandre", q: "q-nome",
    texto: [
      "Conta-se que o Alexandre nasceu Ferreira Santiago. Uma tia que morava atrás da igreja teria trocado o nome dele para Bonfim. A igreja era a do Senhor do Bonfim, padroeiro de Crateús.",
      "Em 13 de junho de 1848, ainda solteiro, ele já assinava Bomfim. Foi testemunha do casamento de um Evaristo Ferreira Santiago, que pode ter sido irmão dele."
    ],
    confia: "A troca do nome é tradição. A assinatura de 1848 está no livro da igreja.",
    fontes: [["Texto sobre a tradição", "http://juniorbonfim.blogspot.com/2017/07/feliz-aniversario-crateus.html"], ["Casamento de 1848", FS3 + "33S7-9P9W-C6Z" + FT]],
    desenho: `<path d="M120 3v20M112 10h16M28 105h184" stroke="currentColor" stroke-width="5"/>
      <path d="M78 52 120 22l42 30v53H78ZM56 105V42l14-18 14 18v63ZM156 105V42l14-18 14 18v63Z" fill="currentColor"/>
      <path d="M109 105V84a11 11 0 0 1 22 0v21ZM65 52h10v16H65ZM165 52h10v16h-10Z" fill="var(--capa)"/><circle cx="120" cy="50" r="7" fill="var(--capa)"/>`
  },
  {
    titulo: "Choveu no aniversário da Missanta", capa: "--g2", nivel: CONTADO, p: "sebastiao", q: "q-missanta",
    texto: [
      "Missanta era o apelido da Raimunda Rodrigues Bonfim (1920–2012). O marido dela, o Têtêro, era filho do Sebastião e deve ter sido irmão {da onedia: Onedia}. O casal morou na fazenda Mondubim, que o Sebastião fundou.",
      "Uma filha dizia que só faltava um milagre para provar que a mãe era santa: chover na festa dos 90 anos, no calor de outubro. Choveu."
    ],
    confia: "Um neto dela contou a história num jornal de Crateús. Falta o documento que mostra Têtêro e Onedia como irmãos.",
    fontes: [["Crônica sobre a Missanta", "http://juniorbonfim.blogspot.com/2012/11/missanta-bonfim-raimunda-rodrigues.html"], ["Quem fundou o Mondubim", "http://juniorbonfim.blogspot.com/2012/11/comentarios-sobre-missanta.html"]],
    desenho: `<path d="M72 54a17 17 0 0 1 2-34 26 26 0 0 1 47-9 21 21 0 0 1 36 13 15 15 0 0 1 3 30Z" fill="currentColor"/>
      <path d="M76 64l-8 15M66 88l-7 13M98 64l-8 15M150 64l-8 15M172 64l-8 15M186 84l-8 15M162 88l-7 13" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
      <path d="M118 107V68M118 95h-17V82M118 89h17V77" fill="none" stroke="currentColor" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`
  },
  {
    titulo: "A letra do Vicente", capa: "--g3", nivel: "doc", p: "vicente", q: "q-leitao",
    texto: [
      "Em 1879, Vicente José Leitão assinou o próprio nome no inventário do sogro, em São Benedito. É a assinatura mais antiga de um Leitão desta árvore que encontramos. Muitos dos herdeiros não sabiam assinar.",
      "Outro papel que vale ver é o batismo {do sebastiao: Sebastião}, de 4 de setembro de 1864."
    ],
    confia: "Lemos os dois documentos. Para ver as imagens é preciso entrar no FamilySearch, com uma conta gratuita.",
    fontes: [["Assinatura de 1879", FS3 + "3QHK-LQ98-XCN1" + FT], ["Batismo de 1864", FS3 + "33S7-9P9P-9353" + FT]],
    desenho: `<rect x="62" y="10" width="112" height="94" fill="currentColor"/>
      <path d="M74 24h88M74 34h88M74 44h88M74 54h60" stroke="var(--capa)" stroke-width="4"/>
      <path d="M74 86c5-22 13-22 9-4s9 6 13-4 4 12 11 3 7 6 14 0" fill="none" stroke="var(--capa)" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M150 84l-9 24 13-5 7 7 4-26Z" fill="currentColor" stroke="var(--capa)" stroke-width="3"/><circle cx="156" cy="78" r="15" fill="var(--capa)" stroke="currentColor" stroke-width="4"/><circle cx="156" cy="78" r="6" fill="currentColor"/>`
  }
];

// Perguntas que só aparecem junto das histórias.
PERGUNTAS.push(
  { id: "q-jornal", p: "alexandre", soHistoria: true, q: "Alguém guarda um exemplar do jornal Rio Poti ou conheceu o Lucas Boquady?" },
  { id: "q-nome", p: "alexandre", soHistoria: true, q: "O que se contava na família sobre o nome Bonfim?" },
  { id: "q-missanta", p: "sebastiao", soHistoria: true, q: "Você conheceu a Missanta, o Têtêro ou a fazenda Mondubim?" }
);
