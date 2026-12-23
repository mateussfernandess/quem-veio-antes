// Dados da árvore da família. Quem visita entra embaixo, pelo chegada.js.
// A confiança em cada ligação entre pais e filhos está em LIGACOES, no fim do arquivo.
// fatos = [texto, prova, link]; prova: img, idx, pub, arv, fam
const FS1 = "https://www.familysearch.org/ark:/61903/1:1:";
const FS3 = "https://www.familysearch.org/ark:/61903/3:1:";
const FT = "?view=fullText&lang=pt";

const PESSOAS = {
  hideraldo: {
    nome: "Hideraldo Dwight Leitão", curto: "Hideraldo", s: "m", pai: "francisco", mae: "francisca",
    fatos: [], falta: "A certidão de nascimento traz o nome dos pais e dos quatro avós. É o documento que prova os primeiros galhos desta árvore."
  },
  max: { nome: "Max", curto: "Max", pai: "francisco", mae: "francisca", fatos: [], falta: "A certidão de nascimento traz o nome dos pais e dos quatro avós. É o documento que prova os primeiros galhos desta árvore." },
  tete: { nome: "Teté", curto: "Teté", pai: "francisco", mae: "francisca", fatos: [], falta: "A certidão de nascimento traz o nome dos pais e dos quatro avós. É o documento que prova os primeiros galhos desta árvore." },
  marcia: { nome: "Marcia", curto: "Marcia", pai: "francisco", mae: "francisca", fatos: [], falta: "A certidão de nascimento traz o nome dos pais e dos quatro avós. É o documento que prova os primeiros galhos desta árvore." },
  magda: { nome: "Magda", curto: "Magda", pai: "francisco", mae: "francisca", fatos: [], falta: "A certidão de nascimento traz o nome dos pais e dos quatro avós. É o documento que prova os primeiros galhos desta árvore." },
  chico: { nome: "Chico", curto: "Chico", pai: "francisco", mae: "francisca", fatos: [], falta: "A certidão de nascimento traz o nome dos pais e dos quatro avós. É o documento que prova os primeiros galhos desta árvore." },

  // pais
  francisco: {
    nome: "Francisco José Bonfim Leitão", curto: "Francisco José", datas: "1937 a 2006", s: "m", pai: "antonio1917", mae: "onedia",
    fatos: [
      ["Nasceu em 22/3/1937 e foi registrado no cartório de Crateús.", "fam"],
      ["Morreu em Brasília, em 30/11/2006, e está no cemitério Campo da Esperança.", "arv"]
    ],
    falta: "Falta ver a certidão de nascimento ou a de óbito. Qualquer uma delas prova quem eram os pais dele."
  },
  francisca: {
    nome: "Francisca Artemy de Melo Leitão", curto: "Francisca Artemy", s: "f", pai: "raimundo", mae: "raimunda",
    fatos: [
      ["Teve seis filhos: Hideraldo, Max, Teté, Marcia, Magda e Chico.", "fam"],
      ["Não pesquisamos documentos de pessoas vivas.", ""]
    ],
    falta: "O que ela lembra dos pais e dos avós vale muito: o lado dela é o que tem mais nomes em branco."
  },

  // avós
  antonio1917: {
    nome: "Antônio Rodrigues Leitão", curto: "Antônio Leitão", datas: "1917 a 2011", s: "m", pai: "antonio1883", mae: "mariarodrigues",
    fatos: [
      ["Nasceu em 6/6/1917 e foi batizado em Crateús.", "idx", FS1 + "6FDN-5BM1"],
      ["Casou com Onedia em Crateús, em 1936. Precisaram de licença da igreja porque eram parentes.", "img", FS3 + "33SQ-GP9W-N3M" + FT],
      ["Morreu em Crateús.", "fam"],
      ["A árvore diz que ele morreu em 17/5/2011.", "arv"]
    ],
    falta: "Falta o documento que diz que ele é pai do Francisco José. Também não achamos o registro da morte dele."
  },
  onedia: {
    nome: "Onedia Esther Moreira Bonfim", curto: "Onedia", datas: "1914 a 1993", s: "f", pai: "sebastiao", mae: "rosaria",
    fatos: [
      ["Tinha 22 anos quando casou, em 1936. O termo diz que era filha de Sebastião e Rosária.", "img", FS3 + "33SQ-GP9W-N3M" + FT],
      ["Nasceu em 1/5/1914, no Curral Velho.", "arv"],
      ["Morreu em Brasília.", "fam"],
      ["A árvore diz que ela morreu em 1993, mas traz duas datas, 5/1 e 1/5.", "arv"]
    ],
    falta: "Falta a data certa da morte. A certidão de óbito deve estar num cartório de Brasília."
  },
  raimundo: {
    nome: "Raimundo Batista de Melo", curto: "Raimundo de Melo", datas: "nascido em 1904", s: "m", pai: "manoel", mae: "mariapereira",
    fatos: [
      ["Nasceu em Crateús, em 8/1/1904. Era agricultor, sabia escrever e tinha 1,75 m. Está no certificado de reservista dele, de 1941.", "cop"],
      ["Casou no civil com Raimunda em 23/11/1933. O índice dá 44 anos a ele, mas pelo certificado eram 29.", "idx", FS1 + "X9YW-8HQJ"]
    ],
    // regra da família: só entra imagem de documento de quem já morreu
    imagens: [{ src: "raimundo-reservista-1941.webp", largura: 1086, altura: 1448, titulo: "Certificado de reservista, 1941", legenda: "Cópia restaurada, enviada pela família. Falta ver o papel original.",
      descreve: "Certificado de reservista de 3ª categoria do Ministério da Guerra em nome de Raimundo Batista de Melo, com foto dele de farda, filiação, data de nascimento e assinatura do chefe da 25ª C.R." }],
    falta: "O certificado cita Fortaleza, em 1941. Não sabemos se ele morou lá, nem quando e onde morreu."
  },
  raimunda: {
    nome: "Raimunda Rodrigues da Silva", curto: "Raimunda", datas: "nascida por volta de 1903", s: "f", pai: "joserodrigues", mae: "raimundanonata",
    fatos: [
      ["Nasceu em Crateús e casou com Raimundo em 23/11/1933.", "idx", FS1 + "X9YW-8HQJ"]
    ],
    falta: "Não sabemos quando nem onde ela morreu, nem se teve irmãos."
  },

  // bisavós
  antonio1883: {
    nome: "Antônio Rodrigues do Bonfim Leitão", curto: "Antônio do Bonfim Leitão", datas: "1883 a 1963", s: "m", pai: "antoniovelho", mae: "annaizabel",
    fatos: [
      ["Nasceu em 3/1/1883 e foi batizado em Crateús em 25/3. O padrinho foi Vicente José Leitão, o avô.", "img", FS3 + "33S7-9P9P-992F" + FT],
      ["Casou com Maria Rodrigues em 20/6/1908, na fazenda Ipueira Cercada.", "img", FS3 + "33SQ-GP9W-G32" + FT],
      ["Morreu em Crateús, em 28/1/1963, com 80 anos.", "idx", FS1 + "6553-CWH1"]
    ],
    falta: "Histórias e fotos dele ajudam. O resto já tem documento."
  },
  mariarodrigues: {
    nome: "Maria Rodrigues do Espírito Santo", curto: "Maria Rodrigues", datas: "cerca de 1884 a cerca de 1922", s: "f", pai: "raimundocosta", mae: "mariaanna",
    fatos: [
      ["Casou com Antônio em 20/6/1908, na fazenda Ipueira Cercada.", "img", FS3 + "33SQ-GP9W-G32" + FT],
      ["As datas de nascimento e morte são estimativas.", "arv"]
    ],
    falta: "Ela parece ter morrido cedo. Alguém contava como foi e quem criou os filhos?"
  },
  sebastiao: {
    nome: "Sebastião Moreira do Bonfim", curto: "Sebastião Bonfim", datas: "1864 a 1939", s: "m", pai: "alexandre", mae: "izabel",
    fatos: [
      ["Nasceu em 4/6/1864 e foi batizado em Crateús em 4/9/1864.", "img", FS3 + "33S7-9P9P-9353" + FT],
      ["Em 1890 batizou o filho Manoel. Os padrinhos foram o Alexandre, pai dele, e a Josefa, mãe da Rosária.", "img", FS3 + "33SQ-GP9P-9SJC" + FT],
      ["Morreu em Crateús, em 21/5/1939, com 75 anos.", "idx", FS1 + "6YG2-K1Q4"],
      ["Fundou a fazenda Mondubim, perto de Crateús, depois tocada pelo filho conhecido como Têtêro.", "pub", "http://juniorbonfim.blogspot.com/2012/11/comentarios-sobre-missanta.html"]
    ],
    falta: "Procuramos o casamento dele com Rosária no livro de Crateús e não achamos."
  },
  rosaria: {
    nome: "Rosária Fernandes Bezerra", curto: "Rosária Bezerra", datas: "cerca de 1872 a 1941", s: "f", pai: "joaquimbezerra", mae: "josefacarmo",
    fatos: [
      ["Morreu em Crateús, em 11/6/1941, com 69 anos.", "idx", FS1 + "652Y-WX3F"],
      ["Os registros de nascimento dos filhos nomeiam os pais dela.", "idx", FS1 + "6V4G-1Q9K"]
    ],
    falta: "Ela e Sebastião deviam ser primos-irmãos: um irmão dela e uma irmã dele precisaram de licença por isso, em 1889. Alguém da família falava disso?"
  },
  manoel: {
    nome: "Manoel Baptista Vieira", curto: "Manoel Vieira", datas: "nascido em 1864", s: "m", pai: "joaobaptista", mae: "josefasenna",
    fatos: [
      ["Nasceu em 8/9/1864 e foi batizado em outubro, em Ipueiras. Também aparece como Manoel de Paiva Vieira.", "img", FS3 + "33S7-9P3Q-JG5" + FT]
    ],
    falta: "Não sabemos quando morreu, nem por que ora assinava Baptista, ora Paiva."
  },
  mariapereira: {
    nome: "Maria Pereira de Mello", curto: "Maria Pereira", s: "f", pai: "pais_mariapereira",
    fatos: [
      ["Já batizava um filho em 9/2/1890.", "idx", FS1 + "6JZN-WQJW"],
      ["Em 1933 deram a ela 57 anos. Pela data do batismo, devia ser mais velha.", "idx", FS1 + "X9YW-8HQJ"]
    ],
    falta: "Os pais dela são desconhecidos. É dela que vem o sobrenome Melo."
  },
  joserodrigues: {
    nome: "José Rodrigues da Silva", curto: "José Rodrigues", s: "m", pai: "pais_joserodrigues",
    fatos: [["Só conhecemos o nome, pelo casamento da filha em 1933.", "idx", FS1 + "X9YW-8HQJ"]],
    falta: "Falta tudo: de onde era, quando nasceu, quem eram os pais."
  },
  raimundanonata: {
    nome: "Raimunda Nonata de Souza", curto: "Raimunda Nonata", s: "f", pai: "pais_raimundanonata",
    fatos: [["Só conhecemos o nome, pelo casamento da filha em 1933.", "idx", FS1 + "X9YW-8HQJ"]],
    falta: "Falta tudo: de onde era, quando nasceu, quem eram os pais."
  },

  // trisavós
  antoniovelho: {
    nome: "Antônio Rodrigues da Silva Leitão", curto: "Antônio, o velho", datas: "cerca de 1853 a 1932", s: "m", pai: "vicente", mae: "delfina",
    fatos: [
      ["Três nascimentos registrados em 1917 dão Vicente José e Delfina como os pais dele.", "idx", FS1 + "6V4J-TQNS"],
      ["Comprou as terras do Riacho do Mato com um cunhado e um concunhado.", "pub", "https://boquady.blogspot.com/2009/11/o-avo-clementino-de-boquady.html"],
      ["Nasceu em São Benedito em 1853 e morreu em Crateús em 1932.", "arv"]
    ],
    falta: "O casamento dele diria de onde a família veio. Procuramos no livro de Crateús e não achamos. Pode ter sido em São Benedito."
  },
  annaizabel: {
    nome: "Anna Izabel Moreira do Bonfim", curto: "Anna Izabel", datas: "cerca de 1862 a 1949", s: "f", pai: "alexandre", mae: "izabel",
    fatos: [
      ["Foi sepultada em Crateús em 11/3/1949, com 86 anos. Era viúva e deixou nove filhos.", "img", FS3 + "33S7-9P9H-9NFP" + FT],
      ["Era irmã do Sebastião, pai da Onedia. Por isso o Antônio e a Onedia eram parentes.", "idx", FS1 + "6V4G-1Q9K"]
    ],
    falta: "Falta o batismo. A árvore diz que nasceu em 29/9/1863, mas o Sebastião nasceu só oito meses depois. Quem nasceu antes de 1949 pode ter conhecido a Anna Izabel."
  },
  raimundocosta: {
    nome: "Raimundo Rodrigues da Costa", curto: "Raimundo da Costa", s: "m", pai: "joaquimcosta", mae: "clemencia",
    fatos: [["Casou em 27/9/1882, no sítio Duas Grotas. O termo nomeia os pais dos dois noivos.", "img", FS3 + "33SQ-GP9W-PG4" + FT]],
    falta: "Falta ver a imagem que confirma que Maria Rodrigues era filha dele."
  },
  mariaanna: {
    nome: "Maria Anna da Assunção", curto: "Maria da Assunção", s: "f", pai: "galdino", mae: "felippa",
    fatos: [["Casou em 27/9/1882, no sítio Duas Grotas. Também aparece como Maria Felícia.", "img", FS3 + "33SQ-GP9W-PG4" + FT]],
    falta: "Falta ver a imagem que confirma que Maria Rodrigues era filha dela."
  },
  alexandre: {
    nome: "Alexandre Ferreira do Bonfim", curto: "Alexandre Bonfim", datas: "cerca de 1821 a 1894", s: "m", pai: "filippe", mae: "florencia",
    fatos: [
      ["Era pai do Sebastião e da Anna Izabel. Por isso o nome dele pode aparecer duas vezes na árvore.", "idx", FS1 + "6YG8-G77N"],
      ["Em 1848, ainda solteiro, já assinava Bomfim, como testemunha de um casamento em Crateús.", "img", FS3 + "33S7-9P9W-C6Z" + FT],
      ["Viúvo da Izabel, casou de novo em 25/4/1876, com Rosa Maria da Conceição. O termo diz que ele era natural de Crateús.", "img", FS3 + "33S7-9P9W-GCV" + FT],
      ["Morreu em Crateús, em outubro de 1894, com 73 anos.", "img", FS3 + "33SQ-GP9C-SNJ" + FT],
      ["Era procurador da Câmara de Crateús quando morreu.", "pub", "https://archive.org/details/geneagrafia-e-historia-de-cratheus-ismar-de-melo-torres-1996"],
      ["É o ponto de partida do livro Bonfim e Bezerra, de 2010.", "pub", "http://juniorbonfim.blogspot.com/2010/12/ainda-sobre-o-livro-de-maria-olivia.html"],
      ["Conta-se que nasceu Ferreira Santiago e que uma tia trocou o nome para Bonfim, por devoção.", "pub", "http://juniorbonfim.blogspot.com/2017/07/feliz-aniversario-crateus.html"]
    ],
    falta: "Falta um documento com os pais dele e com o nome antigo, Ferreira Santiago."
  },
  izabel: {
    nome: "Izabel Fernandes Moreira", curto: "Izabel Moreira", datas: "cerca de 1834 a 1875", s: "f", pai: "josefernandes", mae: "mariamagdalena",
    fatos: [
      ["Morreu em Crateús, em 24/4/1875, com 41 anos. O filho Sebastião tinha dez.", "img", FS3 + "33SQ-GP9C-3QP" + FT],
      ["Primeira mulher conhecida do Alexandre. Um ano depois ele casou de novo.", "img", FS3 + "33S7-9P9W-GCV" + FT]
    ],
    falta: "Falta o documento que diz quem eram os pais dela."
  },
  joaquimbezerra: {
    nome: "Joaquim Alves Bezerra", curto: "Joaquim Bezerra", s: "m",
    fatos: [
      ["Aparece como avô nos registros dos filhos de Sebastião e Rosária.", "idx", FS1 + "6V4K-HXCX"],
      ["Já tinha morrido em junho de 1889, quando o filho Pedro casou com uma filha do Alexandre.", "img", FS3 + "33S7-9P9W-GS3" + FT],
      ["O livro da família conta que seis filhos dele casaram com seis filhos do Alexandre.", "pub", "https://coisasquegosto.wordpress.com/2011/04/11/uma-patria-chamada-bezerra-bonfim/"]
    ],
    falta: "Os pais dele devem estar no livro Bonfim e Bezerra."
  },
  josefacarmo: {
    nome: "Josefa Maria do Carmo", curto: "Josefa do Carmo", s: "f",
    fatos: [
      ["Aparece como avó nos registros dos filhos de Sebastião e Rosária.", "idx", FS1 + "6V4K-HXCX"],
      ["O livro da família diz que ela era irmã da Izabel, mulher do Alexandre.", "pub", "https://coisasquegosto.wordpress.com/2011/04/11/uma-patria-chamada-bezerra-bonfim/"],
      ["Em 1889, um filho dela e uma filha da Izabel casaram com licença da igreja, por serem primos-irmãos.", "img", FS3 + "33S7-9P9W-GS3" + FT],
      ["Em 1890 foi madrinha do Manoel, filho de Sebastião e Rosária.", "img", FS3 + "33SQ-GP9P-9SJC" + FT]
    ],
    falta: "Se era mesmo irmã da Izabel, os pais das duas são os mesmos. Falta o documento."
  },
  joaobaptista: {
    nome: "João Baptista Vieira", curto: "João Vieira", s: "m", pai: "pais_joaobaptista",
    fatos: [["Pediu licença à igreja para casar em junho de 1863, na Serra dos Cocos: ele e a noiva eram primos.", "img", FS3 + "33SQ-GPSP-9HJV"]],
    falta: "Os pais dele são desconhecidos."
  },
  josefasenna: {
    nome: "Josefa de Senna Vieira", curto: "Josefa de Senna", s: "f", pai: "pais_josefasenna",
    fatos: [["Era prima do marido, João Baptista Vieira. A licença para casar é de junho de 1863.", "img", FS3 + "33SQ-GPSP-9HJV"]],
    falta: "Os pais dela são desconhecidos."
  },

  // tetravós
  vicente: {
    nome: "Vicente José Leitão", curto: "Vicente José Leitão", s: "m", pai: "josecostaleitao", mae: "isabelgoncalves",
    fatos: [
      ["Batizou filhos em Ipueiras em 1870 e 1872.", "img", FS3 + "33S7-9P9Q-9XX3" + FT],
      ["Assinou o próprio nome no inventário do sogro, em São Benedito, em 1879.", "img", FS3 + "3QHK-LQ98-XCN1" + FT],
      ["Devia estar vivo em 1911: um casal com o nome dele e o da mulher foi padrinho em Crateús.", "img", FS3 + "33S7-9P9C-3BL" + FT]
    ],
    falta: "É o Leitão mais antigo com documento. Temos um palpite sobre os pais dele, sem prova."
  },
  delfina: {
    nome: "Delfina Minervina de Maria", curto: "Delfina", datas: "nascida por volta de 1832", s: "f", pai: "joseribeiro", mae: "lauriana",
    fatos: [
      ["Herdou um pedaço do sítio Frecheiras, em São Benedito, em 1879. Tinha 47 anos.", "img", FS3 + "3QHN-LQ98-F1J3"],
      ["No inventário o nome dela é Delfina Virgina da Silva. Deve ser a mesma pessoa.", "img", FS3 + "3QHK-BQ98-XCD8" + FT]
    ],
    falta: "Falta um documento que traga os dois nomes juntos."
  },
  joaquimcosta: {
    nome: "Joaquim Rodrigues da Costa", curto: "Joaquim da Costa", s: "m",
    fatos: [["O casamento do filho, em 1882, o nomeia como pai.", "img", FS3 + "33SQ-GP9W-PG4" + FT]],
    falta: "A árvore do FamilySearch dá a ele pais portugueses, mas as datas não fecham. Não usamos."
  },
  clemencia: {
    nome: "Clemência Maria de Jesus", curto: "Clemência", s: "f",
    fatos: [["O casamento do filho, em 1882, a nomeia como mãe.", "img", FS3 + "33SQ-GP9W-PG4" + FT]],
    falta: "Não sabemos quem eram os pais dela."
  },
  galdino: {
    nome: "Galdino Pereira da Costa", curto: "Galdino", datas: "cerca de 1826 a 1875", s: "m",
    fatos: [["Morreu em Crateús, em 25/10/1875, com 49 anos.", "idx", FS1 + "6BCG-5YQV"]],
    falta: "Não sabemos quem eram os pais dele."
  },
  felippa: {
    nome: "Felippa Neves do Espírito Santo", curto: "Felippa", s: "f",
    fatos: [
      ["O casamento da filha, em 1882, a nomeia como mãe.", "img", FS3 + "33SQ-GP9W-PG4" + FT],
      ["Deve ser a Felippa que morreu em 13/1/1894, com 67 anos, na Ipueira Cercada. Era viúva de outro marido.", "img", FS3 + "33S7-9P9C-SD7" + FT]
    ],
    falta: "Falta provar que ela casou de novo depois da morte do Galdino. Não sabemos quem eram os pais dela."
  },
  filippe: {
    nome: "Filippe Ferreira Santiago", curto: "Filippe Santiago", s: "m",
    fatos: [
      ["Existiu: em 1848 um filho dele, Evaristo, casou em Crateús.", "img", FS3 + "33S7-9P9W-C6Z"],
      ["Em 1856 havia uma família Ferreira Santiago na fazenda Tronco, onde hoje é Independência.", "img", "https://biblioteca.interpi.pi.gov.br/Terras-war/cad-imovel.xhtml?View=f2d270fc769e5becdb4ba38d6ce92343"]
    ],
    falta: "Nenhum documento diz que ele era pai do Alexandre."
  },
  florencia: {
    nome: "Florência Maria da Conceição", curto: "Florência", s: "f",
    fatos: [["Mulher do Filippe e mãe do Evaristo, que casou em 1848.", "img", FS3 + "33S7-9P9W-C6Z"]],
    falta: "Nenhum documento diz que ela era mãe do Alexandre."
  },
  josefernandes: {
    nome: "José Fernandes Moreira", curto: "José Fernandes", s: "m",
    fatos: [["Só está na árvore do FamilySearch, e as datas de lá não combinam entre si.", "arv"]],
    falta: "Falta um documento que o ligue à Izabel."
  },
  mariamagdalena: {
    nome: "Maria Magdalena de Vasconcelos", curto: "Maria Magdalena", s: "f", mae: "clara",
    fatos: [["A crônica da família, escrita em 1897, cita uma Maria Madalena Vasconcelos entre as bisavós.", "pub", "https://boquady.blogspot.com/2009/11/o-pai-boquady-do-escritor.html"]],
    falta: "A crônica inteira pode confirmar o lugar dela na família."
  },

  // pentavós
  josecostaleitao: {
    nome: "José da Costa Leitão", curto: "José da Costa Leitão", s: "m",
    fatos: [["Batizou um filho chamado Vicente em 2/2/1834, na mesma freguesia onde o nosso Vicente batizou os filhos.", "img", FS3 + "33S7-9P9H-9Z1M" + FT]],
    falta: "É só um palpite. O nosso Vicente nunca aparece com o sobrenome da Costa."
  },
  isabelgoncalves: {
    nome: "Isabel Gonçalves Moreira", curto: "Isabel Gonçalves", s: "f",
    fatos: [["Mulher de José da Costa Leitão e mãe do Vicente batizado em 1834.", "img", FS3 + "33S7-9P9H-9Z1M" + FT]],
    falta: "É só um palpite, como o do marido."
  },
  joseribeiro: {
    nome: "José Ribeiro de Sousa", curto: "José Ribeiro", datas: "falecido em 1872", s: "m",
    fatos: [
      ["Dono do sítio Frecheiras, em São Benedito. Morreu em 7/10/1872 e deixou 16 herdeiros.", "img", FS3 + "3QHK-LQ98-X4FW"]
    ],
    falta: "Ainda não está na árvore do FamilySearch. Não sabemos quem eram os pais dele."
  },
  lauriana: {
    nome: "Lauriana Maria da Conceição", curto: "Lauriana", datas: "viva em 1879", s: "f",
    fatos: [["Segunda mulher e viúva do José Ribeiro de Sousa.", "img", FS3 + "3QHK-LQ98-X4FW"]],
    falta: "Ainda não está na árvore do FamilySearch."
  },
  clara: {
    nome: "Clara", curto: "Clara", s: "f",
    fatos: [["Um resumo da crônica de 1897 a chama de mãe da Maria Madalena Vasconcelos e irmã de Rosa Maria da Conceição.", "pub", "https://boquady.blogspot.com/2009/11/o-pai-boquady-do-escritor.html"]],
    falta: "Falta ler a crônica inteira e achar um documento."
  },

  // em branco
  pais_mariapereira: { nome: "Pais de Maria Pereira de Mello", curto: "?", fatos: [], falta: "Ninguém descobriu ainda. Se alguém lembra um nome ou apelido, já ajuda." },
  pais_joserodrigues: { nome: "Pais de José Rodrigues da Silva", curto: "?", fatos: [], falta: "Ninguém descobriu ainda. Se alguém lembra um nome ou apelido, já ajuda." },
  pais_raimundanonata: { nome: "Pais de Raimunda Nonata de Souza", curto: "?", fatos: [], falta: "Ninguém descobriu ainda. Se alguém lembra um nome ou apelido, já ajuda." },
  pais_joaobaptista: { nome: "Pais de João Baptista Vieira", curto: "?", fatos: [], falta: "Ninguém descobriu ainda. João e Josefa eram primos, então as duas famílias se encontram aqui." },
  pais_josefasenna: { nome: "Pais de Josefa de Senna Vieira", curto: "?", fatos: [], falta: "Ninguém descobriu ainda. João e Josefa eram primos, então as duas famílias se encontram aqui." }
};

// fechada = a família já respondeu; sai da lista, mas a resposta guardada continua ligada a ela
const PERGUNTAS = [
  { id: "q-certidao-sua", p: "voce", q: "Você tem a sua certidão de nascimento?", porque: "Ela traz os nomes dos seus pais e dos quatro avós, e prova os primeiros galhos de uma vez." },
  { id: "q-primos", p: "voce", q: "Quem são os seus irmãos e primos deste lado da família?", porque: "Com os nomes, a árvore abre lugar para todos. Diga também de quem cada um é filho." },
  { id: "q-pai", p: "francisco", fechada: true, q: "Em que cartório o Francisco José foi registrado, e em que dia ele nasceu?", porque: "Não há nada dele na internet. Com o cartório e a data, dá para pedir a certidão." },
  { id: "q-certidao-francisco", p: "francisco", q: "Quem tem a certidão de nascimento ou de óbito do Francisco José? Dá para mandar uma foto ao Mateus?", porque: "Já sabemos que ele nasceu em 22/3/1937 e foi registrado em Crateús. A certidão traz o nome dos pais e prova a ligação com o Antônio e a Onedia." },
  { id: "q-cemiterios", p: "onedia", q: "Em que cemitério está a Onedia, em Brasília? E o Antônio, em Crateús?", porque: "O cemitério costuma ter a data certa do enterro. No caso da Onedia, a árvore traz duas datas." },
  { id: "q-mae", p: "francisca", q: "A Artemy lembra o nome dos avós dela, dos dois lados?", porque: "No lado dela, três casais ainda estão em branco." },
  { id: "q-avos-paternos", p: "antonio1917", fechada: true, q: "Onde o Antônio e a Onedia morreram, e onde estão enterrados?", porque: "O lugar diz em que cartório está a certidão de óbito, que nomeia os filhos." },
  { id: "q-avos-maternos", p: "raimundo", q: "Quando e onde morreram o Raimundo e a Raimunda?", porque: "Temos o casamento, de 1933, e o certificado de reservista dele, que cita Fortaleza em 1941." },
  { id: "q-livro", p: "alexandre", q: "Alguém da família tem o livro Bonfim e Bezerra, de 2010?", porque: "São 496 páginas sobre os descendentes do Alexandre, e não está na internet. A autora é Maria Olívia Beserra Macedo." },
  { id: "q-cronica", p: "mariamagdalena", q: "Alguém guarda uma cópia da crônica do Clementino, de 1897?", porque: "Clementino Ferreira Barros era genro do Alexandre e escreveu sobre os antepassados. O filho dele, Lucas Boquady, morava em Brasília." },
  { id: "q-leitao", p: "vicente", q: "O que se contava sobre a origem dos Leitão?", porque: "O mais antigo com documento é o Vicente. Um lugar, um apelido ou o sobrenome “da Costa” já mudaria a busca." },
  { id: "q-parentes", p: "voce", q: "Que parentes mais velhos ainda podem contar histórias?", porque: "Diga o nome e de que lado são. Uma conversa pode valer mais que um arquivo." },
  { id: "q-fotos", p: "voce", q: "Existe foto antiga, santinho de missa ou carta guardada?", porque: "Santinho de falecimento quase sempre traz as datas certas." }
];

// Níveis de confiança, do mais forte ao mais fraco. força = quantas das 5 barras acendem.
const NIVEIS = {
  doc:  { nome: "Confirmado",             forca: 5, diz: "Abrimos o documento e ele diz isso. A leitura foi quase sempre pela transcrição automática, que às vezes erra nomes." },
  idx:  { nome: "Confirmado pelo índice", forca: 4, diz: "O registro existe e diz isso, mas só lemos o resumo indexado. Falta ver a imagem." },
  prov: { nome: "Provável",               forca: 3, diz: "Os indícios apontam para isso, mas nenhum documento diz com todas as letras." },
  arv:  { nome: "Só na árvore",           forca: 2, diz: "Alguém escreveu isso na árvore do FamilySearch. Não achamos documento." },
  fam:  { nome: "Contado pela família",   forca: 2, diz: "Alguém da família contou. Falta o documento." },
  hip:  { nome: "Hipótese",               forca: 1, diz: "É um palpite da pesquisa. Pode estar errado." },
  desc: { nome: "Desconhecido",           forca: 0, diz: "Ainda não há nome." }
};

// O que prova quem são os pais de cada pessoa. Chave = filho ou filha.
// doc = o documento; diz = o que ele comprova; url; ressalva = o que ainda falta ou enfraquece.
const LIGACOES = {
  hideraldo:   { n: "arv", diz: "Nenhum documento reunido ainda.", ressalva: "A certidão de nascimento resolve esta ligação." },
  max: { n: "fam", diz: "Nenhum documento reunido ainda.", ressalva: "A certidão de nascimento resolve esta ligação." },
  tete: { n: "fam", diz: "Nenhum documento reunido ainda.", ressalva: "A certidão de nascimento resolve esta ligação." },
  marcia: { n: "fam", diz: "Nenhum documento reunido ainda.", ressalva: "A certidão de nascimento resolve esta ligação." },
  magda: { n: "fam", diz: "Nenhum documento reunido ainda.", ressalva: "A certidão de nascimento resolve esta ligação." },
  chico: { n: "fam", diz: "Nenhum documento reunido ainda.", ressalva: "A certidão de nascimento resolve esta ligação." },
  francisco:   { n: "arv", diz: "Nenhum documento reunido ainda.", ressalva: "A família conta que ele foi registrado no cartório de Crateús, em 1937. Falta ver a certidão." },
  francisca:   { n: "arv", diz: "Nenhum documento reunido ainda.", ressalva: "A certidão de nascimento da Francisca Artemy resolve esta ligação." },
  antonio1917: { n: "idx", doc: "Batismo do Antônio, Crateús, 1917", url: FS1 + "6FDN-5BM1", diz: "Nomeia o pai, Antonio Rodrigues do Bonfim Leitão, e a mãe, Maria Rodrigues Leitão." },
  onedia:      { n: "doc", doc: "Casamento de Antônio e Onedia, Crateús, 1936", url: FS3 + "33SQ-GP9W-N3M" + FT, diz: "Nomeia os pais da noiva, Sebastião Moreira Bomfim e Rosária Bezerra Bonfim." },
  raimundo:    { n: "idx", doc: "Casamento civil de Raimundo e Raimunda, Crateús, 1933", url: FS1 + "X9YW-8HQJ", diz: "Nomeia os pais do noivo, Manoel Batista de Paiva e Maria Pereira de Melo. O certificado de reservista dele, de 1941, também dá Manoel Batista e Maria Pereira.", ressalva: "O último sobrenome do pai muda de um papel para outro: Vieira, de Paiva, de Melo. Do certificado, só vimos uma cópia restaurada." },
  raimunda:    { n: "idx", doc: "Casamento civil de Raimundo e Raimunda, Crateús, 1933", url: FS1 + "X9YW-8HQJ", diz: "Nomeia os pais da noiva, José Rodrigues da Silva e Raimunda Nonata de Souza." },
  antonio1883: { n: "doc", doc: "Batismo do Antônio, Crateús, 25/3/1883", url: FS3 + "33S7-9P9P-992F" + FT, diz: "Diz que é filho legítimo de Antonio Rodrigues da Silva e Anna Isabel Moreira do Bomfim. O óbito dele, de 1963, repete os pais." },
  mariarodrigues: { n: "prov", doc: "Nascimento de um filho dela, Crateús, 1915", url: FS1 + "6V4N-CK45", diz: "Cita juntos ela, o marido, os sogros e o casal Raymundo Rodrigues da Costa e Maria da Assumpção.", ressalva: "O índice embaralha quem é avô de quem. Falta ver a imagem. O casamento dela, de 1908, não nomeia os pais." },
  sebastiao:   { n: "doc", doc: "Batismo do Sebastião, Crateús, 4/9/1864", url: FS3 + "33S7-9P9P-9353" + FT, diz: "Diz que é filho legítimo de Alexandre Ferreira do Bomfim e Isabel Fernandes Moreira. O óbito dele, de 1939, também dá Alexandre como pai." },
  rosaria:     { n: "idx", doc: "Registro de um filho dela, nascido em 14/9/1902", url: FS1 + "6V4K-HXCX", diz: "Mostra Josepha Maria do Carmo como avó da criança e Joaquim Alves Bezerra como marido dela. O óbito da Rosária, de 1941, dá pai Joaquim e mãe Josefa. Em 1890, Josefa foi madrinha de um filho dela.", ressalva: "No óbito os sobrenomes dos pais aparecem diferentes." },
  manoel:      { n: "doc", doc: "Batismo do Manoel, Ipueiras, outubro de 1864", url: FS3 + "33S7-9P3Q-JG5" + FT, diz: "Diz que é filho legítimo de João Baptista Vieira e Josefa de Senna Vieira." },
  antoniovelho:{ n: "idx", doc: "Três nascimentos registrados em Crateús em 1917", url: FS1 + "6V4J-TQNS", diz: "Dão os mesmos quatro avós: Vicente José e Delfina, Alexandre e Izabel. Como Alexandre e Izabel são os pais da mulher dele, o outro casal são os pais do Antônio.", ressalva: "O índice deforma os nomes. Falta ver a imagem num Centro FamilySearch." },
  annaizabel:  { n: "idx", doc: "Óbito da Anna Izabel, Crateús, 1949", url: FS1 + "6YG8-G77N", diz: "Diz que era filha de Alexandre Ferreira do Bomfim e Izabel Fernandes Moreira." },
  raimundocosta: { n: "doc", doc: "Casamento de Raimundo e Maria, sítio Duas Grotas, 27/9/1882", url: FS3 + "33SQ-GP9W-PG4" + FT, diz: "Nomeia os pais do noivo, Joaquim Rodrigues da Costa e Clemência Maria de Jesus." },
  mariaanna:   { n: "doc", doc: "Casamento de Raimundo e Maria, sítio Duas Grotas, 27/9/1882", url: FS3 + "33SQ-GP9W-PG4" + FT, diz: "Nomeia os pais da noiva, Galdino Pereira da Costa e Felippa Neves do Espírito Santo." },
  alexandre:   { n: "arv", diz: "Nenhum documento os dá como pais do Alexandre.", ressalva: "A favor: a tradição diz que ele nasceu Ferreira Santiago, o sobrenome do Filippe." },
  izabel:      { n: "arv", diz: "Nenhum documento os dá como pais da Izabel.", ressalva: "As datas da árvore não combinam entre si." },
  vicente:     { n: "hip", doc: "Batismo de um Vicente, 2/2/1834", url: FS3 + "33S7-9P9H-9Z1M" + FT, diz: "Prova que esse casal teve um filho Vicente em 18/12/1833. Não prova que é o nosso.", ressalva: "A favor: mesma freguesia e idade próxima da Delfina. Contra: o nosso Vicente nunca aparece como da Costa." },
  delfina:     { n: "doc", doc: "Inventário de José Ribeiro de Sousa, São Benedito, 1879", url: FS3 + "3QHN-LQ98-F1J3", diz: "Lista Delfina, casada com Vicente José Leitão, entre os filhos do segundo casamento.", ressalva: "Ali ela é Delfina Virgina da Silva; nos batismos dos filhos, Delfina Minervina de Maria. Deve ser a mesma: mesmo marido e mesma região." },
  mariamagdalena: { n: "hip", doc: "Resumo da crônica de Clementino Ferreira Barros, de 1897", url: "https://boquady.blogspot.com/2009/11/o-pai-boquady-do-escritor.html", diz: "Chama Clara de mãe de Maria Madalena Vasconcelos.", ressalva: "Só lemos um resumo, e falta provar que é a mesma Maria Magdalena." },
  mariapereira:   { n: "desc", diz: "Procuramos nos registros de Crateús e não apareceu." },
  joserodrigues:  { n: "desc", diz: "Procuramos nos registros de Crateús e não apareceu." },
  raimundanonata: { n: "desc", diz: "Procuramos nos registros de Crateús e não apareceu." },
  joaobaptista:   { n: "desc", diz: "A licença de 1863 diz que era primo da noiva, mas não achamos os pais." },
  josefasenna:    { n: "desc", diz: "A licença de 1863 diz que era prima do noivo, mas não achamos os pais." }
};

// Como cada fato foi visto
const VISTO = { img: "Documento lido", idx: "Lido no índice", pub: "Livro ou site", arv: "Só na árvore", fam: "Contado pela família", cop: "Cópia guardada pela família" };

// Casais que podem ser os avós de quem entra, do mais novo ao mais antigo. filhos = quem deles está na árvore.
const CASAIS = [
  { avo: "francisco", avoa: "francisca", filhos: ["hideraldo", "max", "tete", "marcia", "magda", "chico"] },
  { avo: "antonio1917", avoa: "onedia", filhos: ["francisco"] },
  { avo: "raimundo", avoa: "raimunda", filhos: ["francisca"] },
  { avo: "antonio1883", avoa: "mariarodrigues", filhos: ["antonio1917"] },
  { avo: "sebastiao", avoa: "rosaria", filhos: ["onedia"] },
  { avo: "manoel", avoa: "mariapereira", filhos: ["raimundo"] },
  { avo: "joserodrigues", avoa: "raimundanonata", filhos: ["raimunda"] }
];
