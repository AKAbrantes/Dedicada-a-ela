/* ============ CONTEÚDO EDITÁVEL ============
   Troque os textos entre [colchetes] pelos seus. Para acrescentar um item
   (carta, música, foto, promessa), copie uma linha {...} e cole logo abaixo.
   Fotos: em "src" ponha o endereço da imagem. Links: Spotify ou YouTube. */
const CONTEUDO = {
  /* Música que toca de fundo. Ponha o arquivo na pasta "audio" (ex.: "audio/musica.mp3")
     e escreva o caminho em src. Use um arquivo seu. Deixe src vazio para ficar sem som. */
  audio: {src:"audio/musica.mp3", titulo:"Me Chamando de Paixão", artista:"Jorge Ben Jor", tocarAoEntrar:true},
  promessas: [
    {titulo:"Uma promessa em meio ao silêncio", contexto:"Prometemos não nos abandonarmos", lembranca:"No último dia em Recife, enquanto estávamos deitados na cama, aproveitando nossos últimos momentos juntinhos antes da minha partida.", reflexao:"Guardo essa promessa com muito carinho porque, naquele instante, suas palavras me trouxeram uma sensação de acolhimento que jamais vou esquecer. Foi uma das lembranças mais bonitas que construímos juntos."},
    {titulo:"Um futuro ao seu lado", contexto:"Eu te prometo que ainda vou me casar com você", lembranca:"Durante uma das nossas conversas sobre o futuro e sobre a vida que imaginávamos construir juntos.", reflexao:"Guardo essa promessa porque, naquele momento, eu realmente conseguia imaginar uma vida inteira ao seu lado. Era a minha maneira de dizer que, entre tantos planos, você estava nos meus mais bonitos."}
  ],
  musicas: [
    {nome:"Me Chamando de Paixão", artista:"Jorge Ben Jor", descricao:"Pois eu amei um anjo Eu dormi com um anjo Eu vivi com um anjo Me chamando de paixão", link:"https://open.spotify.com/intl-pt/track/5ayMrwnzBZ9QanL2M9A5Ey?si=380be3a7a24b4561"},
    {nome:"No escuro", artista:"Ana Gabriela  (part. ANAVITÓRIA)", descricao:"No escuro, só quando for nós dois Mas eu quero que o mundo inteiro saiba", historia:"me faz lembrar de cada momento nosso juntos", link:"https://open.spotify.com/intl-pt/track/2pWMc34naG2miGcu5R4kYY?si=db2742247fef492e"},
    {nome:"Monalisa", artista:"Jorge Vecillo", descricao:"Me fascina Deusa com ar de menina", historia:"essa não sai da minha cabeça depois que você me dedicou", link:"https://open.spotify.com/intl-pt/track/35lcN4HxxsiwIq6ILSKVSh?si=2e4e11d4d8f748e5"}
  ],
  fotos: [
    {src:"fotos/foto1.jpeg", legenda:"Saruê só queria tirar sua sonequinha em paz, mas parece que alguém tinha outros planos"},
    {src:"fotos/foto2.jpeg", legenda:"Depois desse beijo, acho que nem preciso explicar por que eu queria tanto ter você sempre por perto."},
    {src:"fotos/foto3.jpeg", legenda:"Uma das minhas fotos favoritas. Não sei se gosto mais da foto ou do jeito que você aparece olhando pra mim."}
  ],
  pequenas: [
    "Eu poderia passar horas falando sobre seus detalhes, mas acho que nunca conseguiria explicar o quanto é bonito gostar de você. Até nas coisas mais simples, você sempre encontra um jeito de ser especial pra mim.",
    "em tanta coisa em você que eu gosto, mas são justamente os pequenos detalhes que mais me encantam. Seu jeitinho, suas manias, suas expressões… coisas simples que, quando vêm de você, nunca são só simples.",
    "Talvez você nem perceba, mas eu reparo em muita coisa. No seu sorriso, nos seus olhinhos, nas suas brincadeiras e até nas pequenas manias. Gosto de você por inteiro, inclusive naquilo que talvez você nem imagine que alguém nota."
  ],
  /* CARTAS: cada carta é um bloco {...}, e os blocos são separados por vírgula.
     O texto vai entre crases ` ` (a tecla do acento grave), assim dá para colar a carta
     inteira, com parágrafos. Aspas comuns " " não aceitam quebra de linha e quebram o site. */
  cartas: [
    {titulo:"Recife", data:"22/09/2026", texto:`Chelly,

Às vezes eu paro pra lembrar da nossa viagem e fico pensando em como é engraçado que alguns dias possam significar tanto pra gente.

Eu passei tanto tempo imaginando como seria te encontrar, como seria finalmente poder olhar nos teus olhos sem uma tela entre a gente, poder segurar tua mão, te abraçar sem precisar calcular quantos quilômetros nos separavam depois daquele abraço. E quando finalmente aconteceu, foi ainda mais bonito do que eu tinha imaginado.

Recife vai sempre ter um significado diferente pra mim. Não sei se você tem noção do quanto aqueles dias foram especiais. Foram três dias que, sem exagero nenhum, estão entre os melhores da minha vida.

Eu lembro de cada abraço, de cada beijo, de cada conversa, de cada besteira que a gente falou. Lembro de olhar pra você e pensar que, depois de tanto tempo imaginando aquele momento, eu finalmente estava ali. Você estava ali. E eu podia simplesmente ficar pertinho de você.

Sabe uma coisa que eu gosto de lembrar? Não eram necessariamente os lugares que faziam tudo ser especial. Era ter você comigo. Podia ser um passeio, uma conversa qualquer ou simplesmente aqueles momentos em que a gente não precisava fazer absolutamente nada. Sua companhia já fazia tudo valer a pena.

Eu queria que o tempo passasse um pouquinho mais devagar. Queria guardar cada detalhe daqueles dias, desde as coisas mais bonitas até as besteirinhas que provavelmente só fazem sentido pra gente. Porque, no fim, são justamente essas pequenas coisas que tornam uma lembrança tão nossa.

E se tem uma coisa que aquela viagem me ensinou é que existem abraços que a gente não esquece. O seu é um deles.

Lembro de como eu queria aproveitar cada segundo, de como parecia que as horas passavam depressa demais e de como era bom simplesmente olhar pra você e saber que não precisava imaginar como seria estar ali. Eu estava.

Também lembro de voltar pra casa com o coração cheio de histórias. Com um monte de lembranças que eu sabia que guardaria por muito tempo. E, mesmo com aquela saudade que apareceu depois, havia uma felicidade enorme por ter vivido tudo aquilo.

Sei que ainda existem tantas coisas bonitas no mundo pra conhecer, tantos lugares pra visitar e tantas experiências pra viver. Mas uma das minhas lembranças favoritas sempre vai ser aquela viagem em que o lugar mais especial de todos era simplesmente estar ao seu lado.

Obrigado por aqueles dias, minha pequena.

Por cada abraço demorado, por cada sorriso, por cada olhar e por ter feito daqueles momentos algo tão especial pra mim.

Com carinho,

Thiago.`},
    {titulo:"Minha pequena", data:"17/11/2026", texto:`Eu nunca fui muito bom com cartas. Na verdade, nunca fui muito bom com essas coisas de colocar sentimentos no papel. Sempre achei que algumas coisas eram difíceis demais de explicar, que nenhuma palavra seria suficiente pra transmitir aquilo que a gente sente de verdade.

Mas aí apareceu você.

E olha só onde eu vim parar. Escrevendo cartas, fazendo poesias, passando madrugadas tentando encontrar uma maneira de explicar o quanto alguém pode ser especial.

Às vezes eu mesmo acho engraçado. Logo eu, que nunca tive o costume de escrever essas coisas, me peguei procurando palavras bonitas, guardando frases, prestando atenção em cada detalhe e transformando sentimentos em versos. Acho que você nem imagina quantas vezes comecei um texto, apaguei tudo e comecei novamente porque parecia que ainda faltava alguma coisa.

E talvez sempre falte. Porque, por mais que eu escreva, nunca vou conseguir colocar tudo o que sinto em algumas páginas.

Sabe, Chelly, uma das coisas mais bonitas que você me proporcionou foi me fazer reencontrar uma parte de mim que eu já não encontrava fazia muito tempo.

Aquele Thiago dos olhão. Aquele do sorriso de dois dentinhos, que vivia dando risada, que encontrava graça nas coisas mais bobas e que tinha uma leveza que eu sentia tanta falta.

Eu gosto muito de lembrar disso.

Gosto de lembrar dos teus olhinhos grandes olhando pra mim, do teu sorriso, das vezes em que eu simplesmente ficava te admirando sem nem perceber. Gosto de lembrar da primeira vez que vi teu cabelo de pertinho, de como me encantei contigo e de como cada pequeno detalhe seu foi encontrando um espaço especial na minha memória.

Você é uma pessoa incrível, Chelly. E talvez uma das coisas que eu mais admire em você seja a maneira como, muitas vezes sem perceber, você me fez enxergar coisas boas em mim mesmo. Você me fez olhar pra algumas partes minhas com mais carinho.

E tem também as músicas.

É engraçado como algumas delas deixaram de ser apenas músicas depois de você. Tem aquelas que me fazem lembrar de uma conversa, outras que me levam diretamente pra algum momento nosso. Algumas foram presentes seus, outras parecem ter encontrado um significado diferente depois que passaram a fazer parte da nossa história.

E sempre que escuto determinadas músicas, parece que uma lembrança inteira resolve aparecer de uma vez.

Acho bonito isso. A maneira como uma voz, uma melodia ou até um pequeno trecho consegue guardar tanta coisa.

Talvez seja por isso que eu escreva tanto. Porque existem lembranças que eu não quero deixar perdidas no meio dos dias. Existem detalhes que merecem ser guardados, e você tem tantos deles.

Eu queria que você soubesse que cada carta, cada poesia e cada palavra que escrevi nasceu de um lugar muito sincero. Não porque eu soubesse escrever bonito, mas porque você me fez querer tentar.

E se algum dia você se perguntar o que deixou de especial na minha vida, espero que se lembre disso: em algum momento, uma pessoa que nunca foi de escrever começou a escrever sobre você. Uma pessoa que nem sempre encontrava motivos pra sorrir voltou a dar risada das coisas mais simples.

E isso é uma das lembranças mais bonitas que carrego.

Eu te amo muito, minha pequena. E sou muito grato por ter conhecido essa menina dos olhinhos grandes, do sorriso bonito e de tantos detalhes que eu poderia passar páginas tentando descrever.

Com todo o meu carinho,

Thiago.`}
  ]
};
/* ============ FIM DO CONTEÚDO ============ */
