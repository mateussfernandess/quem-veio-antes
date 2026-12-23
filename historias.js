// Histórias da família. Cada uma diz de onde vem e o quanto dá para confiar.
// nivel = chave de NIVEIS ou CRONICA (texto de cronista, com enfeite literário); p = pessoa que abre na árvore; q = pergunta ligada à história.
// {da onedia: Onedia} vira "da sua avó Onedia" quando ela é antepassada de quem lê, e "da Onedia" quando não é.
// {o antoniovelho| o desta árvore} usa o texto depois da barra quando não é.
const CONTADO = "fam", CRONICA = { nome: "Contado em crônica", forca: 2 };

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
    titulo: "O café do espião", capa: "--g1", nivel: CRONICA, p: "annaizabel", q: "q-isabel",
    texto: [
      "Em janeiro de 1926, Crateús esperava o ataque da Coluna Prestes. Um mendigo manco pediu esmola no casarão da Rua João Tomé, 290. Dona Isabel Bonfim Leitão serviu água, café e bolo, e estranhou os bons modos dele.",
      "Era o capitão Pretinho, espião dos revoltosos. O tiroteio começou às três da madrugada."
    ],
    confia: "O professor Raimundo Cândido contou isso numa crônica. A Isabel pode ser a Anna Izabel desta árvore, que tinha uns 64 anos, mas é só um palpite: havia outras Isabéis entre os Bonfim.",
    fontes: [["O Trem do medo", "https://academiadeletrasdecrateus.blogspot.com/2013/06/o-trem-do-medo.html"], ["O Casarão do Crime", "https://academiadeletrasdecrateus.blogspot.com/2013/06/o-casarao-do-crime.html"]],
    desenho: `<path d="M66 46h92v30a28 28 0 0 1-28 28H94a28 28 0 0 1-28-28Z" fill="currentColor"/>
      <path d="M158 54h10a14 14 0 0 1 0 28h-12" fill="none" stroke="currentColor" stroke-width="8"/><path d="M48 109h128" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
      <path d="M92 38q-8-9 0-17t0-16M112 38q-8-9 0-17t0-16M132 38q-8-9 0-17t0-16" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M78 70q17-15 34 0-17 15-34 0ZM114 70q17-15 34 0-17 15-34 0Z" fill="var(--capa)"/><circle cx="95" cy="70" r="5" fill="currentColor"/><circle cx="131" cy="70" r="5" fill="currentColor"/>`
  },
  {
    titulo: "A bezerra que era onça", capa: "--g2", nivel: CRONICA, p: "antoniovelho", q: "q-vaqueiros",
    texto: [
      "Perto do Riacho do Mato, um boi de engenho ficou bravo e ninguém pegava. Zequinha Leitão tentou no Anu, o cavalo do irmão Manelzim, e voltou sem nada. No outro dia, a mata veio abaixo. Acharam o boi amarrado e o Zequinha sentado no chão, sem fôlego.",
      "Já o Antônio Leitão tinha fama de mentir com arte. Um dia avisou ao pai, Manoel, que deixara uma bezerra amarrada na serra. Foram buscar, e era uma onça."
    ],
    confia: "Um seleiro do Curral Velho contou ao professor Raimundo Cândido. Quem comprou terras no Riacho do Mato foi {o antoniovelho: Antônio| o Antônio mais velho desta árvore}. Ainda não sabemos de quem esses outros Leitão eram filhos.",
    fontes: [["Crônica sobre o seleiro Antônio Vieira", "https://raimundocandidoescritor.blogspot.com/2018/03/antonio-vieira-da-vitoria-um-seleiro.html"]],
    desenho: `<path d="M84 34C54 34 40 22 38 4c12 12 26 14 50 14h64c24 0 38-2 50-14-2 18-16 30-46 30Z" fill="currentColor"/>
      <path d="M88 28h64l-8 50-12 28h-24L96 78Z" fill="currentColor"/><path d="M88 40 62 50l26 8ZM152 40l26 10-26 8Z" fill="currentColor"/>
      <circle cx="105" cy="54" r="5" fill="var(--capa)"/><circle cx="135" cy="54" r="5" fill="var(--capa)"/><path d="M111 94h5M124 94h5" stroke="var(--capa)" stroke-width="5" stroke-linecap="round"/>
      <path d="M96 78h48" stroke="var(--capa)" stroke-width="5"/><path d="M144 78c30 0 26 28 52 22s18-30 34-24" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>`
  },
  {
    titulo: "A casa grande do Curral Velho", capa: "--g3", nivel: CRONICA, p: "onedia", q: "q-casagrande",
    texto: [
      "A casa grande dos Bonfim ficava na beira do Riacho Serrote. Era de taipa, com o madeirame amarrado em couro cru. A sala dava para o nascente e para uma várzea de oiticicas.",
      "Ali, Joaquim Ferreira Bonfim chamou uma moça da família, Rosa Ferreira de Morais, para dar aula às crianças. Naquele tempo os fazendeiros contratavam professora por quatro meses."
    ],
    confia: "Contam isso o professor Raimundo Cândido e uma neta do Joaquim. A árvore diz que a Onedia nasceu no Curral Velho. Falta saber o parentesco dela com o Joaquim.",
    fontes: [["Samuel, um Bonfim astuto", "https://academiadeletrasdecrateus.blogspot.com/2013/10/samuel-um-bonfim-astuto.html"], ["O centenário de Rosa Morais", "https://academiadeletrasdecrateus.blogspot.com/2013/10/o-centenario-de-rosa-morais.html"]],
    desenho: `<circle cx="198" cy="26" r="15" fill="currentColor"/><path d="M198 1v5M198 46v6M173 26h-6M223 26h6M180 8l-4-4M216 8l4-4M216 44l4 4" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
      <path d="M24 56 58 20h84l34 36Z" fill="currentColor"/><path d="M36 60h128v44H36Z" fill="currentColor"/><path d="M50 68h20v18H50ZM130 68h20v18h-20ZM88 68h24v36H88Z" fill="var(--capa)"/>
      <path d="M28 56v48M172 56v48" stroke="currentColor" stroke-width="6"/><path d="M14 107h212" stroke="currentColor" stroke-width="6" stroke-linecap="round"/><path d="M46 46l18-19M72 46l12-19M100 46V27M128 46l-12-19M154 46l-18-19" stroke="var(--capa)" stroke-width="3"/>`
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
      "Missanta era o apelido da Raimunda Rodrigues Bonfim (1920–2012). O marido dela, o Têtêro, era filho do Sebastião e deve ter sido irmão {da onedia: Onedia}. O casal morou na fazenda Mondubim, que o Sebastião fundou. Um neto {da onedia: Onedia} lembra que era a última fazenda antes da do avô dele, o Antônio Leitão.",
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
  { id: "q-missanta", p: "sebastiao", soHistoria: true, q: "Você conheceu a Missanta, o Têtêro ou a fazenda Mondubim?" },
  { id: "q-isabel", p: "annaizabel", soHistoria: true, q: "Quem era a Dona Isabel Bonfim Leitão, da Rua João Tomé? Filha ou esposa de quem?" },
  { id: "q-vaqueiros", p: "antoniovelho", soHistoria: true, q: "De quem eram filhos o Manelzim, o Zequinha e o Antônio Leitão, vaqueiros?" },
  { id: "q-casagrande", p: "onedia", soHistoria: true, q: "Você conheceu a casa grande do Curral Velho? Alguém tem foto?" }
);
