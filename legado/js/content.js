/* Conteúdo pedagógico do Prosa.
   Cada módulo tem teoria (cartões) e exercícios.
   Tipos de exercício:
     mc   — múltipla escolha: o = opções, a = índice da correta
     fill — completar: a = lista de respostas aceitas (acentos contam; maiúsculas não)
   e = explicação mostrada depois da resposta. */

const OK = (t) => `<span class="ex ok">✔ ${t}</span>`;
const NO = (t) => `<span class="ex no">✘ ${t}</span>`;

window.MODULOS = [
  /* ───────────────────────── 1 ───────────────────────── */
  {
    id: 'silabas', titulo: 'Sílabas e tonicidade', nivel: 'Básico', icone: 'Aa', cor: '#2F6FEB',
    resumo: 'A base de tudo: sílaba tônica, divisão silábica e encontros vocálicos.',
    teoria: [
      { h: 'Sílaba tônica', p: `É a sílaba pronunciada com mais força. Pela posição dela, a palavra se classifica em:
        <ul><li><b>Oxítona</b> — última sílaba: ca<b>fé</b>, ja-ca-<b>ré</b>, fu-<b>nil</b>.</li>
        <li><b>Paroxítona</b> — penúltima: <b>ca</b>-sa, <b>lá</b>-pis, <b>fá</b>-cil. É o tipo mais comum no português.</li>
        <li><b>Proparoxítona</b> — antepenúltima: <b>lâm</b>-pa-da, <b>mú</b>-si-ca.</li></ul>
        Dica: diga a palavra chamando alguém de longe — a sílaba que você "estica" é a tônica.` },
      { h: 'Divisão silábica: o que separa', p: `<ul>
        <li><b>rr</b> e <b>ss</b>: car-ro, pás-sa-ro.</li>
        <li><b>sc</b>, <b>sç</b>, <b>xc</b>: nas-cer, des-ça, ex-ce-to.</li>
        <li>Vogais de <b>hiato</b>: sa-ú-de, po-e-ta, vo-o.</li>
        <li>Consoantes mudas no meio da palavra: ap-to, rit-mo, ad-mi-tir.</li></ul>` },
      { h: 'Divisão silábica: o que NÃO separa', p: `<ul>
        <li>Dígrafos <b>ch, lh, nh, qu, gu</b>: ca-ri-<b>nh</b>o, fi-<b>lh</b>o, <b>qu</b>e-ro, <b>gu</b>er-ra, <b>ch</b>u-va.</li>
        <li><b>Ditongos</b> e <b>tritongos</b>: cai-xa, sau-da-de, Pa-ra-guai.</li>
        <li>Encontros consonantais com <b>l</b> ou <b>r</b>: bra-ço, a-tle-ta, pro-ble-ma.</li></ul>` },
      { h: 'Encontros vocálicos', p: `<ul>
        <li><b>Ditongo</b> — duas vogais na mesma sílaba: p<b>ai</b>, c<b>éu</b>, m<b>ãe</b>.</li>
        <li><b>Tritongo</b> — três: Para<b>guai</b>, sa<b>guão</b>.</li>
        <li><b>Hiato</b> — vogais em sílabas diferentes: sa-<b>ú</b>-de, pa-<b>ís</b>, ra-<b>i</b>-nha.</li></ul>` },
      { h: 'Pronúncias que pegam', p: `${OK('ru-BRI-ca')} ${NO('RÚ-bri-ca')}<br>${OK('ru-IM (ruim)')} ${NO('RU-im')}<br>${OK('gra-TUI-to')} ${NO('gra-tu-I-to')}<br>${OK('Nobel (no-BEL)')} ${NO('NÓ-bel')}<br>${OK('re-COR-de')} ${NO('RÉ-cor-de')}` },
    ],
    exercicios: [
      { id: 'si1', t: 'mc', q: 'Qual destas palavras é proparoxítona?', o: ['lâmpada', 'jacaré', 'cadeira', 'funil'], a: 0, e: 'Em <b>lâm</b>-pa-da, a tônica é a antepenúltima sílaba. Toda proparoxítona é acentuada.' },
      { id: 'si2', t: 'mc', q: 'Qual é a divisão silábica correta de "pássaro"?', o: ['pás-sa-ro', 'pá-ssa-ro', 'páss-a-ro', 'pás-sar-o'], a: 0, e: 'O <b>ss</b> se separa: pás-sa-ro.' },
      { id: 'si3', t: 'mc', q: 'Qual é a divisão silábica correta de "nascer"?', o: ['nas-cer', 'na-scer', 'nasc-er', 'n-as-cer'], a: 0, e: 'O <b>sc</b> se separa: nas-cer, des-cer, cres-cer.' },
      { id: 'si4', t: 'mc', q: 'Em qual palavra há hiato?', o: ['saúde', 'caixa', 'pai', 'céu'], a: 0, e: 'Em sa-ú-de, o <b>a</b> e o <b>u</b> ficam em sílabas diferentes: hiato. Nas outras há ditongo.' },
      { id: 'si5', t: 'mc', q: 'Na pronúncia-padrão de "rubrica", a sílaba tônica é:', o: ['bri', 'ru', 'ca'], a: 0, e: 'Diz-se ru-<b>BRI</b>-ca (paroxítona). A forma "rúbrica" não existe na norma-padrão.' },
      { id: 'si6', t: 'mc', q: 'Qual divisão silábica está correta?', o: ['ca-ri-nho', 'car-i-nho', 'ca-rin-ho', 'ca-ri-nh-o'], a: 0, e: 'O dígrafo <b>nh</b> não se separa: ca-ri-nho.' },
      { id: 'si7', t: 'mc', q: '"Paraguai" apresenta:', o: ['tritongo', 'hiato', 'ditongo decrescente apenas', 'dígrafo vocálico'], a: 0, e: 'Em Pa-ra-<b>guai</b> há três vogais na mesma sílaba (u-a-i): tritongo.' },
      { id: 'si8', t: 'mc', q: 'Quanto à sílaba tônica, "fácil" é:', o: ['paroxítona', 'oxítona', 'proparoxítona', 'monossílabo'], a: 0, e: '<b>Fá</b>-cil: a tônica é a penúltima. Leva acento por terminar em <b>l</b>.' },
      { id: 'si9', t: 'mc', q: 'Qual é a divisão silábica correta de "excesso"?', o: ['ex-ces-so', 'e-xces-so', 'exc-es-so', 'ex-ce-sso'], a: 0, e: 'Separam-se o <b>xc</b> e o <b>ss</b>: ex-ces-so.' },
      { id: 'si10', t: 'mc', q: 'Qual palavra é oxítona?', o: ['ruim', 'útil', 'pássaro', 'mesa'], a: 0, e: 'ru-<b>IM</b>: a tônica é a última sílaba. Por isso "ruim" não leva acento (o i forma sílaba com m).' },
      { id: 'si11', t: 'mc', q: 'Qual é a divisão silábica correta de "ritmo"?', o: ['rit-mo', 'ri-tmo', 'ritm-o', 'ri-ti-mo'], a: 0, e: 'A consoante muda fica na sílaba anterior: rit-mo, ap-to, ad-mi-rar.' },
    ],
  },

  /* ───────────────────────── 2 ───────────────────────── */
  {
    id: 'acentuacao', titulo: 'Acentuação gráfica', nivel: 'Básico', icone: '´', cor: '#7C4DFF',
    resumo: 'Quando usar acento agudo e circunflexo, com as regras do Novo Acordo.',
    teoria: [
      { h: 'Proparoxítonas', p: `<b>Todas</b> são acentuadas: lâmpada, médico, árvore, último, sílaba.` },
      { h: 'Paroxítonas', p: `Acentuam-se as terminadas em: <b>l, n, r, x, ps, ã(s), ão(s), i(s), u(s), um/uns</b> e <b>ditongo oral</b>.
        <br>fácil, hífen, açúcar, tórax, bíceps, ímã, órfão, táxi, vírus, álbum, história, sério.
        <br><br><b>Não</b> se acentuam as terminadas em <b>a, e, o, em, ens</b>: casa, item, itens, jovem, hifens.` },
      { h: 'Oxítonas e monossílabos', p: `Oxítonas terminadas em <b>a(s), e(s), o(s), em, ens</b>: sofá, café, avó, também, parabéns.
        <br>Monossílabos tônicos em <b>a(s), e(s), o(s)</b>: pá, pé, nó, mês, pós.
        <br>Não se acentuam: caju, funil, ali, urubu.` },
      { h: 'Hiatos com i e u', p: `Leva acento o <b>i</b> ou <b>u</b> tônico que forma hiato e fica sozinho na sílaba (ou com s): sa-<b>ú</b>-de, pa-<b>ís</b>, ba-<b>ú</b>, sa-<b>í</b>-da.
        <br>Não leva se vier seguido de <b>nh</b> (ra-i-nha) ou se formar sílaba com outra letra que não s (ru-im, ju-iz, Ra-ul).` },
      { h: 'O que o Novo Acordo mudou', p: `<ul>
        <li>Ditongos abertos <b>ei, oi</b> em paroxítonas perderam o acento: ideia, assembleia, jiboia, heroico. Nas oxítonas continua: herói, papéis, anéis.</li>
        <li><b>oo</b> e <b>ee</b> perderam o circunflexo: voo, enjoo, leem, creem, deem, veem.</li>
        <li>O <b>trema</b> acabou: linguiça, frequente, cinquenta.</li>
        <li>Caiu o acento diferencial de para (verbo), pelo, polo, pera.</li></ul>` },
      { h: 'Acentos que continuam', p: `<ul>
        <li><b>pôde</b> (passado) × pode (presente).</li>
        <li><b>pôr</b> (verbo) × por (preposição).</li>
        <li><b>têm / vêm</b> (eles) × tem / vem (ele). E os derivados: ele mantém, eles mantêm.</li></ul>` },
    ],
    exercicios: [
      { id: 'ac1', t: 'mc', q: 'De acordo com o Novo Acordo Ortográfico, qual grafia está correta?', o: ['ideia', 'idéia', 'idêia', 'ideía'], a: 0, e: 'Ditongo aberto <b>ei</b> em paroxítona não leva mais acento: ideia, assembleia, plateia.' },
      { id: 'ac2', t: 'mc', q: 'Qual grafia está correta?', o: ['voo', 'vôo', 'vóo', 'voô'], a: 0, e: 'O circunflexo do hiato <b>oo</b> caiu: voo, enjoo, abençoo.' },
      { id: 'ac3', t: 'mc', q: 'Qual palavra está grafada corretamente?', o: ['tórax', 'ítem', 'jóvem', 'hífens'], a: 0, e: 'Paroxítona terminada em <b>x</b> leva acento. Já <i>item, jovem e hifens</i> terminam em em/ens e não levam.' },
      { id: 'ac4', t: 'mc', q: 'Eles ___ razão. (verbo ter)', o: ['têm', 'tem', 'teem', 'têem'], a: 0, e: 'Na 3ª pessoa do plural, <b>têm</b> leva circunflexo para se diferenciar do singular (ele tem).' },
      { id: 'ac5', t: 'mc', q: 'Os parentes ___ de São Paulo amanhã. (verbo vir)', o: ['vêm', 'veem', 'vem', 'vêem'], a: 0, e: '<b>Vêm</b> é o plural de "vir". <i>Veem</i> é do verbo "ver" (eles veem o filme).' },
      { id: 'ac6', t: 'mc', q: 'Ontem ele não ___ comparecer.', o: ['pôde', 'pode', 'póde', 'podê'], a: 0, e: '<b>Pôde</b> (passado) mantém o acento diferencial em relação a <i>pode</i> (presente).' },
      { id: 'ac7', t: 'mc', q: 'Qual palavra está grafada corretamente?', o: ['caju', 'cajú', 'sofa', 'cafe'], a: 0, e: 'Oxítonas terminadas em <b>u</b> não levam acento. <i>Sofá</i> e <i>café</i> levam (terminam em a e e).' },
      { id: 'ac8', t: 'mc', q: 'Qual par está correto?', o: ['herói / heroico', 'heroi / heróico', 'herói / heróico', 'heroi / heroico'], a: 0, e: '<b>Herói</b> é oxítona e mantém o acento. <b>Heroico</b> é paroxítona com ditongo aberto oi: perdeu o acento.' },
      { id: 'ac9', t: 'mc', q: 'Por que "saúde" tem acento?', o: ['O u é tônico e forma hiato', 'É proparoxítona', 'Termina em e', 'Tem ditongo aberto'], a: 0, e: 'Sa-<b>ú</b>-de: o <b>u</b> tônico do hiato fica sozinho na sílaba, por isso é acentuado.' },
      { id: 'ac10', t: 'mc', q: 'Por que "rainha" não tem acento no i?', o: ['Porque o i vem seguido de nh', 'Porque é oxítona', 'Porque tem ditongo', 'Porque o Novo Acordo retirou'], a: 0, e: 'O <b>i</b> tônico de hiato seguido de <b>nh</b> não leva acento: rainha, moinho, bainha.' },
      { id: 'ac11', t: 'mc', q: 'Qual grafia está correta?', o: ['linguiça', 'lingüiça', 'linguíça', 'lingüíça'], a: 0, e: 'O trema foi abolido no português (fica só em nomes estrangeiros, como Müller).' },
      { id: 'ac12', t: 'mc', q: 'O trânsito ___ na hora do rush.', o: ['para', 'pára'], a: 0, e: 'O acento diferencial de <b>para</b> (verbo parar) caiu com o Novo Acordo.' },
      { id: 'ac13', t: 'fill', q: 'Vou ___ o livro na estante. (verbo pôr)', a: ['pôr'], e: 'O verbo <b>pôr</b> mantém o acento para se diferenciar da preposição <i>por</i>.' },
      { id: 'ac14', t: 'mc', q: 'Qual palavra está acentuada corretamente?', o: ['juízes', 'juíz', 'Raúl', 'ruím'], a: 0, e: 'Em ju-<b>í</b>-zes, o i fica sozinho na sílaba: leva acento. Em ju-<b>iz</b>, forma sílaba com z: sem acento.' },
    ],
  },

  /* ───────────────────────── 3 ───────────────────────── */
  {
    id: 'ortografia', titulo: 'Ortografia', nivel: 'Básico', icone: 'ç', cor: '#0E9F6E',
    resumo: 'S ou Z? Ç ou SS? X ou CH? G ou J? E as palavras que todo mundo escreve errado.',
    teoria: [
      { h: '-ês/-esa × -ez/-eza', p: `<b>-ês, -esa</b>: origem, nacionalidade e títulos → português, francesa, princesa, baronesa.
        <br><b>-ez, -eza</b>: substantivos abstratos que vêm de adjetivos → rapidez (rápido), beleza (belo), tristeza (triste).` },
      { h: '-isar × -izar', p: `Se a palavra de origem já tem <b>s</b>, use <b>-isar</b>: análise → analisar, pesquisa → pesquisar, aviso → avisar, paralisia → paralisar.
        <br>Se não tem, use <b>-izar</b>: real → realizar, útil → utilizar, civil → civilizar.` },
      { h: '-ção, -são, -ssão', p: `Pense no verbo de origem:
        <ul><li>-ter → <b>-tenção</b>: deter → detenção, reter → retenção.</li>
        <li>-nder → <b>-nsão</b>: compreender → compreensão, pretender → pretensão.</li>
        <li>-tir → <b>-ssão</b>: discutir → discussão, permitir → permissão.</li>
        <li>-ceder → <b>-cessão</b>: conceder → concessão. -gredir → <b>-gressão</b>: agredir → agressão.</li></ul>` },
      { h: 'X ou CH?', p: `<ul><li>Depois de ditongo: cai<b>x</b>a, pei<b>x</b>e, fai<b>x</b>a.</li>
        <li>Depois de <b>en-</b> inicial: enxada, enxergar, enxugar. Exceção: encher, encharcar (de cheio, charco).</li>
        <li>Depois de <b>me-</b> inicial: mexer, mexerica, México. Exceção: mecha.</li></ul>` },
      { h: 'G ou J?', p: `Substantivos em <b>-gem</b>: garagem, coragem, viagem (exceções: pajem, lambujem).
        <br>Verbos terminados em <b>-jar</b> mantêm o j: viajar → que eles <b>viajem</b>.
        <br>Logo: "a <b>viagem</b>" (substantivo) × "que eles <b>viajem</b>" (verbo).` },
      { h: 'As campeãs de erro', p: `${OK('exceção')} ${NO('excessão')}<br>${OK('privilégio')} ${NO('previlégio')}<br>${OK('cabeleireiro')} ${NO('cabelereiro')}<br>${OK('beneficente')} ${NO('beneficiente')}<br>${OK('empecilho')} ${NO('impecilho')}<br>${OK('adivinhar')} ${NO('advinhar')}<br>${OK('com certeza')} ${NO('concerteza')}<br>${OK('de repente')} ${NO('derrepente')}<br>${OK('menos')} ${NO('menas')}<br>${OK('mortadela')} ${NO('mortandela')}<br>${OK('iogurte')} ${NO('iorgute')}<br>${OK('salsicha')} ${NO('salchicha')}` },
      { h: 'Conserto × concerto', p: `<b>Conserto</b> = reparo (consertar o carro). <b>Concerto</b> = apresentação musical (concerto de piano).
        <br>Do mesmo jeito: <b>cessão</b> (ceder), <b>sessão</b> (reunião, filme), <b>seção</b> (setor, divisão).` },
    ],
    exercicios: [
      { id: 'or1', t: 'mc', q: 'Qual grafia está correta?', o: ['exceção', 'excessão', 'esceção', 'exseção'], a: 0, e: '<b>Exceção</b> vem de <i>exceto</i>: x + c + ç.' },
      { id: 'or2', t: 'mc', q: 'Qual grafia está correta?', o: ['privilégio', 'previlégio', 'privilégeo', 'previlêgio'], a: 0, e: 'O correto é <b>privilégio</b>, com i nas duas primeiras sílabas.' },
      { id: 'or3', t: 'mc', q: 'Qual grafia está correta?', o: ['cabeleireiro', 'cabelereiro', 'cabeleleiro', 'cabeleiro'], a: 0, e: '<b>Cabeleireiro</b> tem dois "ei": cabe-lei-rei-ro.' },
      { id: 'or4', t: 'mc', q: 'A festa ___ arrecadou alimentos.', o: ['beneficente', 'beneficiente', 'beneficênte', 'benificente'], a: 0, e: '<b>Beneficente</b> — não existe o "i" depois do c.' },
      { id: 'or5', t: 'mc', q: 'Precisamos ___ os dados antes da reunião.', o: ['analisar', 'analizar', 'annalisar', 'analissar'], a: 0, e: 'De <i>análise</i> (com s) vem <b>analisar</b>.' },
      { id: 'or6', t: 'mc', q: 'Qual frase está correta?', o: ['Espero que eles viajem bem; a viagem é longa.', 'Espero que eles viagem bem; a viajem é longa.', 'Espero que eles viajem bem; a viajem é longa.', 'Espero que eles viagem bem; a viagem é longa.'], a: 0, e: '<b>Viajem</b> é verbo (que eles viajem); <b>viagem</b> é substantivo (a viagem).' },
      { id: 'or7', t: 'mc', q: 'Qual grafia está correta?', o: ['empecilho', 'impecilho', 'impessilho', 'empessilho'], a: 0, e: 'O correto é <b>empecilho</b>, com e inicial.' },
      { id: 'or8', t: 'mc', q: 'Levei o carro para o ___.', o: ['conserto', 'concerto'], a: 0, e: '<b>Conserto</b> = reparo. <i>Concerto</i> = apresentação musical.' },
      { id: 'or9', t: 'mc', q: 'Qual palavra está escrita corretamente?', o: ['enxergar', 'encherxar', 'enchergar', 'enxergarr'], a: 0, e: 'Depois de <b>en-</b> inicial usa-se x: enxergar, enxada, enxugar.' },
      { id: 'or10', t: 'mc', q: 'Qual par está correto?', o: ['princesa / beleza', 'princeza / belesa', 'princesa / belesa', 'princeza / beleza'], a: 0, e: 'Títulos usam <b>-esa</b> (princesa). Substantivos abstratos de adjetivos usam <b>-eza</b> (beleza, de belo).' },
      { id: 'or11', t: 'mc', q: 'Qual grafia está correta?', o: ['discussão', 'discução', 'discursão', 'discusão'], a: 0, e: 'Verbo em -tir → -ssão: discutir → <b>discussão</b>.' },
      { id: 'or12', t: 'mc', q: 'Qual grafia está correta?', o: ['pretensão', 'pretenção', 'pretenssão', 'pretensção'], a: 0, e: 'Verbo em -nder → -nsão: pretender → <b>pretensão</b>.' },
      { id: 'or13', t: 'fill', q: 'Escreva corretamente a expressão que significa "certamente": ___', a: ['com certeza'], e: '<b>Com certeza</b> são duas palavras. "Concerteza" não existe.' },
      { id: 'or14', t: 'mc', q: 'A ___ da Câmara começa às 14h.', o: ['sessão', 'seção', 'cessão'], a: 0, e: '<b>Sessão</b> = reunião, tempo de duração. <i>Seção</i> = divisão. <i>Cessão</i> = ato de ceder.' },
    ],
  },

  /* ───────────────────────── 4 ───────────────────────── */
  {
    id: 'porques', titulo: 'Os porquês', nivel: 'Básico', icone: '?', cor: '#F59E0B',
    resumo: 'Por que, por quê, porque e porquê — sem nunca mais errar.',
    teoria: [
      { h: 'POR QUE (separado, sem acento)', p: `Em perguntas, diretas ou indiretas, e quando equivale a "por qual motivo" ou "pelo qual":
        <br>${OK('Por que você saiu?')}<br>${OK('Não sei por que ele saiu.')}<br>${OK('O caminho por que passei (pelo qual).')}` },
      { h: 'POR QUÊ (separado, com acento)', p: `No <b>fim da frase</b> ou antes de uma pausa forte:
        <br>${OK('Você saiu por quê?')}<br>${OK('Ele não veio e não disse por quê.')}` },
      { h: 'PORQUE (junto, sem acento)', p: `É conjunção de <b>causa ou explicação</b>. Dá para trocar por "pois":
        <br>${OK('Saí porque estava cansado.')}<br>${OK('Leve o guarda-chuva, porque vai chover.')}` },
      { h: 'PORQUÊ (junto, com acento)', p: `É <b>substantivo</b> — vem com artigo ou outro determinante (o, um, este) e pode ir para o plural:
        <br>${OK('Não entendi o porquê da briga.')}<br>${OK('Ele explicou os porquês da decisão.')}` },
      { h: 'Resumo em uma linha', p: `Pergunta → <b>por que</b>. Fim de frase → <b>por quê</b>. Resposta → <b>porque</b>. Com artigo → <b>o porquê</b>.` },
    ],
    exercicios: [
      { id: 'pq1', t: 'mc', q: '___ você não veio à aula?', o: ['Por que', 'Porque', 'Por quê', 'Porquê'], a: 0, e: 'Pergunta direta no início: <b>por que</b>.' },
      { id: 'pq2', t: 'mc', q: 'Você não veio à aula ___?', o: ['por quê', 'por que', 'porque', 'porquê'], a: 0, e: 'No fim da frase, o "que" fica tônico: <b>por quê</b>.' },
      { id: 'pq3', t: 'mc', q: 'Não vim ___ estava doente.', o: ['porque', 'por que', 'por quê', 'porquê'], a: 0, e: 'Explicação/causa (= pois): <b>porque</b>.' },
      { id: 'pq4', t: 'mc', q: 'Ninguém entendeu o ___ da demissão.', o: ['porquê', 'por quê', 'porque', 'por que'], a: 0, e: 'Com artigo (<i>o</i>), é substantivo: <b>porquê</b>.' },
      { id: 'pq5', t: 'mc', q: 'Gostaria de saber ___ o voo atrasou.', o: ['por que', 'porque', 'porquê', 'por quê'], a: 0, e: 'Pergunta indireta (= por qual motivo): <b>por que</b>.' },
      { id: 'pq6', t: 'mc', q: 'Estes são os desafios ___ passamos.', o: ['por que', 'porque', 'porquê', 'por quê'], a: 0, e: 'Equivale a "pelos quais": <b>por que</b>.' },
      { id: 'pq7', t: 'mc', q: 'Ele chorou sem saber ___.', o: ['por quê', 'por que', 'porque', 'porquê'], a: 0, e: 'Fim de frase: <b>por quê</b>.' },
      { id: 'pq8', t: 'mc', q: 'Qual frase está correta?', o: ['Fiquei em casa porque choveu.', 'Fiquei em casa por que choveu.', 'Fiquei em casa porquê choveu.', 'Fiquei em casa por quê choveu.'], a: 0, e: 'Causa (= pois): <b>porque</b>.' },
      { id: 'pq9', t: 'mc', q: 'Qual frase está correta?', o: ['Há muitos porquês sem resposta.', 'Há muitos por quês sem resposta.', 'Há muitos porques sem resposta.', 'Há muitos por ques sem resposta.'], a: 0, e: 'Substantivo no plural: <b>porquês</b>.' },
      { id: 'pq10', t: 'fill', q: 'Complete: "Estudei muito, ___ queria passar." (= pois)', a: ['porque'], e: 'Explicação, troca por "pois": <b>porque</b>.' },
    ],
  },

  /* ───────────────────────── 5 ───────────────────────── */
  {
    id: 'confusoes', titulo: 'Palavras que confundem', nivel: 'Básico', icone: '≠', cor: '#E11D48',
    resumo: 'Mal × mau, mas × mais, há × a, onde × aonde, senão × se não e outras.',
    teoria: [
      { h: 'MAL × MAU', p: `<b>Mau</b> é o contrário de <b>bom</b>. <b>Mal</b> é o contrário de <b>bem</b>.
        <br>${OK('Ele é um mau aluno. (bom aluno)')}<br>${OK('Ele se comportou mal. (bem)')}<br>${OK('Mal cheguei, começou a chover. (= assim que)')}` },
      { h: 'MAS × MAIS', p: `<b>Mas</b> = porém, contudo. <b>Mais</b> = quantidade, oposto de menos.
        <br>${OK('Quis ir, mas choveu.')} ${OK('Quero mais café.')}` },
      { h: 'HÁ × A (tempo)', p: `<b>Há</b> = tempo passado (troca por "faz"). <b>A</b> = futuro ou distância.
        <br>${OK('Ele saiu há duas horas.')}<br>${OK('Daqui a duas horas ele chega.')}<br>${OK('Estamos a 5 km da praia.')}
        <br>Atenção: "há dois anos <b>atrás</b>" é redundante — use "há dois anos" ou "dois anos atrás".` },
      { h: 'ONDE × AONDE', p: `<b>Onde</b> = lugar em que algo está (estático). <b>Aonde</b> = para onde (verbos de movimento com "a").
        <br>${OK('Onde você mora?')} ${OK('Aonde você vai?')}` },
      { h: 'SENÃO × SE NÃO', p: `<b>Senão</b> = caso contrário, a não ser, exceto. <b>Se não</b> = se + não (condição).
        <br>${OK('Corra, senão vai perder o ônibus.')}<br>${OK('Se não chover, iremos à praia.')}` },
      { h: 'A FIM DE × AFIM', p: `<b>A fim de</b> = com a finalidade de. <b>Afim</b> = que tem afinidade, semelhante.
        <br>${OK('Estudo a fim de passar.')} ${OK('Biologia e química são áreas afins.')}` },
      { h: 'MIM × EU', p: `Antes de verbo no infinitivo que tem sujeito, use <b>eu</b>: ${OK('Isto é para eu fazer.')}
        <br>Sem verbo depois, use <b>mim</b>: ${OK('Isto é para mim.')}<br>${OK('Entre mim e você.')} ${NO('Entre eu e você.')}` },
      { h: 'Outros pares', p: `<ul>
        <li><b>A gente</b> (nós) × <b>agente</b> (quem age: agente de saúde).</li>
        <li><b>Em vez de</b> (no lugar de) × <b>ao invés de</b> (ao contrário de): "Desceu ao invés de subir."</li>
        <li><b>Acerca de</b> (sobre) × <b>há cerca de</b> (faz aproximadamente).</li>
        <li><b>Demais</b> (excessivamente; os outros) × <b>de mais</b> (oposto de "de menos").</li>
        <li><b>Tampouco</b> (também não) × <b>tão pouco</b> (muito pouco).</li></ul>` },
    ],
    exercicios: [
      { id: 'cf1', t: 'mc', q: 'Ele não é um ___ funcionário.', o: ['mau', 'mal'], a: 0, e: 'Oposto de "bom funcionário": <b>mau</b>.' },
      { id: 'cf2', t: 'mc', q: 'Dormi ___ esta noite.', o: ['mal', 'mau'], a: 0, e: 'Oposto de "dormi bem": <b>mal</b>.' },
      { id: 'cf3', t: 'mc', q: 'Eu queria ir, ___ estava sem dinheiro.', o: ['mas', 'mais'], a: 0, e: 'Ideia de oposição (= porém): <b>mas</b>.' },
      { id: 'cf4', t: 'mc', q: 'Moro aqui ___ dez anos.', o: ['há', 'a', 'à'], a: 0, e: 'Tempo passado (= faz dez anos): <b>há</b>.' },
      { id: 'cf5', t: 'mc', q: 'A reunião será daqui ___ dez dias.', o: ['a', 'há', 'à'], a: 0, e: 'Tempo futuro: <b>a</b>.' },
      { id: 'cf6', t: 'mc', q: '___ você vai com tanta pressa?', o: ['Aonde', 'Onde'], a: 0, e: 'Verbo de movimento (ir a): <b>aonde</b>.' },
      { id: 'cf7', t: 'mc', q: '___ fica a farmácia mais próxima?', o: ['Onde', 'Aonde'], a: 0, e: 'Lugar estático (ficar em): <b>onde</b>.' },
      { id: 'cf8', t: 'mc', q: 'Estude, ___ não vai passar.', o: ['senão', 'se não'], a: 0, e: 'Equivale a "caso contrário": <b>senão</b>.' },
      { id: 'cf9', t: 'mc', q: '___ fizer sol, ficaremos em casa.', o: ['Se não', 'Senão'], a: 0, e: 'Condição (se + não): <b>se não</b> fizer sol. Dá para trocar por "caso não".' },
      { id: 'cf10', t: 'mc', q: 'Ela trabalha muito ___ comprar a casa própria.', o: ['a fim de', 'afim de', 'afim'], a: 0, e: 'Finalidade: <b>a fim de</b>.' },
      { id: 'cf11', t: 'mc', q: 'O professor deixou o exercício para ___ resolver.', o: ['eu', 'mim'], a: 0, e: '"Eu" é sujeito do verbo <i>resolver</i>: para <b>eu</b> resolver.' },
      { id: 'cf12', t: 'mc', q: 'Isso fica só entre ___ e você.', o: ['mim', 'eu'], a: 0, e: 'Depois de preposição, sem verbo: entre <b>mim</b> e você.' },
      { id: 'cf13', t: 'mc', q: 'Qual frase está correta?', o: ['Ele chegou há dois anos.', 'Ele chegou há dois anos atrás.', 'Ele chegou a dois anos atrás.', 'Ele chegou à dois anos.'], a: 0, e: '<b>Há</b> já indica passado; "atrás" seria redundante.' },
      { id: 'cf14', t: 'mc', q: 'Os palestrantes falaram ___ da reforma tributária.', o: ['acerca', 'há cerca', 'a cerca'], a: 0, e: '<b>Acerca de</b> = sobre, a respeito de.' },
      { id: 'cf15', t: 'mc', q: '___ vamos viajar no feriado.', o: ['A gente', 'Agente'], a: 0, e: '<b>A gente</b> = nós (duas palavras). <i>Agente</i> é quem age.' },
    ],
  },

  /* ───────────────────────── 6 ───────────────────────── */
  {
    id: 'crase', titulo: 'Crase', nivel: 'Intermediário', icone: 'à', cor: '#0891B2',
    resumo: 'O acento grave sem medo: regra geral, truques, casos proibidos e facultativos.',
    teoria: [
      { h: 'O que é crase', p: `É a fusão da <b>preposição a</b> com o <b>artigo a</b> (ou com o "a" de aquele, aquela, aquilo). Marca-se com o acento grave: <b>à</b>.
        <br>Vou + a (preposição) + a escola (artigo) = Vou <b>à</b> escola.` },
      { h: 'O truque do masculino', p: `Troque a palavra feminina por uma masculina. Se aparecer <b>ao</b>, tem crase:
        <br>Vou <b>à</b> feira → Vou <b>ao</b> mercado. ✔
        <br>Comprei a blusa → Comprei o casaco. (sem "ao": sem crase)` },
      { h: 'O truque do "volto"', p: `Para lugares: <i>"Se vou a e volto da, crase há. Se vou a e volto de, crase pra quê?"</i>
        <br>Vou <b>à</b> Bahia (volto da Bahia). Vou <b>a</b> Curitiba (volto de Curitiba).` },
      { h: 'Crase obrigatória', p: `<ul>
        <li>Horas exatas: às 8h, à uma hora, das 9h às 18h.</li>
        <li>Locuções femininas: às vezes, à noite, à tarde, à medida que, à custa de, à vista.</li>
        <li>"À moda de", mesmo oculto: bife à (moda) milanesa, gol à Pelé.</li>
        <li>Aquele/aquela/aquilo depois de termo que pede "a": Refiro-me <b>àquele</b> livro.</li></ul>` },
      { h: 'Crase proibida', p: `<ul>
        <li>Antes de palavra masculina: andar a pé, a cavalo.</li>
        <li>Antes de verbo: a partir de, começou a chover.</li>
        <li>Antes da maioria dos pronomes: a ela, a você, a Vossa Excelência, a esta, a alguém.</li>
        <li>"A" singular antes de palavra no plural: Falei a pessoas estranhas.</li>
        <li>Entre palavras repetidas: cara a cara, gota a gota.</li>
        <li>Antes de artigo indefinido: Fui a uma festa.</li></ul>` },
      { h: 'Crase facultativa', p: `<ul><li>Antes de pronome possessivo feminino no singular: Fui a/à minha casa.</li>
        <li>Antes de nome próprio feminino: Entreguei a/à Maria.</li>
        <li>Depois de "até": Fui até a/à praia.</li></ul>` },
      { h: 'Casa, terra e distância', p: `<b>Casa</b> (o próprio lar, sem especificar) não tem crase: Voltei a casa. Especificada, tem: Voltei <b>à</b> casa dos meus pais.
        <br><b>Terra</b> (oposto de bordo): Os marinheiros desceram a terra. <b>Distância</b> só tem crase se especificada: à distância de 50 m.` },
    ],
    exercicios: [
      { id: 'cr1', t: 'mc', q: 'Amanhã vou ___ farmácia.', o: ['à', 'a', 'há'], a: 0, e: 'Vou <b>ao</b> mercado → vou <b>à</b> farmácia.' },
      { id: 'cr2', t: 'mc', q: 'Ele saiu ___ pé.', o: ['a', 'à'], a: 0, e: 'Antes de palavra masculina (<i>pé</i>) não há crase.' },
      { id: 'cr3', t: 'mc', q: 'A loja abre ___ 9h.', o: ['às', 'as', 'ás', 'há'], a: 0, e: 'Hora exata: <b>às</b> 9h.' },
      { id: 'cr4', t: 'mc', q: 'Começou ___ chover forte.', o: ['a', 'à'], a: 0, e: 'Antes de verbo não há crase.' },
      { id: 'cr5', t: 'mc', q: 'Nas férias vamos ___ Curitiba.', o: ['a', 'à'], a: 0, e: 'Volto <b>de</b> Curitiba → vou <b>a</b> Curitiba (sem crase).' },
      { id: 'cr6', t: 'mc', q: 'Nas férias vamos ___ Bahia.', o: ['à', 'a'], a: 0, e: 'Volto <b>da</b> Bahia → vou <b>à</b> Bahia.' },
      { id: 'cr7', t: 'mc', q: 'Entreguei o relatório ___ ela.', o: ['a', 'à'], a: 0, e: 'Antes de pronome pessoal não há crase.' },
      { id: 'cr8', t: 'mc', q: 'Ficamos frente ___ frente com o problema.', o: ['a', 'à'], a: 0, e: 'Entre palavras repetidas não há crase: frente a frente, cara a cara.' },
      { id: 'cr9', t: 'mc', q: 'Pedi um filé ___ parmegiana.', o: ['à', 'a'], a: 0, e: 'Está implícito "à moda": filé <b>à</b> (moda) parmegiana.' },
      { id: 'cr10', t: 'mc', q: 'Refiro-me ___ proposta apresentada ontem. (aquela)', o: ['àquela', 'aquela', 'á aquela', 'há aquela'], a: 0, e: 'Refiro-me <b>a</b> + <b>a</b>quela = <b>àquela</b>.' },
      { id: 'cr11', t: 'mc', q: 'Qual frase está correta?', o: ['Saí às pressas e cheguei à noite.', 'Saí as pressas e cheguei a noite.', 'Saí às pressas e cheguei a noite.', 'Saí as pressas e cheguei à noite.'], a: 0, e: '<b>Às pressas</b> e <b>à noite</b> são locuções adverbiais femininas: levam crase.' },
      { id: 'cr12', t: 'mc', q: 'O pagamento será feito ___ vista.', o: ['à', 'a'], a: 0, e: 'Locução adverbial feminina: <b>à vista</b>.' },
      { id: 'cr13', t: 'mc', q: 'Falei ___ pessoas que não conhecia.', o: ['a', 'à', 'às'], a: 0, e: '"A" no singular antes de palavra no plural é só preposição: sem crase. (Com "as": falei <b>às</b> pessoas.)' },
      { id: 'cr14', t: 'mc', q: 'O expediente vai das 8h ___ 17h.', o: ['às', 'as', 'a'], a: 0, e: 'Se começa com "das", termina com "<b>às</b>". (Com "de 8h a 17h", sem crase.)' },
      { id: 'cr15', t: 'mc', q: 'Os marinheiros desceram ___ terra.', o: ['a', 'à'], a: 0, e: '"Terra" no sentido de chão firme (oposto de bordo) não leva artigo: sem crase.' },
    ],
  },

  /* ───────────────────────── 7 ───────────────────────── */
  {
    id: 'conc-verbal', titulo: 'Concordância verbal', nivel: 'Intermediário', icone: '⇄', cor: '#9333EA',
    resumo: 'Verbo combinando com o sujeito: haver, fazer, se, coletivos e mais.',
    teoria: [
      { h: 'Regra geral', p: `O verbo concorda em número e pessoa com o sujeito: <b>Os alunos chegaram.</b> Cuidado com o sujeito depois do verbo: ${OK('Chegaram as encomendas.')} ${NO('Chegou as encomendas.')}` },
      { h: 'HAVER no sentido de existir', p: `É <b>impessoal</b>: fica sempre no singular, inclusive quando ajudado por outro verbo.
        <br>${OK('Havia muitas pessoas.')} ${NO('Haviam muitas pessoas.')}<br>${OK('Deve haver soluções.')} ${NO('Devem haver soluções.')}
        <br>Já <b>existir</b> concorda normalmente: Existem soluções.` },
      { h: 'FAZER indicando tempo', p: `Também é impessoal: ${OK('Faz dez anos que não o vejo.')} ${NO('Fazem dez anos.')}<br>${OK('Vai fazer dois meses.')}` },
      { h: 'Verbo + SE', p: `<b>Voz passiva</b> (verbo transitivo direto): concorda com o sujeito. ${OK('Vendem-se casas.')} (casas são vendidas)
        <br><b>Sujeito indeterminado</b> (verbo com preposição): fica no singular. ${OK('Precisa-se de vendedores.')} ${OK('Trata-se de casos graves.')}` },
      { h: 'Coletivos e partitivos', p: `Com "a maioria de", "grande parte de" + plural, o verbo pode ficar no singular ou no plural:
        <br>${OK('A maioria dos alunos faltou / faltaram.')}
        <br><b>Mais de um</b> pede singular: Mais de um candidato desistiu.` },
      { h: 'Verbo SER com horas e datas', p: `Concorda com o numeral: ${OK('São dez horas.')} ${OK('É uma hora.')} ${OK('É meio-dia.')}<br>Datas: Hoje <b>são</b> 4 de dezembro / Hoje <b>é</b> (dia) 4 de dezembro.` },
      { h: 'Sujeito composto', p: `Antes do verbo: plural. ${OK('Pedro e Ana viajaram.')}<br>Depois do verbo: plural ou concordância com o mais próximo. ${OK('Viajou Pedro e Ana.')} ${OK('Viajaram Pedro e Ana.')}` },
    ],
    exercicios: [
      { id: 'cv1', t: 'mc', q: '___ muitos problemas na obra.', o: ['Havia', 'Haviam'], a: 0, e: '<b>Haver</b> = existir é impessoal: sempre no singular.' },
      { id: 'cv2', t: 'mc', q: '___ cinco anos que me formei.', o: ['Faz', 'Fazem'], a: 0, e: '<b>Fazer</b> indicando tempo decorrido é impessoal: faz cinco anos.' },
      { id: 'cv3', t: 'mc', q: '___ apartamentos na praia.', o: ['Alugam-se', 'Aluga-se'], a: 0, e: 'Voz passiva: apartamentos são alugados → <b>alugam-se</b> apartamentos.' },
      { id: 'cv4', t: 'mc', q: '___ de funcionários com experiência.', o: ['Precisa-se', 'Precisam-se'], a: 0, e: 'Verbo com preposição ("precisar <b>de</b>") + se: sujeito indeterminado, singular.' },
      { id: 'cv5', t: 'mc', q: 'Pode ___ várias explicações para isso.', o: ['haver', 'haverem'], a: 0, e: 'Haver impessoal não vai para o plural. E o auxiliar também fica no singular: <b>pode haver</b>.' },
      { id: 'cv6', t: 'mc', q: 'Qual está correta?', o: ['Devem existir soluções.', 'Deve existir soluções.', 'Devem haver soluções.', 'Deve existirem soluções.'], a: 0, e: '<b>Existir</b> concorda com o sujeito (soluções): devem existir. Com haver seria "deve haver".' },
      { id: 'cv7', t: 'mc', q: 'Já ___ dez horas.', o: ['são', 'é'], a: 0, e: 'O verbo ser concorda com as horas: <b>são</b> dez horas.' },
      { id: 'cv8', t: 'mc', q: 'Mais de um aluno ___ a prova.', o: ['perdeu', 'perderam'], a: 0, e: '"Mais de um" leva o verbo para o singular.' },
      { id: 'cv9', t: 'mc', q: '___ as inscrições para o concurso.', o: ['Terminaram', 'Terminou'], a: 0, e: 'O sujeito (as inscrições) está depois do verbo, mas continua no plural: <b>terminaram</b>.' },
      { id: 'cv10', t: 'mc', q: 'Qual frase está INCORRETA?', o: ['Houveram muitos acidentes.', 'Houve muitos acidentes.', 'Ocorreram muitos acidentes.', 'Aconteceram muitos acidentes.'], a: 0, e: '"Houveram" está errado: haver = existir/ocorrer fica no singular. Ocorrer e acontecer concordam.' },
      { id: 'cv11', t: 'mc', q: '___ de questões delicadas.', o: ['Trata-se', 'Tratam-se'], a: 0, e: '"Tratar de" pede preposição: sujeito indeterminado, verbo no singular: <b>trata-se</b>.' },
      { id: 'cv12', t: 'mc', q: 'Qual frase está correta?', o: ['Consertam-se relógios.', 'Conserta-se relógios.', 'Precisam-se de ajudantes.', 'Haviam três vagas.'], a: 0, e: 'Relógios são consertados: <b>consertam-se</b>. As demais têm erro de concordância.' },
    ],
  },

  /* ───────────────────────── 8 ───────────────────────── */
  {
    id: 'conc-nominal', titulo: 'Concordância nominal', nivel: 'Intermediário', icone: '≡', cor: '#DB2777',
    resumo: 'Meio, bastante, menos, anexo, obrigado, proibido e companhia.',
    teoria: [
      { h: 'Regra geral', p: `Artigos, adjetivos, numerais e pronomes concordam com o substantivo: <b>as</b> blusa<b>s</b> nova<b>s</b>.` },
      { h: 'MEIO', p: `Como <b>advérbio</b> (= um pouco), não varia: ${OK('Ela está meio cansada.')} ${NO('meia cansada')}
        <br>Como <b>numeral</b> (= metade), varia: ${OK('meia hora')}, ${OK('meio-dia e meia (hora)')}.` },
      { h: 'MENOS e BASTANTE', p: `<b>Menos</b> nunca varia: ${OK('menos pessoas')} ${NO('menas pessoas')}
        <br><b>Bastante</b> = muito(s): varia se acompanha substantivo. ${OK('bastantes livros')}; não varia junto de adjetivo ou verbo: ${OK('Elas são bastante simpáticas.')}` },
      { h: 'Palavras que variam', p: `<b>Obrigado, anexo, incluso, mesmo, próprio, quite</b> concordam com quem/o que se refere:
        <br>${OK('Ela disse: — Muito obrigada.')}<br>${OK('Seguem anexas as planilhas.')}<br>${OK('Elas mesmas resolveram.')}<br>${OK('Estamos quites.')}
        <br>A locução <b>em anexo</b> não varia: Seguem em anexo as planilhas.` },
      { h: 'É proibido / é necessário', p: `Sem artigo, a expressão fica no masculino singular: ${OK('É proibido entrada.')} ${OK('Água é bom para a saúde.')}
        <br>Com artigo, concorda: ${OK('É proibida a entrada.')} ${OK('A água é boa para a saúde.')}` },
      { h: 'SÓ e A SÓS', p: `<b>Só</b> = sozinho varia: Eles estão <b>sós</b>. <b>Só</b> = somente não varia: Só eles vieram. A expressão <b>a sós</b> é fixa.` },
    ],
    exercicios: [
      { id: 'cn1', t: 'mc', q: 'A porta estava ___ aberta.', o: ['meio', 'meia'], a: 0, e: '<b>Meio</b> = um pouco (advérbio): invariável.' },
      { id: 'cn2', t: 'mc', q: 'Hoje havia ___ gente na fila.', o: ['menos', 'menas'], a: 0, e: '<b>Menos</b> é invariável. "Menas" não existe.' },
      { id: 'cn3', t: 'mc', q: 'A aluna agradeceu: "Muito ___, professor!"', o: ['obrigada', 'obrigado'], a: 0, e: 'Quem fala é mulher: <b>obrigada</b>.' },
      { id: 'cn4', t: 'mc', q: 'Seguem ___ as notas fiscais.', o: ['anexas', 'anexo', 'anexa'], a: 0, e: '<b>Anexo</b> concorda com o substantivo: notas → <b>anexas</b>. (Ou: seguem <i>em anexo</i>.)' },
      { id: 'cn5', t: 'mc', q: 'É ___ a entrada de animais.', o: ['proibida', 'proibido'], a: 0, e: 'Com artigo (<i>a</i> entrada), concorda: <b>proibida</b>.' },
      { id: 'cn6', t: 'mc', q: 'É ___ entrada de animais.', o: ['proibido', 'proibida'], a: 0, e: 'Sem artigo, fica invariável: é <b>proibido</b> entrada.' },
      { id: 'cn7', t: 'mc', q: 'Havia ___ motivos para desistir.', o: ['bastantes', 'bastante'], a: 0, e: 'Acompanhando substantivo (= muitos), varia: <b>bastantes</b> motivos.' },
      { id: 'cn8', t: 'mc', q: 'As alunas são ___ dedicadas.', o: ['bastante', 'bastantes'], a: 0, e: 'Junto de adjetivo (= muito), é advérbio: invariável.' },
      { id: 'cn9', t: 'mc', q: 'Já é meio-dia e ___.', o: ['meia', 'meio'], a: 0, e: 'Meio-dia e meia (hora): <b>meia</b>.' },
      { id: 'cn10', t: 'mc', q: 'Elas ___ organizaram a festa.', o: ['mesmas', 'mesmo'], a: 0, e: '<b>Mesmo</b> = próprio concorda: elas <b>mesmas</b>.' },
      { id: 'cn11', t: 'mc', q: 'Paguei tudo; agora estou ___ com o banco.', o: ['quite', 'quites'], a: 0, e: 'Concorda com o sujeito (eu, singular): <b>quite</b>. No plural: estamos quites.' },
    ],
  },

  /* ───────────────────────── 9 ───────────────────────── */
  {
    id: 'pontuacao', titulo: 'Pontuação e vírgula', nivel: 'Intermediário', icone: ',', cor: '#EA580C',
    resumo: 'Quando a vírgula é obrigatória, quando é proibida e por quê.',
    teoria: [
      { h: 'A regra de ouro', p: `<b>Não</b> se separa com vírgula o sujeito do verbo, nem o verbo do complemento:
        <br>${NO('Os alunos da turma B, chegaram cedo.')}<br>${OK('Os alunos da turma B chegaram cedo.')}` },
      { h: 'Vocativo', p: `Quem é chamado vai sempre separado por vírgula:
        <br>${OK('Maria, venha cá.')} ${OK('Bom dia, pessoal!')}
        <br>Compare: "Vamos comer, crianças!" × "Vamos comer crianças!" — a vírgula muda tudo.` },
      { h: 'Aposto e explicações', p: `O aposto explicativo vai entre vírgulas: ${OK('Brasília, capital do Brasil, foi inaugurada em 1960.')}
        <br>Orações explicativas também: ${OK('O Sol, que é uma estrela, ilumina a Terra.')}
        <br>Restritivas, não: ${OK('Os alunos que estudaram passaram.')} (só os que estudaram)` },
      { h: 'Adjunto adverbial deslocado', p: `Termos de tempo, lugar e modo no início da frase costumam ir separados — obrigatoriamente quando longos:
        <br>${OK('Depois de uma longa reunião com a diretoria, decidimos adiar.')}<br>${OK('Ontem (,) choveu muito.')} (curto: vírgula opcional)` },
      { h: 'Conjunções', p: `<b>Mas</b> pede vírgula antes: ${OK('Estudei, mas não passei.')}
        <br><b>Porém, contudo, entretanto, portanto</b> deslocados vão entre vírgulas: ${OK('Estudei; não passei, porém.')} ${OK('Ele, portanto, foi aprovado.')}
        <br><b>E</b> normalmente não leva vírgula, exceto com sujeitos diferentes: ${OK('Eu limpei a casa, e ela fez o almoço.')}` },
      { h: 'Outros usos', p: `<ul><li>Enumerações: Comprei arroz, feijão e café.</li>
        <li>Datas e lugares: São Paulo, 4 de dezembro de 2026.</li>
        <li>Verbo subentendido: Eu prefiro café; ela, chá.</li></ul>` },
    ],
    exercicios: [
      { id: 'pt1', t: 'mc', q: 'Qual frase está pontuada corretamente?', o: ['Os funcionários da empresa receberam o bônus.', 'Os funcionários da empresa, receberam o bônus.', 'Os funcionários, da empresa receberam o bônus.', 'Os funcionários da empresa receberam, o bônus.'], a: 0, e: 'Não se separa o sujeito do verbo, nem o verbo do complemento.' },
      { id: 'pt2', t: 'mc', q: 'Qual frase está correta?', o: ['João, feche a porta.', 'João feche a porta.', 'João feche, a porta.', 'João, feche, a porta.'], a: 0, e: 'Vocativo (quem é chamado) vai separado por vírgula.' },
      { id: 'pt3', t: 'mc', q: 'Qual frase está correta?', o: ['Machado de Assis, autor de Dom Casmurro, nasceu no Rio.', 'Machado de Assis autor de Dom Casmurro, nasceu no Rio.', 'Machado de Assis, autor de Dom Casmurro nasceu no Rio.', 'Machado de Assis autor de Dom Casmurro nasceu, no Rio.'], a: 0, e: 'O aposto explicativo fica <b>entre</b> vírgulas — abre e fecha.' },
      { id: 'pt4', t: 'mc', q: 'Qual frase está correta?', o: ['Tentei ligar, mas ninguém atendeu.', 'Tentei ligar mas, ninguém atendeu.', 'Tentei, ligar mas ninguém atendeu.', 'Tentei ligar mas ninguém, atendeu.'], a: 0, e: 'Usa-se vírgula <b>antes</b> do "mas".' },
      { id: 'pt5', t: 'mc', q: '"Os alunos que estudaram passaram." Essa frase significa que:', o: ['Só os alunos que estudaram passaram.', 'Todos os alunos estudaram e passaram.', 'Nenhum aluno estudou.', 'Ela está errada por falta de vírgula.'], a: 0, e: 'Sem vírgulas, a oração é <b>restritiva</b>: restringe aos que estudaram. Com vírgulas, diria que todos estudaram.' },
      { id: 'pt6', t: 'mc', q: 'Qual frase está correta?', o: ['Eu gosto de praia; meu irmão, de montanha.', 'Eu gosto de praia; meu irmão de, montanha.', 'Eu, gosto de praia; meu irmão de montanha.', 'Eu gosto, de praia; meu irmão, de montanha.'], a: 0, e: 'A vírgula marca o verbo subentendido: meu irmão (gosta) de montanha.' },
      { id: 'pt7', t: 'mc', q: 'Qual frase está correta?', o: ['A proposta, no entanto, foi recusada.', 'A proposta no entanto, foi recusada.', 'A proposta, no entanto foi recusada.', 'A proposta no entanto foi, recusada.'], a: 0, e: 'Conjunção deslocada para o meio da frase vai entre vírgulas.' },
      { id: 'pt8', t: 'mc', q: 'Qual frase está correta?', o: ['Na reunião de ontem à tarde, discutimos o orçamento.', 'Na reunião, de ontem à tarde discutimos o orçamento.', 'Na reunião de ontem à tarde discutimos, o orçamento.', 'Na reunião de ontem, à tarde discutimos, o orçamento.'], a: 0, e: 'Adjunto adverbial longo deslocado para o início: vírgula depois dele.' },
      { id: 'pt9', t: 'mc', q: 'Qual frase está correta?', o: ['Comprei pão, leite, ovos e manteiga.', 'Comprei, pão, leite, ovos e manteiga.', 'Comprei pão, leite, ovos, e, manteiga.', 'Comprei pão leite ovos, e manteiga.'], a: 0, e: 'Na enumeração, vírgulas entre os itens e "e" antes do último, sem vírgula.' },
    ],
  },

  /* ───────────────────────── 10 ───────────────────────── */
  {
    id: 'regencia', titulo: 'Regência', nivel: 'Avançado', icone: '→', cor: '#059669',
    resumo: 'Assistir ao filme, preferir A, ir ao, obedecer a: as preposições certas.',
    teoria: [
      { h: 'O que é regência', p: `É a relação entre um verbo (ou nome) e o termo que o completa — com ou sem preposição. Errar a preposição é um dos deslizes mais comuns em textos formais.` },
      { h: 'ASSISTIR', p: `<b>Ver, presenciar</b> → pede "a": ${OK('Assisti ao filme.')} ${NO('Assisti o filme.')} (aceito na fala, mas não na norma-padrão)
        <br><b>Ajudar, dar assistência</b> → sem preposição: ${OK('O médico assistiu o paciente.')}` },
      { h: 'PREFERIR', p: `Prefere-se <b>uma coisa a outra</b>. Sem "mais" e sem "do que":
        <br>${OK('Prefiro chá a café.')}<br>${NO('Prefiro mais chá do que café.')}` },
      { h: 'IR e CHEGAR', p: `Verbos de movimento pedem <b>a</b>, não "em":
        <br>${OK('Cheguei ao trabalho.')} ${NO('Cheguei no trabalho.')}<br>${OK('Fui ao cinema.')} ${NO('Fui no cinema.')}
        <br>Já <b>morar, residir, situar-se</b> pedem "em": Moro <b>na</b> Rua Augusta.` },
      { h: 'Outros verbos importantes', p: `<ul>
        <li><b>Obedecer / desobedecer a</b>: Obedeça às regras.</li>
        <li><b>Aspirar a</b> (desejar): Aspira ao cargo de diretor. (aspirar = respirar: aspirar o ar)</li>
        <li><b>Visar a</b> (objetivar): O projeto visa ao lucro. (Hoje também se aceita "visa o lucro".)</li>
        <li><b>Namorar</b> alguém (sem "com"): Ela namora o Pedro.</li>
        <li><b>Implicar</b> (acarretar) — sem preposição: A mudança implica custos.</li>
        <li><b>Pagar / perdoar</b>: algo (direto) a alguém (indireto): Paguei a conta ao garçom.</li>
        <li><b>Simpatizar com</b> (não é pronominal): Simpatizo com ela. ${NO('Me simpatizo')}</li>
        <li><b>Esquecer / lembrar</b>: esqueci o nome · esqueci-me do nome.</li></ul>` },
    ],
    exercicios: [
      { id: 'rg1', t: 'mc', q: 'Ontem assistimos ___ jogo da final.', o: ['ao', 'o', 'no'], a: 0, e: 'Assistir = ver pede preposição "a": assistimos <b>ao</b> jogo.' },
      { id: 'rg2', t: 'mc', q: 'Qual frase está de acordo com a norma-padrão?', o: ['Prefiro ler a ver televisão.', 'Prefiro mais ler do que ver televisão.', 'Prefiro ler do que ver televisão.', 'Prefiro mais ler a ver televisão.'], a: 0, e: '<b>Preferir</b> algo <b>a</b> outra coisa, sem "mais" e sem "do que".' },
      { id: 'rg3', t: 'mc', q: 'Chegamos ___ aeroporto às 6h.', o: ['ao', 'no'], a: 0, e: 'Chegar pede "a": chegamos <b>ao</b> aeroporto.' },
      { id: 'rg4', t: 'mc', q: 'Todos devem obedecer ___ leis.', o: ['às', 'as'], a: 0, e: 'Obedecer <b>a</b> + as leis = <b>às</b> leis.' },
      { id: 'rg5', t: 'mc', q: 'Ela namora ___ Carlos há dois anos.', o: ['o', 'com o'], a: 0, e: 'Na norma-padrão, <b>namorar</b> não pede preposição: namora <b>o</b> Carlos.' },
      { id: 'rg6', t: 'mc', q: 'Qual frase está correta?', o: ['Simpatizei com a nova colega.', 'Me simpatizei com a nova colega.', 'Simpatizei-me com a nova colega.', 'Simpatizei a nova colega.'], a: 0, e: '<b>Simpatizar</b> não é pronominal: simpatizei <b>com</b>.' },
      { id: 'rg7', t: 'mc', q: 'Qual frase está correta?', o: ['A decisão implica riscos.', 'A decisão implica em riscos.', 'A decisão implica com riscos.', 'A decisão implica nos riscos.'], a: 0, e: '<b>Implicar</b> no sentido de acarretar não pede preposição.' },
      { id: 'rg8', t: 'mc', q: 'O enfermeiro assistiu ___ feridos.', o: ['os', 'aos'], a: 0, e: 'Assistir = ajudar, socorrer: sem preposição — assistiu <b>os</b> feridos.' },
      { id: 'rg9', t: 'mc', q: 'Paguei ___ fornecedor.', o: ['ao', 'o'], a: 0, e: 'Paga-se algo <b>a</b> alguém: paguei <b>ao</b> fornecedor.' },
      { id: 'rg10', t: 'mc', q: 'Ele aspira ___ cargo de gerente.', o: ['ao', 'o'], a: 0, e: 'Aspirar = desejar pede "a": aspira <b>ao</b> cargo.' },
      { id: 'rg11', t: 'mc', q: 'Qual frase está correta?', o: ['Esqueci-me do aniversário dela.', 'Esqueci-me o aniversário dela.', 'Me esqueci o aniversário dela.', 'Esqueci-me ao aniversário dela.'], a: 0, e: 'Pronominal pede "de": <b>esqueci-me do</b>. Não pronominal, sem "de": esqueci o aniversário.' },
    ],
  },

  /* ───────────────────────── 11 ───────────────────────── */
  {
    id: 'colocacao', titulo: 'Colocação pronominal', nivel: 'Avançado', icone: '↔', cor: '#4F46E5',
    resumo: 'Próclise, mesóclise e ênclise: onde pôr o me, te, se, o, lhe.',
    teoria: [
      { h: 'Os três lugares', p: `<ul><li><b>Próclise</b> — antes do verbo: Não <b>me</b> diga.</li>
        <li><b>Ênclise</b> — depois do verbo: Diga-<b>me</b>.</li>
        <li><b>Mesóclise</b> — no meio do verbo: Dir-<b>te</b>-ei.</li></ul>` },
      { h: 'Ênclise: o padrão', p: `Na norma-padrão, não se começa frase com pronome oblíquo átono:
        <br>${OK('Empresta-me o livro?')} ${NO('Me empresta o livro?')} (comum e aceito na fala brasileira, mas evite em textos formais)
        <br>Também é ênclise no imperativo afirmativo (Sente-se), no gerúndio (Olhando-me) e no infinitivo solto.` },
      { h: 'Próclise: palavras que atraem', p: `O pronome vai para antes do verbo quando há:
        <ul><li>palavras negativas: <b>Não</b> me ligue. <b>Nunca</b> o vi.</li>
        <li>pronomes relativos: O livro <b>que</b> me deram.</li>
        <li>pronomes indefinidos: <b>Alguém</b> me chamou. <b>Tudo</b> se resolve.</li>
        <li>advérbios (sem vírgula depois): <b>Aqui</b> se trabalha. <b>Sempre</b> te apoiei.</li>
        <li>conjunções subordinativas: <b>Quando</b> me viu, sorriu.</li>
        <li>frases de desejo e exclamativas: <b>Deus</b> te abençoe!</li>
        <li>perguntas com pronome: <b>Quem</b> te contou?</li></ul>` },
      { h: 'Mesóclise', p: `Só com verbo no <b>futuro do presente</b> ou <b>futuro do pretérito</b>, quando não há palavra atrativa:
        <br>${OK('Far-se-á o possível.')} ${OK('Contar-te-ia tudo.')}<br>Se houver atração, use próclise: Não <b>te</b> contaria.` },
      { h: 'Nunca depois do particípio', p: `${NO('Tinha avisado-me.')}<br>${OK('Tinha-me avisado.')} ${OK('Me tinha avisado (uso brasileiro).')}` },
    ],
    exercicios: [
      { id: 'cp1', t: 'mc', q: 'Segundo a norma-padrão, qual frase está correta?', o: ['Disseram-me que você viajou.', 'Me disseram que você viajou.'], a: 0, e: 'Não se inicia frase com pronome átono: <b>Disseram-me</b>.' },
      { id: 'cp2', t: 'mc', q: 'Qual está correta?', o: ['Não me ligue mais.', 'Não ligue-me mais.'], a: 0, e: 'A negação atrai o pronome: próclise — <b>não me</b> ligue.' },
      { id: 'cp3', t: 'mc', q: 'Qual está correta?', o: ['Alguém nos avisou.', 'Alguém avisou-nos.'], a: 0, e: 'Pronome indefinido (alguém) atrai: <b>alguém nos</b> avisou.' },
      { id: 'cp4', t: 'mc', q: 'Qual está correta?', o: ['Entregar-te-ei o presente amanhã.', 'Entregarei-te o presente amanhã.', 'Te entregarei-o amanhã.', 'Entregar-ei-te o presente amanhã.'], a: 0, e: 'Futuro do presente no início da frase: mesóclise — <b>entregar-te-ei</b>.' },
      { id: 'cp5', t: 'mc', q: 'Qual está correta?', o: ['Este é o rapaz que me ajudou.', 'Este é o rapaz que ajudou-me.'], a: 0, e: 'O pronome relativo <b>que</b> atrai: que <b>me</b> ajudou.' },
      { id: 'cp6', t: 'mc', q: 'Qual está correta?', o: ['Deus te ajude!', 'Deus ajude-te!'], a: 0, e: 'Frase de desejo (optativa): próclise.' },
      { id: 'cp7', t: 'mc', q: 'Qual está correta?', o: ['Ele tinha-me prevenido.', 'Ele tinha prevenido-me.'], a: 0, e: 'Nunca se coloca pronome depois do particípio. Liga-se ao auxiliar: <b>tinha-me</b> prevenido.' },
      { id: 'cp8', t: 'mc', q: 'Qual está correta?', o: ['Quando o vi, corri.', 'Quando vi-o, corri.'], a: 0, e: 'Conjunção subordinativa (quando) atrai: <b>quando o</b> vi.' },
      { id: 'cp9', t: 'mc', q: 'Em um texto formal, qual opção é a mais adequada?', o: ['Encaminho-lhe o relatório em anexo.', 'Lhe encaminho o relatório em anexo.'], a: 0, e: 'Início de frase sem palavra atrativa: ênclise — <b>encaminho-lhe</b>.' },
    ],
  },

  /* ───────────────────────── 12 ───────────────────────── */
  {
    id: 'verbos', titulo: 'Verbos que dão trabalho', nivel: 'Avançado', icone: 'V', cor: '#B45309',
    resumo: 'Ver × vir, intervir, pôr, reaver, seja/esteja e o gerundismo.',
    teoria: [
      { h: 'VER × VIR no futuro do subjuntivo', p: `<b>Ver</b>: quando eu <b>vir</b>, se você <b>vir</b>, quando nós <b>virmos</b>.
        <br><b>Vir</b>: quando eu <b>vier</b>, se você <b>vier</b>, quando nós <b>viermos</b>.
        <br>${OK('Se eu vir o João, aviso.')} ${NO('Se eu ver o João')}<br>${OK('Quando você vier, traga o livro.')}` },
      { h: 'Derivados seguem o verbo base', p: `<ul><li><b>Intervir, convir, provir</b> seguem <i>vir</i>: ele <b>interveio</b> (${NO('interviu')}), se ele intervier.</li>
        <li><b>Manter, deter, obter, conter</b> seguem <i>ter</i>: se ele <b>mantiver</b>, ele <b>deteve</b>.</li>
        <li><b>Prever, rever</b> seguem <i>ver</i>: se eu <b>previr</b>… mas atenção: <b>prover</b> é regular em vários tempos (ele proveu).</li>
        <li><b>Compor, propor, supor</b> seguem <i>pôr</i>: se eu <b>propuser</b>, quando ele <b>compuser</b>.</li></ul>` },
      { h: 'Formas que não existem', p: `${OK('seja / esteja')} ${NO('seje / esteje')}<br>${OK('pôr / ponho')} ${NO('ponhar')}<br>${OK('chegado (tinha chegado)')} ${NO('tinha chego')}<br>${OK('trouxe')} ${NO('trusse')}<br>${OK('fiz / fez')} ${NO('fazi')}` },
      { h: 'REAVER (defectivo)', p: `Só tem as formas em que aparece o <b>v</b>: nós reavemos, eu reouve, ele reouve, se eu reouvesse.
        <br>${NO('Eu reavejo / ele reavê')} — não existem. Diga: "Eu recupero".` },
      { h: 'Particípios duplos', p: `Com <b>ter/haver</b>, use a forma regular; com <b>ser/estar</b>, a irregular:
        <br>Tinha aceitado / foi aceito · Tinha entregado / foi entregue · Tinha imprimido / foi impresso.
        <br>Exceção: <b>pago, ganho, gasto</b> são usados com os dois: tinha pago, foi pago.` },
      { h: 'Gerundismo', p: `${NO('Vou estar enviando o arquivo.')}<br>${OK('Vou enviar o arquivo.')} ${OK('Enviarei o arquivo.')}
        <br>O gerúndio indica ação em andamento; para ação pontual no futuro, use futuro simples ou "ir + infinitivo".` },
    ],
    exercicios: [
      { id: 'vb1', t: 'mc', q: 'Se eu ___ o seu irmão, darei o recado.', o: ['vir', 'ver', 'vier', 'veja'], a: 0, e: 'Futuro do subjuntivo de <b>ver</b>: se eu <b>vir</b>.' },
      { id: 'vb2', t: 'mc', q: 'Quando você ___ a São Paulo, me avise.', o: ['vier', 'vir', 'ver', 'viesse'], a: 0, e: 'Futuro do subjuntivo de <b>vir</b>: quando você <b>vier</b>.' },
      { id: 'vb3', t: 'mc', q: 'O juiz ___ na discussão.', o: ['interveio', 'interviu', 'intervio', 'interveu'], a: 0, e: '<b>Intervir</b> segue <i>vir</i>: ele veio → ele <b>interveio</b>.' },
      { id: 'vb4', t: 'mc', q: 'Espero que ele ___ feliz.', o: ['seja', 'seje', 'sejá', 'sesse'], a: 0, e: 'Presente do subjuntivo de ser: <b>seja</b>.' },
      { id: 'vb5', t: 'mc', q: 'Se ele ___ a calma, tudo dará certo.', o: ['mantiver', 'manter', 'manteve', 'mantesse'], a: 0, e: '<b>Manter</b> segue <i>ter</i>: se ele tiver → se ele <b>mantiver</b>.' },
      { id: 'vb6', t: 'mc', q: 'Eu já tinha ___ quando ela ligou.', o: ['chegado', 'chego', 'chegue', 'chegando'], a: 0, e: 'O particípio de chegar é <b>chegado</b>. "Chego" é presente (eu chego).' },
      { id: 'vb7', t: 'mc', q: 'Qual frase é mais adequada em um e-mail profissional?', o: ['Enviarei a proposta amanhã.', 'Vou estar enviando a proposta amanhã.'], a: 0, e: 'Evite o gerundismo. Use futuro simples ou "vou enviar".' },
      { id: 'vb8', t: 'mc', q: 'Se ele ___ uma solução, aceitaremos.', o: ['propuser', 'propor', 'propôr', 'propusesse'], a: 0, e: '<b>Propor</b> segue <i>pôr</i>: se ele puser → se ele <b>propuser</b>.' },
      { id: 'vb9', t: 'mc', q: 'A encomenda já foi ___.', o: ['entregue', 'entregada'], a: 0, e: 'Com <b>ser</b>, usa-se o particípio irregular: foi <b>entregue</b>. Com ter: tinha entregado.' },
      { id: 'vb10', t: 'mc', q: 'Ontem eu ___ o dinheiro que tinha perdido. (reaver)', o: ['reouve', 'reavi', 'reavejei', 'reavei'], a: 0, e: '<b>Reaver</b> segue <i>haver</i> nas formas que existem: eu houve → eu <b>reouve</b>.' },
      { id: 'vb11', t: 'fill', q: 'Complete com o verbo estar: "Tomara que amanhã ___ tudo bem."', a: ['esteja'], e: 'A forma correta é <b>esteja</b>. "Esteje" não existe.' },
    ],
  },

  /* ───────────────────────── 13 ───────────────────────── */
  {
    id: 'hifen', titulo: 'Hífen', nivel: 'Avançado', icone: '-', cor: '#0F766E',
    resumo: 'As regras do hífen depois do Novo Acordo, com os truques que resolvem 90% dos casos.',
    teoria: [
      { h: 'Vogais: iguais separam, diferentes juntam', p: `Prefixo terminado em vogal + palavra começando pela <b>mesma</b> vogal: hífen.
        <br>${OK('micro-ondas, anti-inflamatório, auto-observação')}
        <br>Vogais <b>diferentes</b>: junta. ${OK('autoescola, infraestrutura, extraoficial, semiaberto')}` },
      { h: 'Consoantes: iguais separam, diferentes juntam', p: `${OK('inter-regional, super-resistente, sub-bibliotecário')}<br>${OK('hiperativo, superinteressante, intermunicipal')}` },
      { h: 'Antes de H: hífen', p: `${OK('anti-higiênico, super-homem, pré-história, sobre-humano')}` },
      { h: 'R e S: dobra e junta', p: `Prefixo terminado em vogal + palavra começando por <b>r</b> ou <b>s</b>: dobra a consoante.
        <br>${OK('antirrugas, autossuficiente, contrarregra, minissaia, ultrassom')}` },
      { h: 'Sempre com hífen', p: `<b>ex-, vice-, pós-, pré-, pró-</b> (tônicos), <b>além-, aquém-, recém-, sem-</b>:
        <br>${OK('ex-presidente, vice-diretor, pós-graduação, pré-natal, recém-nascido, sem-terra')}` },
      { h: 'Casos especiais', p: `<ul>
        <li><b>co-</b> junta sempre: coautor, coerdeiro, cooperar.</li>
        <li><b>re-</b> junta sempre: reeleição, reedição.</li>
        <li><b>mal-</b> antes de vogal, h e l: mal-estar, mal-humorado, mal-limpo; antes de consoante: malcriado, malvisto.</li>
        <li><b>bem-</b>: bem-vindo, bem-estar, bem-te-vi.</li>
        <li>Compostos sem ligação: mandachuva, paraquedas, girassol, pontapé.</li>
        <li>Locuções perderam o hífen: dia a dia, fim de semana, café com leite. Exceções: cor-de-rosa, água-de-colônia, pé-de-meia, mais-que-perfeito.</li></ul>` },
    ],
    exercicios: [
      { id: 'hf1', t: 'mc', q: 'Qual grafia está correta?', o: ['micro-ondas', 'microondas', 'micro ondas', 'microndas'], a: 0, e: 'Vogais iguais (o + o): hífen.' },
      { id: 'hf2', t: 'mc', q: 'Qual grafia está correta?', o: ['autoescola', 'auto-escola', 'auto escola', 'autosescola'], a: 0, e: 'Vogais diferentes (o + e): junta.' },
      { id: 'hf3', t: 'mc', q: 'Qual grafia está correta?', o: ['antirrugas', 'anti-rugas', 'antirugas', 'anti rugas'], a: 0, e: 'Vogal + r: dobra o r e junta.' },
      { id: 'hf4', t: 'mc', q: 'Qual grafia está correta?', o: ['autossustentável', 'auto-sustentável', 'autosustentável', 'auto sustentável'], a: 0, e: 'Vogal + s: dobra o s e junta.' },
      { id: 'hf5', t: 'mc', q: 'Qual grafia está correta?', o: ['super-homem', 'superhomem', 'superomem', 'super homem'], a: 0, e: 'Antes de h: hífen.' },
      { id: 'hf6', t: 'mc', q: 'Qual grafia está correta?', o: ['infraestrutura', 'infra-estrutura', 'infra estrutura', 'infrastrutura'], a: 0, e: 'Vogais diferentes (a + e): junta.' },
      { id: 'hf7', t: 'mc', q: 'Qual grafia está correta?', o: ['ex-marido', 'exmarido', 'ex marido', 'exs-marido'], a: 0, e: '<b>Ex-</b> (no sentido de anterior) sempre leva hífen.' },
      { id: 'hf8', t: 'mc', q: 'Qual grafia está correta?', o: ['coautor', 'co-autor', 'co autor', 'cooautor'], a: 0, e: 'O prefixo <b>co-</b> sempre se junta: coautor, coordenar, coerdeiro.' },
      { id: 'hf9', t: 'mc', q: 'Qual grafia está correta?', o: ['mal-humorado', 'malhumorado', 'mau-humorado', 'mal humorado'], a: 0, e: '<b>Mal-</b> antes de h: hífen.' },
      { id: 'hf10', t: 'mc', q: 'Qual grafia está correta?', o: ['fim de semana', 'fim-de-semana', 'fim-de semana', 'fimdesemana'], a: 0, e: 'As locuções perderam o hífen com o Novo Acordo: <b>fim de semana</b>, dia a dia.' },
      { id: 'hf11', t: 'mc', q: 'Qual grafia está correta?', o: ['inter-regional', 'interregional', 'inter regional', 'interrregional'], a: 0, e: 'Consoantes iguais (r + r): hífen.' },
      { id: 'hf12', t: 'mc', q: 'Qual grafia está correta?', o: ['paraquedas', 'para-quedas', 'pára-quedas', 'para quedas'], a: 0, e: 'Composto em que se perdeu a noção de composição: tudo junto.' },
      { id: 'hf13', t: 'mc', q: 'Qual grafia está correta?', o: ['cor-de-rosa', 'cor de rosa', 'cor-de rosa', 'cordirosa'], a: 0, e: '<b>Cor-de-rosa</b> é uma das exceções que mantiveram o hífen.' },
    ],
  },

  /* ───────────────────────── 14 ───────────────────────── */
  {
    id: 'estilo', titulo: 'Estilo e clareza', nivel: 'Avançado', icone: '✎', cor: '#475569',
    resumo: 'Pleonasmo, ambiguidade, "a nível de" e outros vícios que enfraquecem o texto.',
    teoria: [
      { h: 'Pleonasmo vicioso', p: `Repetição inútil de ideia:
        <br>${NO('subir para cima')} ${NO('entrar para dentro')} ${NO('elo de ligação')} ${NO('encarar de frente')}<br>${NO('há anos atrás')} ${NO('surpresa inesperada')} ${NO('planejar antecipadamente')} ${NO('outra alternativa')}
        <br>Em literatura, o pleonasmo pode ser intencional (de estilo): "Vi com meus próprios olhos".` },
      { h: 'Ambiguidade', p: `Frase com dois sentidos possíveis:
        <br>"O policial prendeu o ladrão <b>em sua casa</b>." — na casa de quem?
        <br>Reescreva: "O policial prendeu o ladrão na casa dele (do ladrão)."` },
      { h: '"A nível de"', p: `${NO('A nível de empresa, crescemos.')}<br>${OK('Em nível de empresa / No âmbito da empresa, crescemos.')}
        <br>"Ao nível de" só no sentido de altura: "ao nível do mar".` },
      { h: 'Cacofonia e eco', p: `<b>Cacofonia</b>: som feio ou ridículo da junção de palavras: "bo<b>ca dela</b>", "<b>por cada</b>", "ela <b>tinha</b>".
        <br><b>Eco</b>: rimas involuntárias: "A <b>ação</b> da <b>população</b> causou <b>comoção</b>."` },
      { h: 'Clareza acima de tudo', p: `<ul><li>Prefira frases curtas: uma ideia por frase.</li>
        <li>Prefira a ordem direta: sujeito + verbo + complemento.</li>
        <li>Corte palavras vazias: "no sentido de", "de forma que", "questão de".</li>
        <li>Prefira a voz ativa: "A equipe aprovou o plano" em vez de "O plano foi aprovado pela equipe".</li></ul>` },
    ],
    exercicios: [
      { id: 'es1', t: 'mc', q: 'Qual expressão NÃO é pleonasmo vicioso?', o: ['descer as escadas', 'subir para cima', 'elo de ligação', 'surpresa inesperada'], a: 0, e: '"Descer as escadas" não repete a ideia. As demais são redundantes.' },
      { id: 'es2', t: 'mc', q: 'Qual frase está adequada à norma-padrão?', o: ['Em nível nacional, o índice caiu.', 'A nível nacional, o índice caiu.'], a: 0, e: 'Use <b>em nível de</b> (ou "no âmbito"). "A nível de" é condenado pela norma.' },
      { id: 'es3', t: 'mc', q: '"Vou estar verificando e vou estar retornando." Qual a melhor reescrita?', o: ['Vou verificar e retorno em seguida.', 'Vou estar verificando e retornando.', 'Estarei verificando e estarei retornando.', 'Vou estar a verificar e retornar.'], a: 0, e: 'Corte o gerundismo: <b>vou verificar</b> e retorno.' },
      { id: 'es4', t: 'mc', q: '"A mãe falou com a filha sobre seu namorado." Qual o problema?', o: ['Ambiguidade', 'Pleonasmo', 'Cacofonia', 'Erro de concordância'], a: 0, e: '"Seu namorado" pode ser da mãe ou da filha: <b>ambiguidade</b>.' },
      { id: 'es5', t: 'mc', q: 'Qual expressão é redundante?', o: ['há dez anos atrás', 'há dez anos', 'dez anos atrás', 'faz dez anos'], a: 0, e: '<b>Há</b> e <b>atrás</b> indicam passado: usar os dois é pleonasmo.' },
      { id: 'es6', t: 'mc', q: 'Em "Beijei a boca dela", que vício de linguagem aparece?', o: ['Cacofonia', 'Eco', 'Pleonasmo', 'Gerundismo'], a: 0, e: 'A junção "bo<b>ca dela</b>" forma um som desagradável ("cadela"): <b>cacofonia</b>.' },
      { id: 'es7', t: 'mc', q: 'Qual opção é mais clara e direta?', o: ['A diretoria aprovou o orçamento.', 'O orçamento foi aprovado por parte da diretoria.', 'No que tange ao orçamento, houve a aprovação dele por parte da diretoria.', 'Foi aprovado, pela diretoria, no sentido do orçamento.'], a: 0, e: 'Ordem direta e voz ativa: sujeito + verbo + complemento.' },
    ],
  },
];

/* Palavras para o ditado (ouvir e escrever) */
window.DITADO = [
  { p: 'exceção', d: 'aquilo que foge à regra' },
  { p: 'privilégio', d: 'vantagem especial' },
  { p: 'cabeleireiro', d: 'profissional que corta cabelo' },
  { p: 'beneficente', d: 'que faz o bem, caridoso' },
  { p: 'empecilho', d: 'obstáculo' },
  { p: 'adivinhar', d: 'descobrir por intuição' },
  { p: 'iogurte', d: 'alimento feito de leite fermentado' },
  { p: 'mortadela', d: 'tipo de embutido' },
  { p: 'travesseiro', d: 'almofada para a cabeça' },
  { p: 'salsicha', d: 'embutido do cachorro-quente' },
  { p: 'berinjela', d: 'legume roxo' },
  { p: 'xícara', d: 'recipiente para café' },
  { p: 'chuchu', d: 'legume verde' },
  { p: 'enxergar', d: 'ver' },
  { p: 'mexer', d: 'movimentar' },
  { p: 'majestade', d: 'tratamento dado a reis' },
  { p: 'gorjeta', d: 'gratificação ao garçom' },
  { p: 'obsessão', d: 'ideia fixa' },
  { p: 'discussão', d: 'debate' },
  { p: 'excesso', d: 'exagero' },
  { p: 'pretensão', d: 'intenção, ambição' },
  { p: 'ascensão', d: 'subida' },
  { p: 'paralisar', d: 'parar, imobilizar' },
  { p: 'analisar', d: 'examinar' },
  { p: 'frequente', d: 'que acontece muitas vezes' },
  { p: 'ideia', d: 'pensamento' },
  { p: 'assembleia', d: 'reunião de pessoas' },
  { p: 'linguiça', d: 'embutido de carne' },
  { p: 'micro-ondas', d: 'forno elétrico' },
  { p: 'autoescola', d: 'escola de direção' },
  { p: 'infraestrutura', d: 'base, estrutura' },
  { p: 'previsão', d: 'o que se prevê' },
  { p: 'hesitar', d: 'ficar em dúvida' },
  { p: 'ojeriza', d: 'antipatia' },
  { p: 'jiló', d: 'fruto amargo' },
  { p: 'atrás', d: 'na parte de trás' },
  { p: 'através', d: 'por meio de' },
  { p: 'quiseram', d: 'passado do verbo querer' },
  { p: 'pesquisar', d: 'investigar' },
  { p: 'reivindicar', d: 'exigir um direito' },
];

/* Dúvidas rápidas (consulta) */
window.DUVIDAS = [
  ['a cerca / acerca / há cerca', 'Acerca de = sobre. Há cerca de = faz aproximadamente. A cerca = a grade.'],
  ['a fim / afim', 'A fim de = para. Afim = semelhante, com afinidade.'],
  ['a gente / agente', 'A gente = nós. Agente = quem age (agente de trânsito).'],
  ['à toa / à-toa', 'Hoje se escreve sempre "à toa", sem hífen.'],
  ['ao encontro / de encontro', 'Ao encontro de = a favor, na mesma direção. De encontro a = contra, em choque.'],
  ['ao invés de / em vez de', 'Ao invés de = ao contrário de. Em vez de = no lugar de (serve para tudo).'],
  ['anexo / em anexo', 'Anexo varia (seguem anexas as fotos). Em anexo não varia.'],
  ['aonde / onde', 'Aonde = para onde (movimento). Onde = lugar fixo.'],
  ['bastante / bastantes', 'Varia junto de substantivo (bastantes livros); não varia junto de adjetivo (bastante caros).'],
  ['cessão / sessão / seção', 'Cessão = ato de ceder. Sessão = reunião, exibição. Seção = parte, departamento.'],
  ['conserto / concerto', 'Conserto = reparo. Concerto = apresentação musical; harmonia.'],
  ['demais / de mais', 'Demais = muito, os outros. De mais = oposto de "de menos" (nada de mais).'],
  ['descrição / discrição', 'Descrição = ato de descrever. Discrição = qualidade de quem é discreto.'],
  ['eminente / iminente', 'Eminente = importante, ilustre. Iminente = prestes a acontecer.'],
  ['flagrante / fragrante', 'Flagrante = evidente, no ato. Fragrante = perfumado.'],
  ['haja / aja', 'Haja = verbo haver (que haja paz). Aja = verbo agir (aja com calma).'],
  ['há / a (tempo)', 'Há = passado (faz). A = futuro ou distância.'],
  ['infligir / infringir', 'Infligir = aplicar pena. Infringir = desrespeitar (infringir a lei).'],
  ['mal / mau', 'Mal ↔ bem. Mau ↔ bom.'],
  ['mas / mais', 'Mas = porém. Mais = quantidade.'],
  ['meio / meia', 'Meio = um pouco (invariável): meio cansada. Meia = metade: meia hora.'],
  ['menos / menas', '"Menas" não existe. Menos é sempre invariável.'],
  ['mim / eu', 'Para eu + verbo (para eu fazer). Para mim sem verbo (é para mim).'],
  ['porque / por que / por quê / porquê', 'Pergunta: por que. Fim de frase: por quê. Resposta: porque. Com artigo: o porquê.'],
  ['ratificar / retificar', 'Ratificar = confirmar. Retificar = corrigir.'],
  ['senão / se não', 'Senão = caso contrário, exceto. Se não = condição (se + não).'],
  ['tampouco / tão pouco', 'Tampouco = também não. Tão pouco = muito pouco.'],
  ['tráfego / tráfico', 'Tráfego = trânsito. Tráfico = comércio ilegal.'],
  ['vultoso / vultuoso', 'Vultoso = volumoso, de grande valor (quantia vultosa). Vultuoso = inchado (rosto vultuoso).'],
  ['viagem / viajem', 'Viagem = substantivo. Viajem = verbo (que eles viajem).'],
  ['vêm / veem', 'Vêm = verbo vir (eles vêm). Veem = verbo ver (eles veem).'],
  ['têm / tem', 'Têm = eles (plural). Tem = ele (singular).'],
];
