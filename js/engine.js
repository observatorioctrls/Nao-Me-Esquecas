"use strict";

(function() {
     const DAY_COUNT = 7;
  const CHAPTER_DATES = [
    "17 de novembro", "18 de novembro", "19 de novembro", "20 de novembro",
    "21 de novembro", "22 de novembro", "23 de novembro"
  ];
    
    const DAY_LENGTHS = [150000, 140000, 130000, 120000, 90000, 80000, 70000];
    function lengthForDay(day) {
      return DAY_LENGTHS[day - 1] || DAY_LENGTHS[DAY_LENGTHS.length - 1];
    }
  const STORAGE_KEY = "feed-dashboard-state-v2";
  const translations = {
    "não-me-esqueças": "forget-me-not",
    "seu espaço, seu feed": "your space, your feed",
    "Um lugar perdido no tempo, estranhos que não param de chegar e uma garota em buscas de respostas que só você pode encontrar. Você consegue encontrar Carolina antes do tempo acabar?": "A place lost in time, strangers who keep arriving, and a girl searching for answers only you can find. Can you find Carolina before time runs out?",
    "Idioma": "Language",
    "Nome do blog": "Blog name",
    "Digite o nome do seu blog": "Enter your blog name",
    "Entrar no dashboard ": "Enter dashboard ",
    "Entrar": "Enter",
    "Nova notificação": "New notification",
    "começou a seguir você": "started following you",
    "Seguido por cara.lina": "Followed by cara.lina",
  "Galeria": "Gallery",
  "Fotos postadas": "Posted photos",
     "Fotos em que está marcada": "Photos tagged in",
   "Fotos": "Photos",
   "Nenhuma foto ainda.": "No photos yet.",
    "Seguir de volta": "Follow back",
    "Seu progresso fica salvo neste navegador.": "Your progress is saved in this browser.",
    "Cada entrada começa no Dia 1. Seus rascunhos ficam salvos neste navegador.": "Each session starts on Day 1. Your drafts are saved in this browser.",
    "Informações do dashboard": "Dashboard information",
    "Seções do dashboard": "Dashboard sections",
    "Dashboard": "Dashboard",
    "Inbox": "Inbox",
    "Rascunhos": "Drafts",
    "Arquivo": "Archive",
    "Personalizar": "Customize",
    "Ajustes": "Settings",
         "Mudar foto de perfil": "Change profile picture",
     "Adicione um status...": "Add a status...",
     "Salvar status": "Save status",
     "Status atualizado.": "Status updated.",

    "Voltar ao login": "Return to welcome screen",
    "feed, início": "feed, home",
    "O que está pensando?": "What are you thinking?",
    "Escrever": "Write",
    "Atualizar agora ↻": "Refresh now ↻",
    "feed em sincronia": "feed in sync",
    "Seu blog": "Your blog",
    "Online agora": "Online now",
    "Recomendado para você!": "Recommended for you!",
    "Pessoas acompanhando o feed · ilustrativo": "People following the feed · illustrative",
    "lendo o feed": "reading the feed",
    "em busca de algo": "looking for something",
    "No momento em que pisei nesta cidade, senti que finalmente comecei a te conhecer. O chão molhado pela chuva em que quase escorreguei serviu muito bem pra representar esse sentimento. O susto seguido pelo alívio em me segurar antes da queda, a adrenalina pulsando em minhas veias, indicando que aquele terreno não me era familiar. Ou talvez fosse familiar demais. Afinal ainda podemos escorregar naquilo que conhecemos.": "The moment I set foot in this city, I felt that I had finally begun to know you. The rain-soaked ground where I almost slipped was a fitting representation of that feeling. The shock followed by the relief of catching myself before I fell, the adrenaline pulsing through my veins, telling me that the ground was unfamiliar. Or perhaps it was all too familiar. After all, we can still slip on what we know.",
    "Pessoas online": "People online",
    "lâmpadas, mariposas, cidade à noite.": "lamps, moths, city at night.",
    "Próxima atualização": "Next update",
    "O próximo dia começa em": "The next day starts in",
    "A cada 2 minutos e 30 segundos reais, o relógio chega às 18:00, o feed atualiza e um novo ciclo começa em 10:00.": "Every 2 minutes and 30 seconds of real time, the clock reaches 6:00 PM, the feed updates, and a new cycle begins at 10:00 AM.",
    "Sobre o tempo": "About time",
    "Você pode esperar a atualização automática ou usar “Atualizar agora” para avançar o feed.": "You can wait for the automatic update or use “Refresh now” to advance the feed.",
    "FIM DOS SETE DIAS": "THE END OF SEVEN DAYS",
    "Obrigada por ler.": "Thank you for reading.",
    "Você chegou ao fim dos sete dias desta história. Obrigada por acompanhar cada feed e fazer parte desta jornada.": "You have reached the end of this seven-day story. Thank you for following every feed and being part of this journey.",
    "Sobre a obra": "About the story",
    "Ler novamente ↻": "Read again ↻",
    "Não-Me-Esqueças é uma obra de literatura digital interativa ambientada na interface simulada de uma rede social, desenvolvida como projeto final da disciplina: “Literatura e Novas Mídias”. A obra investiga a transformação da digitalidade contemporânea: a passagem da internet de um espaço de comunidade, troca afetiva e expressão pessoal para um ambiente padronizado de vitrine, consumo e aceleração algorítmica.": "Não-Me-Esqueças is an interactive digital literature work set in the simulated interface of a social network, developed as the final project for the course “Literatura e Novas Mídias”. The work explores the transformation of contemporary digital culture: the shift of the internet from a space for community, emotional exchange and personal expression to a standardized environment of display, consumption and algorithmic acceleration.",
    "Música por: Andrii Hroza": "Music by: Andrii Hroza",
    "Não-Me-Esqueças © 2026 por Gabriela Langame Oliveira está licenciada sob": "Não-Me-Esqueças © 2026 by Gabriela Langame Oliveira is licensed under",
    "Licença Creative Commons Atribuição-NãoComercial 4.0 Internacional": "Creative Commons Attribution-NonCommercial 4.0 International License",
    "Voltar ao agradecimento": "Back to thank-you",
    "PERSONALIZAR PERFIL": "CUSTOMIZE PROFILE",
    "Escolha uma cor": "Choose a color",
    "Visualize as opções e selecione a cor do seu avatar.": "Preview the options and select your avatar color.",
    "Opções de cor do avatar": "Avatar color options",
    "Cor âmbar": "Amber",
    "Cor azul": "Blue",
    "Cor violeta": "Violet",
    "Cor verde": "Green",
    "Cor coral": "Coral",
    "Concluir": "Done",
    "Fechar": "Close",
    "A contagem dos sete dias recomeçou.": "The seven-day countdown has restarted.",
         "VOCÊ SABIA?": "DID YOU KNOW?",
     "DICA DO DIA!": "DAILY TIP!",
     "FIQUE LIGADO!": "HEADS UP!",
     "NOVIDADE NO SEU FEED!": "NEW IN YOUR FEED!",
     "MENOS RUÍDO, MAIS ESTÉTICA!": "LESS NOISE, MORE AESTHETICS!",
     
     "SABIA QUE...": "DID YOU KNOW...",
     "Sabia que você pode deixar o seu perfil com a sua cara? Escolha uma música favorita, escreva algo sincero na sua bio e conte sobre o seu dia sem pressa. Aqui, cada detalhe importa — até as fotos tremidas!": "Did you know you can make your profile feel like you? Pick a favorite song, write something sincere in your bio and share your day without rushing. Here, every detail matters, even the shaky photos!",
     "Notou algum perfil estranho rondando suas publicações ou enviando mensagens sem foto? Você pode bloquear ou denunciar contas suspeitas a qualquer momento.": "Noticed a strange profile hanging around your posts or sending messages without a photo? You can block or report suspicious accounts at any time.",
     "Sabia que agora você não precisa esperar seus amigos postarem para descobrir coisas incríveis? A partir de hoje, o seu feed vai sugerir publicações relevantes, tendências e inspirações selecionadas especialmente para você! Aproveite a nova experiência.": "Did you know you no longer have to wait for your friends to post to discover amazing things? From today, your feed will suggest relevant posts, trends and inspiration picked just for you! Enjoy the new experience.",
     "Você sabia que perfis sem atividade recente são movidos automaticamente para o final da sua lista? Assim, sua tela fica sempre limpa, atualizada e cheia de novidades fresquinhas para você explorar!": "Did you know that profiles with no recent activity are automatically moved to the bottom of your list? That way your screen always stays clean, up to date and full of fresh news to explore!",
     "Para manter o ambiente sempre saudável, nosso sistema revisa automaticamente publicações fora do padrão e contas sem vínculo ativo. Se algo parecer estranho ou fora de lugar, não se preocupe: a gente cuida disso para você! :)": "To keep the environment healthy, our system automatically reviews off-standard posts and inactive accounts. If something looks strange or out of place, don't worry: we take care of it for you! :)",
     "A maioria das pessoas leva menos de dois segundos para decidir o que vale a pena ler? Não se prenda a textos longos! Role para acompanhar o que está acontecendo agora antes que a página atualize.": "Most people take less than two seconds to decide whether something is worth reading? Don't get stuck on long texts! Scroll to keep up with what's happening now before the page refreshes.",
    "MADRUGADA": "EARLY HOURS",
    "SINAL FRACO": "WEAK SIGNAL",
    "FORA DE ORDEM": "OUT OF ORDER",
    "A RESPOSTA": "THE ANSWER",
    "SEM RETORNO": "NO RETURN",
    "A PORTA": "THE DOOR",
    "ÚLTIMO FEED": "FINAL FEED",
         "A internet é um lugar enorme, mas o seu cantinho não precisa ser! Mantenha seu círculo fechado, não aceite solicitações de estranhos e compartilhe seus momentos apenas com quem você realmente conhece. Boas conexões começam com segurança! :)": "Did you know? The internet is a huge place, but your little corner doesn't have to be! Keep your circle closed, don't accept requests from strangers, and share your moments only with people you really know. Good connections start with safety! :)",
     "A cidade ainda está acordada.": "The city is still awake.",
    "Tem algo novo entre os posts de sempre.": "Something new among the usual posts.",
    "As notas chegaram antes do post.": "The notes arrived before the post.",
    "Seu blog publicou enquanto você não olhava.": "Your blog posted while you weren't looking.",
    "As mensagens começam a se repetir.": "The messages are starting to repeat.",
    "Desta vez, alguém responde do outro lado.": "This time, someone answers from the other side.",
    "O último dia começa com uma notificação.": "The last day begins with a notification.",
    "há 2h": "2h ago",
    "há 40min": "40m ago",
    "há 1min": "1m ago",
    "há 3min": "3m ago",
    "há 8min": "8m ago",
    "há 2min": "2m ago",
    "há 30s": "30s ago",
    "há 20s": "20s ago",
    "há 10s": "10s ago",
    "agora": "now",
    "alguém mais saiu do mercado com a música do caixa na cabeça? a minha hoje é a do anúncio de sabão.": "did anyone else leave the market with the checkout music stuck in their head? Mine is the soap commercial today.",
    "poste na chuva, 1h12. a cidade inteira num loading eterno e ninguém reclama.": "streetlight in the rain, 1:12 AM. The whole city is stuck loading forever and nobody complains.",
    "deixei a água do chá esfriar de propósito. ficou honesto.": "I let the tea cool on purpose. It felt honest.",
    "Tenho entrado em alguns chatrooms, e meu deus... Assim, tem muita gente legal, mas muita muita gente esquisita. É engraçado pensar que a gente pode conhecer alguém na vida real e não fazer ideia de como elas são nas redes sociais, e também podemos conhecer alguém online e não fazer ideia de como a pessoa é na vida real. Me pergunto se sou muito diferente aqui.": "I've been joining some chatrooms, and oh my god... There are lots of nice people, but also so many weird ones. It's funny to think that we can know someone in real life and have no idea what they're like on social media, and we can also meet someone online and have no idea what they're like in real life. I wonder if I'm very different here.",
    "uma conta sem avatar curtiu um post meu de seis anos atrás. não reconheço o nome.": "An account with no avatar liked a post of mine from six years ago. I don't recognize the name.",
    "tem muita gente que acha que sabe tudo": "A lot of people think they know everything.",
    "a linha ficou muda no meio da frase. talvez eu devesse ter parado de digitar.": "The line went silent in the middle of the sentence. Maybe I should have stopped typing.",
         "Provando essa nova marca que tá todo mundo falando sobre. Sinceramente, achei sem graça.": "Trying this new brand everyone has been talking about. Honestly, I thought it was underwhelming.",
     "É isso, tão querendo mesmo censurar as pessoas em todo lugar. Não fiquem surpresos quando isso aqui encher de robôs e frases prontas.": "That's it, they really want to censor people everywhere. Don't be surprised when this place fills up with robots and canned phrases.",
     "que pessimismo": "what pessimism",
    "você já leu isso. desta vez, não responda.": "You've read this before. This time, don't answer.",
    "Quão maluco seria encontrar gente que conheci na internet na vida real? Sei que existe o perigo por serem desconhecidos, mas não tem aquela frase sobre desconhecidos serem amigos que não conhecemos ainda?": "How crazy would it be to meet people I met on the internet in real life? I know there's danger because they're strangers, but isn't there that saying about strangers being friends we haven't met yet?",
     "To tão triste pela nota que tirei nessa prova, ai se eu tivesse estudado mais acho que teria sido bem melhor…": "I'm so sad about the grade I got on this test. Oh, if only I had studied more, I think it would have been much better…",
     "Tenho que ir visitar meus avós no final de semana, mas realmente não queria ir. Desde que minha avó traiu meu avô com o irmão dele o clima lá tá terrível, é indireta atrás de indireta. Quem aguenta?": "I have to visit my grandparents this weekend, but I really didn't want to go. Since my grandmother cheated on my grandfather with his brother, the atmosphere there is terrible, it's hint after hint. Who can handle it?",
     "ou inimigos*": "or enemies*",
     "não tenho inimigos XD": "I have no enemies XD",
     "quanto tirou??": "what did you get??",
     "de 100": "out of 100",
     "pelo amor de deus vai e traz as fofocas": "for God's sake, go and bring back the gossip",
    "estou bem. a luz do corredor acendeu. não é o sensor.": "I'm okay. The hallway light came on. It isn't the motion sensor.",
    "ninguém mais posta às 3:12. confere os horários antes de continuar.": "Nobody else posts at 3:12. Check the timestamps before you continue.",
    "obrigada por deixar a porta aberta.": "Thank you for leaving the door open.",
    "moth, responde. tem alguém no meu andar também.": "Moth, answer me. There's someone on my floor too.",
    "a luz do corredor apagou. ninguém aqui acredita que fui eu.": "The hallway light went out. Nobody here believes it was me.",
    "o horário do post mudou sozinho. agora marca 3:12.": "The post's timestamp changed on its own. It says 3:12 now.",
    "eu liguei para você. ouvi o toque vindo de dentro do meu armário.": "I called you. I heard the ringtone coming from inside my closet.",
    "não fui eu que escrevi isso. pelo menos, não lembro de ter escrito.": "I didn't write this. At least, I don't remember writing it.",
    "todos os relógios do prédio pararam às 3:12. o meu voltou a funcionar quando a luz apagou.": "Every clock in the building stopped at 3:12. Mine started again when the light went out.",
    "tem uma segunda sombra nas fotos. ela aparece mais perto a cada vez.": "There's a second shadow in the photos. It gets closer every time.",
    "você ainda está aqui.": "You're still here.",
    "moth, por favor, me responde. não quero ficar sozinha com isso.": "Moth, please answer me. I don't want to be alone with this.",
    "a porta do elevador abriu no meu andar. não tem elevador neste prédio.": "The elevator doors opened on my floor. There is no elevator in this building.",
    "a maçaneta está girando. estou vendo pelo reflexo da tela.": "The doorknob is turning. I can see it reflected in my screen.",
    "estou descendo as escadas. os andares não acabam. por que não acabam?": "I'm going down the stairs. The floors never end. Why don't they end?",
    "tem alguém do outro lado. não sei há quanto tempo.": "Someone is on the other side. I don't know how long they've been there.",
    "o prédio inteiro está sem energia, menos uma janela no terceiro andar.": "The whole building has lost power, except for one window on the third floor.",
    "não precisa abrir. eu já estou aqui.": "You don't have to open it. I'm already here.",
    "a sombra na foto está do lado de dentro agora.": "The shadow in the photo is on the inside now.",
    "achei a saída. a rua está vazia, mas consigo ouvir meu telefone tocando lá em cima.": "I found the exit. The street is empty, but I can hear my phone ringing upstairs.",
    "3:12 de novo. alguém ainda está lendo?": "3:12 again. Is anyone still reading?",
    "se você está lendo isso, fecha o laptop e olha para a porta. não para a tela.": "If you're reading this, close your laptop and look at the door. Not the screen.",
    "agora você pode me ver.": "Now you can see me.",
    "a porta está fechada. eu vi a maçaneta girar mesmo assim.": "The door is closed. I still saw the doorknob turn.",
    "o corredor está vazio. por que tem uma sombra na minha foto?": "The hallway is empty. Why is there a shadow in my photo?",
    "não olha para a tela. moth, por favor, sai daí.": "Don't look at the screen. Moth, please get out of there.",
    "a janela está aberta, mas ninguém lembra de ter aberto.": "The window is open, but nobody remembers opening it.",
    "todas as fotos mostram a mesma porta. até as antigas.": "Every photo shows the same door. Even the old ones.",
    "agora você sabe como é esperar do outro lado.": "Now you know what it's like to wait on the other side.",
    "Compartilhar post": "Share post",
    "Reblogar post": "Reblog post",
    "Curtir post": "Like post",
    "notas": "notes",
    "MENSAGENS · DIA": "MESSAGES · DAY",
    "RASCUNHOS · DIA": "DRAFTS · DAY",
    "BLOG · DIA": "BLOG · DAY",
    "ARQUIVO · DIA": "ARCHIVE · DAY",
    "PREFERÊNCIAS · DIA": "PREFERENCES · DAY",
    "Novo rascunho": "New draft",
    "Escreva uma ideia para guardar enquanto acompanha os próximos dias.": "Write down an idea to save while you follow the coming days.",
    "Texto do rascunho": "Draft text",
    "Comece a escrever...": "Start writing...",
    "Salvar rascunho": "Save draft",
    "Rascunho salvo": "Saved draft",
    "Nenhum rascunho salvo ainda.": "No draft saved yet.",
    "feed do dia ": "day ",
    " de ": " of ",
    "Sem posts por enquanto": "No posts yet",
    "As publicações deste blog podem aparecer nos próximos feeds.": "Posts from this blog may appear in upcoming feeds.",
    "Arquivo do blog": "Blog archive",
    "Preferências": "Preferences",
    "O feed avança automaticamente a cada 2 minutos e 30 segundos. Você também pode avançar manualmente pelo botão no cabeçalho.": "The feed advances automatically every 2 minutes and 30 seconds. You can also advance it manually using the button in the header.",
    "O progresso fica salvo neste navegador.": "Your progress is saved in this browser.",
    "Voltar à tela inicial": "Return to welcome screen",
    "Recomeçar os sete dias": "Restart the seven days",
    "O ciclo dos sete dias terminou.": "The seven-day cycle has ended.",
    "Ciclo concluído": "Cycle complete",
    "Publicar": "Post",
    "Escreva algo antes de publicar.": "Write something before posting.",
    "Post publicado no feed.": "Post published to the feed.",
    "Post curtido.": "Post liked.",
    "Curtida removida.": "Like removed.",
    "Escreva algo antes de salvar.": "Write something before saving.",
    "Rascunho salvo neste navegador.": "Draft saved in this browser.",
    "Compartilhamento de exemplo.": "Sample share action.",
    "Ver comentários": "View comments",
    "Escreva um comentário...": "Write a comment...",
    "Escreva um comentário": "Write a comment",
    "Comentar": "Comment",
    "Comentário publicado.": "Comment published.",
    "Escreva algo antes de comentar.": "Write something before commenting.",
    "Você já comentou neste post.": "You have already commented on this post.",
    "O comentário pode ter até 100 caracteres.": "Comments can have up to 100 characters.",
    "Reblog de exemplo.": "Sample reblog action.",
    "Novo feed": "New feed",
    "ciclo concluído": "cycle complete",
    "oi! passei para saber como você está. faz tempo que não conversamos.": "Hey! I wanted to see how you're doing. It's been a while since we talked.",
    "tem uma recomendação de música esperando por você.": "There's a music recommendation waiting for you.",
    "Dia ": "Day ",
    "segunda-feira": "Monday",
    "terça-feira": "Tuesday",
    "quarta-feira": "Wednesday",
    "quinta-feira": "Thursday",
    "sexta-feira": "Friday",
    "sábado": "Saturday",
    "domingo": "Sunday"
  };

  function localizeText(value) {
    const clean = value.trim();
    if (state.language === "en") {
      if (translations[clean]) return value.replace(clean, translations[clean]);
      let match = clean.match(/^DIA (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "DAY " + match[1] + " · " + (translations[match[2]] || match[2]));
      match = clean.match(/^Dia (\\d+) de 7$/);
      if (match) return value.replace(clean, "Day " + match[1] + " of 7");
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^Dia (\\d+) · (\\d{2}:\\d{2})$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^Dia (\\d+)$/);
      if (match) return value.replace(clean, "Day " + match[1]);
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^(\\d+) notas$/);
      if (match) return value.replace(clean, match[1] + " notes");
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
      match = clean.match(/^Dia (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Day " + match[1] + " · " + match[2]);
    } else {
      const englishToPortuguese = Object.keys(translations).reduce(function(result, portuguese) {
        result[translations[portuguese]] = portuguese;
        return result;
      }, {});
      if (englishToPortuguese[clean]) return value.replace(clean, englishToPortuguese[clean]);
      let match = clean.match(/^DAY (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "DIA " + match[1] + " · " + (englishToPortuguese[match[2]] || match[2]));
      match = clean.match(/^Day (\\d+) of 7$/);
      if (match) return value.replace(clean, "Dia " + match[1] + " de 7");
      match = clean.match(/^Day (\\d+)$/);
      if (match) return value.replace(clean, "Dia " + match[1]);
      match = clean.match(/^Day (\\d+) · (.+)$/);
      if (match) return value.replace(clean, "Dia " + match[1] + " · " + match[2]);
      match = clean.match(/^(\\d+) notes$/);
      if (match) return value.replace(clean, match[1] + " notas");
    }
    return value;
  }

  function translatePage() {
    const toEnglish = state.language === "en";
    const reverse = Object.keys(translations).reduce(function(result, portuguese) {
      result[translations[portuguese]] = portuguese;
      return result;
    }, {});
    const dictionary = toEnglish ? translations : reverse;

    function convert(value) {
      const trimmed = value.trim();
      let match;
      if (dictionary[trimmed]) return value.replace(trimmed, dictionary[trimmed]);
      if (toEnglish) {
        match = trimmed.match(/^(MENSAGENS|RASCUNHOS|BLOG|ARQUIVO|PREFERÊNCIAS|PERSONALIZAR) · DIA ([0-9]+)$/);
        if (match) return value.replace(trimmed, (translations[match[1] + " · DIA"] || match[1] + " · DAY") + " " + match[2]);
        match = trimmed.match(/^Ver mais ([0-9]+) comentári(?:o|os)$/);
        if (match) return value.replace(trimmed, "View " + match[1] + " more " + (match[1] === "1" ? "comment" : "comments"));
        match = trimmed.match(/^([0-9]+) posts · ([0-9]+) curtidas$/);
        if (match) return value.replace(trimmed, match[1] + " posts · " + match[2] + " likes");
        match = trimmed.match(/^(Curtidas|Mural) \(([0-9]+)\)$/);
        if (match) return value.replace(trimmed, (match[1] === "Curtidas" ? "Likes" : "Wall") + " (" + match[2] + ")");
        match = trimmed.match(/^As publicações de (.+) aparecerão aqui conforme o feed avança\.$/);
        if (match) return value.replace(trimmed, match[1] + "'s posts will appear here as the feed advances.");
        match = trimmed.match(/^Escreva um recado para (.+)\.\.\.$/);
        if (match) return value.replace(trimmed, "Write a message for " + match[1] + "...");
        match = trimmed.match(/^Cor ([0-9]+)$/);
        if (match) return value.replace(trimmed, "Color " + match[1]);
        match = trimmed.match(/^Capítulo ([0-9]+)$/);
        if (match) return value.replace(trimmed, "Chapter " + match[1]);
        match = trimmed.match(/^([0-9]+) de novembro$/);
        if (match) return value.replace(trimmed, "November " + match[1]);
        match = trimmed.match(/^Foto postada por (.+)$/);
        if (match) return value.replace(trimmed, "Photo posted by " + match[1]);
        match = trimmed.match(/^Foto ([0-9]+) de (.+)$/);
        if (match) return value.replace(trimmed, "Photo " + match[1] + " by " + match[2]);
        match = trimmed.match(/^O feed mudou\. Dia ([0-9]+) de 7\.$/);
        if (match) return value.replace(trimmed, "The feed has changed. Day " + match[1] + " of 7.");
        match = trimmed.match(/^DIA ([0-9]+) · (.+)$/);
        if (match) return value.replace(trimmed, "DAY " + match[1] + " · " + (translations[match[2]] || match[2]));
        match = trimmed.match(/^Dia ([0-9]+) de 7$/);
        if (match) return value.replace(trimmed, "Day " + match[1] + " of 7");
        match = trimmed.match(/^Dia ([0-9]+) · (.+)$/);
        if (match) return value.replace(trimmed, "Day " + match[1] + " · " + match[2]);
        match = trimmed.match(/^Dia ([0-9]+)$/);
        if (match) return value.replace(trimmed, "Day " + match[1]);
        match = trimmed.match(/^([0-9]+) notas$/);
        if (match) return value.replace(trimmed, match[1] + " notes");
      } else {
        match = trimmed.match(/^(MESSAGES|DRAFTS|BLOG|ARCHIVE|PREFERENCES|CUSTOMIZE) · DAY ([0-9]+)$/);
        if (match) return value.replace(trimmed, (reverse[match[1] + " · DAY"] || match[1] + " · DIA") + " " + match[2]);
        match = trimmed.match(/^View ([0-9]+) more comments?$/);
        if (match) return value.replace(trimmed, "Ver mais " + match[1] + (match[1] === "1" ? " comentário" : " comentários"));
        match = trimmed.match(/^([0-9]+) posts · ([0-9]+) likes$/);
        if (match) return value.replace(trimmed, match[1] + " posts · " + match[2] + " curtidas");
        match = trimmed.match(/^(Likes|Wall) \(([0-9]+)\)$/);
        if (match) return value.replace(trimmed, (match[1] === "Likes" ? "Curtidas" : "Mural") + " (" + match[2] + ")");
        match = trimmed.match(/^(.+)'s posts will appear here as the feed advances\.$/);
        if (match) return value.replace(trimmed, "As publicações de " + match[1] + " aparecerão aqui conforme o feed avança.");
        match = trimmed.match(/^Write a message for (.+)\.\.\.$/);
        if (match) return value.replace(trimmed, "Escreva um recado para " + match[1] + "...");
        match = trimmed.match(/^Color ([0-9]+)$/);
        if (match) return value.replace(trimmed, "Cor " + match[1]);
        match = trimmed.match(/^Chapter ([0-9]+)$/);
        if (match) return value.replace(trimmed, "Capítulo " + match[1]);
        match = trimmed.match(/^November ([0-9]+)$/);
        if (match) return value.replace(trimmed, match[1] + " de novembro");
        match = trimmed.match(/^Photo posted by (.+)$/);
        if (match) return value.replace(trimmed, "Foto postada por " + match[1]);
        match = trimmed.match(/^Photo ([0-9]+) by (.+)$/);
        if (match) return value.replace(trimmed, "Foto " + match[1] + " de " + match[2]);
        match = trimmed.match(/^The feed has changed\. Day ([0-9]+) of 7\.$/);
        if (match) return value.replace(trimmed, "O feed mudou. Dia " + match[1] + " de 7.");
        match = trimmed.match(/^DAY ([0-9]+) · (.+)$/);
        if (match) return value.replace(trimmed, "DIA " + match[1] + " · " + (reverse[match[2]] || match[2]));
        match = trimmed.match(/^Day ([0-9]+) of 7$/);
        if (match) return value.replace(trimmed, "Dia " + match[1] + " de 7");
        match = trimmed.match(/^Day ([0-9]+) · (.+)$/);
        if (match) return value.replace(trimmed, "Dia " + match[1] + " · " + match[2]);
        match = trimmed.match(/^Day ([0-9]+)$/);
        if (match) return value.replace(trimmed, "Dia " + match[1]);
        match = trimmed.match(/^([0-9]+) notes$/);
        if (match) return value.replace(trimmed, match[1] + " notas");
      }
      return value;
    }

    document.documentElement.lang = toEnglish ? "en" : "pt-BR";
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement && node.parentElement.closest("script, style, textarea")) continue;
      node.nodeValue = convert(node.nodeValue);
    }
    document.querySelectorAll("[placeholder]").forEach(function(element) {
      element.placeholder = convert(element.placeholder);
    });
    document.querySelectorAll("[aria-label]").forEach(function(element) {
      element.setAttribute("aria-label", convert(element.getAttribute("aria-label")));
    });
    document.querySelectorAll("[title]").forEach(function(element) {
      element.title = convert(element.title);
    });
    document.querySelectorAll("[alt]").forEach(function(element) {
      element.alt = convert(element.alt);
    });
    document.title = toEnglish ? "feed — Day " + state.day : "feed — Dia " + state.day;
  }

  
  const scriptedComments = {
    "day-5-post-4": [
      { author: "ceu.leste", text: "Nem me fala..." }
    ],
    "day-1-post-0": [
      { author: "eluana", text: "sabe que não gostei tanto da história? mas talvez o filme seja melhor" },
      { author: "verao_nika", text: "sérioo? pior que achei lentinho no começo, mas depois ele engatou muito bem" },
      { author: "cara.lina", text: "euuuu, também estou muito ansiosa pra ver o filme, o trailer tá muito bom." },
      { author: "verao_nika", text: "vamos!! não vi o trailer e acho que prefiro assim pra não criar muita expectativa, mas tá todo mundo falando bem. quando você volta de viagem?" },
      { author: "bear.nado", text: "às vezes um espelho é só um espelho -_-" },
      { author: "verao_nika", text: "às vezes é melhor saber do que tá falando xD" }
    ],
    "day-1-post-1": [
      { author: "cara.lina", text: "carpe diem, minha amiga. mas se for importante mesmo, melhor começar logo 0_0" },
      { author: "ceu.leste", text: "mas eu não queroooo" },
      { author: "marilha", text: "eu tenho uma ideia mas você tem que ser mente aberta :]" },
      { author: "ceu.leste", text: "diga diga" }
    ],
    "day-1-post-3": [
       { author: "marcos_sem_polos", text: "acho que você só é azarada mesmo" },
      { author: "sou.phia", text: "não aguento mais ;_; " },
      { author: "cara.lina", text: "ahh acho que o tema do grupo B foi pior, amiga. pensa nisso." },
      { author: "sou.phia", text: "mas pelo menos eles apresentam por último" }
    ],
    "day-1-post-2": [
       { author: "verao_nika", text: "credo carol!! a ideia de alguém estar nos observando parece mais de filme de terror hahaha, mas é, também tenho visto mais aviões ultimamente! pena que morro de medo de altura, parece bem legal." },
      { author: "cara.lina", text: "haha, eu disse no bom sentido!! mas cuidado, pode ter alguém na sua porta agora… a altura pode ser o menor dos seus problemas." },
      { author: "verao_nika", text: "para com isso!" },
      { author: "ceu.leste", text: "sempre que eu olho pela janela fico pensando nas pessoas que estão lá embaixo, esquisito demais!!! você ainda vai fazer aquela viagem?" },
      { author: "cara.lina", text: "siiim, amanhã mesmo. estou animada!!" },
      { author: "bear.nado", text: "será que realmente tem alguém quando olhamos para cima? ou melhor, que tem alguém quando olhamos para baixo? talvez ninguém mais exista, afinal." },
      { author: "cara.lina", text: "não sei se entendi bem…" }
    ],
    "day-1-post-4": [
      { author: "sou.phia", text: "talvez ela esteja tentando te avisar de algo. cuidado, ca!! kkkk" },
      { author: "cara.lina", text: "se algo acontecer, esconde meus livros!! não deixa o bernardo levar tudo pra ele." },
      { author: "bear.nado", text: "que maldade, carol… sabe que eu nunca faria isso :))" }
    ],
               "day-3-post-0": [
        { author: "marcos_sem_polos", text: "devia tentar o da rua 12, me contou muitas piadas, 10/10" },
        { author: "sou.phia", text: "ha ha ha...." }
      ],
      "day-3-post-2": [
         { author: "sou.phia", text: "ou inimigos*" },
         { author: "verao_nika", text: "não tenho inimigos XD" }
       ],
       "day-3-post-3": [
         { author: "cara.lina", text: "quanto tirou??" },
         { author: "ceu.leste", text: "9 TT_TT" },
         { author: "cara.lina", text: "…" },
         { author: "ceu.leste", text: "de 100" },
         { author: "cara.lina", text: ":o" }
       ],
       "day-3-post-4": [
         { author: "marcos_sem_polos", text: "pelo amor de deus vai e traz as fofocas" }
       ],
       "day-3-post-1": [
        { author: "cara.lina", text: "que pessimismo" }
      ],
     "day-3-post-5": [
       { author: "ceu.leste", text: "a memória de peixinho dourado" },
      { author: "cara.lina", text: "pra que confiar na minha memória se posso confiar na minha câmera kkkk" },
      { author: "bear.nado", text: "tive que pesquisar o que é uma charrete" },
      { author: "cara.lina", text: "((:" },
      { author: "verao_nika", text: "provou o café com manteiga?" },
      { author: "cara.lina", text: "ainda não, estou aos poucos me convencendo da ideia :))" }
    ],
    "day-3-post-6": [
          { author: "cara.lina", text: "dando uma pausa nas conspirações?" },
          { author: "bear.nado", text: "nunca!!!" }
        ],
     "day-4-post-0": [
      { author: "sou.phia", text: "pensando em ir pra onde??" },
      { author: "ceu.leste", text: "sabe que to querendo ir pra Madrid? nunca tive muito interesse, mas só to vendo gente indo lá" },
      { author: "aero_viagens", text: "Que tal dar uma olhadinha no nosso site? Temos as melhores promoções e pacotes, preço melhor não há ;)" }
    ],
    "day-4-post-2": [
      { author: "ceu.leste", text: "meu deus que perigo" }
    ],
    "day-4-post-5": [
      { author: "verao_nika", text: "que sombrio, tá tudo bem ai?" },
      { author: "cara.lina", text: "tá sim, ve. só algo que fiquei pensando." },
      { author: "bear.nado", text: "falei que esse lugar ia mexer com a sua cabeça, só tem gente estranha" },
      { author: "cara.lina", text: "sai dos fóruns criminais pfvr" },
      { author: "ceu.leste", text: "pelo menos as flores são bonitas, traz uma mudinha pra mim :3" }
    ],
                    "day-2-post-0": [
         { author: "bear.nado", text: "fica tranquila, é chata igual" },
         { author: "cara.lina", text: "@bear.nado para de encher o saco das minhas amigas, zé" }
       ],
       "day-2-post-1": [
         { author: "sou.phia", text: "se você tá ruim imagina eu" },
         { author: "eluana", text: "c'est la vie" }
       ],
       "day-2-post-2": [
        { author: "cara.lina", text: "não acho que foi ele que disse isso não" },
        { author: "bear.nado", text: "prova" }
      ],
     "day-2-post-3": [
       { author: "marcos_sem_polo", text: "@ceu.leste pq você tá marcada nessa foto? não ia estudar?" },
       { author: "ceu.leste", text: "¯\\_(ツ)_/¯" }
     ],
         "day-2-post-4": [
       { author: "marcos_sem_polos", text: "eu não tava junto (._. )" },
       { author: "verao_nika", text: "espero que não, é o banheiro feminino" },
       { author: "ceu.leste", text: ":((((( minha vida era melhor nessa época" },
       { author: "verao_nika", text: "foi algumas semanas atrás" },
       { author: "ceu.leste", text: "parecem anos" },
       { author: "sou.phia", text: "não foi nesse dia que todo mundo reprovou?" },
       { author: "cara.lina", text: "pra que lembrar disso, sophia..." }
     ],
     "day-2-post-5": [
       { author: "ceu.leste", text: "eu peguei a referência" },
      { author: "verao_nika", text: "aproveita bastante!! nunca tinha ouvido falar dessa cidade, espero que não seja um tédio." },
      { author: "cara.lina", text: "acho que não tem muita gente por aqui!! mas vou descobrir tudo que posso." },
      { author: "bear.nado", text: "odeio comida de aeroporto, mas odeio mais a sua" },
      { author: "cara.lina", text: "sai daqui" },
      { author: "sou.phia", text: "cuidado pra não se perder! sabe ler mapa?" },
      { author: "cara.lina", text: "eu sei usar o gps… isso conta?" },
      { author: "sou.phia", text: "haha, provavelmente não. olha por onde anda." }
    ],
    "day-2-post-6": [
      { author: "bear.nado", text: "eu entendo as crianças, também tenho medo quando te vejo" },
      { author: "cara.lina", text: "não entrosa não" },
      { author: "verao_nika", text: "café com manteiga? :o que pavor" },
      { author: "cara.lina", text: "não vou mentir que fiquei curiosa" },
      { author: "sou.phia", text: "cuidado com as informações que você passa, amiga" },
      { author: "cara.lina", text: "você acabou de postar sua localização, clara. vou aí te assombrar." },
      { author: "sou.phia", text: "stalker!!!" },
      { author: "ceu.leste", text: "cidade pequena tem dessas mesmo, mas achei a livraria muito fofa!! tem o link dela??" },
      { author: "cara.lina", text: "eles não tem redes sociais!!" },
      { author: "ceu.leste", text: "sério? que estranho" },
      { author: "lilacsky", text: "se um estranho bater na sua porta a noite pedindo pra entrar NÃO ABRE. ele não é o edward!!!" },
      { author: "cara.lina", text: "mas e se for o jacob?" }
    ]
  };

  
  const commentHints = {
    "day-1-post-0": 4,
    "day-1-post-1": 7,
         "day-1-post-2": 8,
     "day-1-post-3": 5,
           "day-1-post-4": 12,
                                                       "day-2-post-0": 3,
         "day-2-post-1": 2,
               "day-2-post-2": 3,
        "day-2-post-3": 8,
            "day-2-post-4": 6,
     "day-3-post-0": 8,
      "day-3-post-2": 2,
      "day-3-post-3": 4,
      "day-3-post-4": 2,
        "day-3-post-5": 4,
             "day-4-post-0": 3,
       "day-4-post-2": 1,
       "day-4-post-5": 3,
    "day-5-post-4": 10

  };

  
  
  function offlineAccountsFor(day) {
    if (day === 5) return ["verao_nika", "ceu.leste"];
    if (day === 6) return ["verao_nika", "ceu.leste", "sou.phia", "cara.lina", "sinal_falho"];
    return ["verao_nika", "ceu.leste", "sou.phia", "bear.nado"];
  }

  
  const days = [{
      mood: "VOCÊ SABIA?",
      headline: "A internet é um lugar enorme, mas o seu cantinho não precisa ser! Mantenha seu círculo fechado, não aceite solicitações de estranhos e compartilhe seus momentos apenas com quem você realmente conhece. Boas conexões começam com segurança! :)",
      posts: [
        ["verao_nika", "há 2h", "Finalmente consegui um tempinho pra ler durante a semana e aos poucos está indo, mas já vou adiantar: que livro incrível! Amo a forma como construíram a personalidade da protagonista, e como dá pra perceber ela mudando aos poucos. Mas ainda estou confusa sobre a função do espelho, ele mostra o futuro? Ou apenas projeta o que já tá acontecendo? Tenho minhas teorias… mas acho que preciso continuar lendo pra descobrir.\n\nAnsiosa pra terminar antes de sair a adaptação no cinema. Alguém topa esse rolê?", ["#3am", "#mercado"], 14, "./assets/img/foto_livro_marca_pagina.jpg"],
        ["ceu.leste", "há 40min", "Tentando não surtar com as notas da faculdade e me lembrar que um número não te define. AAh. Por que escolhi esse curso? Devo deixar as vozes da minha cabeça ganharem e ignorar minhas responsabilidades? Extremamente tentador…", ["#chuva", "#cidade"], 6],
                 
         ["cara.lina", "há 5min", "Olhei pro céu hoje e vi mais um avião, estranho, quando era pequena quase não via nenhum, agora eles aparecem mais do que os passarinhos no jardim! Dessa vez, enquanto ele passava, me imaginei lá dentro, olhando pra baixo e sem pensar que um ser de tão longe olhava de volta. Esquisito né? Mas é um sentimento bom também, saber que mesmo quando a gente pensa que passa despercebido, talvez tenha alguém nos observando. Apenas uma reflexão.", ["#céu", "#avião"], 9, "./assets/img/foto_aviao.jpg"],
         ["sou.phia", "há 1min", "Ando tendo apenas dias difíceis, quando vem os dias de glória? (T_T) Alguém sabe? Hoje fui no banco e o sistema caiu bem na minha vez, na aula o professor sorteou os temas e fiquei com o pior, quando fui voltar pra casa começou a chover justamente quando troquei de bolsa e esqueci de colocar meu guarda chuva nela… Sério… tem alguma conspiração acontecendo aqui.", ["#azar", "#chuva"], 2],
                   ["cara.lina", "há 3min", "Fui dar uma ajeitadinha na mala e olha só quem resolveu entrar… A Bel tá a semana toda de birra, parece até que sabe que a gente vai sair, talvez ela entenda mais coisas do que eu imagino. Mas ela tava tão fofinha que nem tive coragem de tirar, até lembrar dos pelos na roupa, haha. Fica tranquila, Belzinha. A vó vai cuidar bem de você <3", ["#gato", "#viagem"], 11, "./assets/img/foto_gata_na_mala.jpg"],
         ["sinal_falho", "agora", "Mal posso esperar para finalmente te encontrar.", [], 0]

      ]
    },
    {
      mood: "DICA DO DIA!",
      headline: "Sabia que você pode deixar o seu perfil com a sua cara? Escolha uma música favorita, escreva algo sincero na sua bio e conte sobre o seu dia sem pressa. Aqui, cada detalhe importa — até as fotos tremidas!",
      posts: [
                 ["verao_nika", "agora", "Tenho entrado em alguns chatrooms, e meu deus... Assim, tem muita gente legal, mas muita muita gente esquisita. É engraçado pensar que a gente pode conhecer alguém na vida real e não fazer ideia de como elas são nas redes sociais, e também podemos conhecer alguém online e não fazer ideia de como a pessoa é na vida real. Me pergunto se sou muito diferente aqui.", ["#noite", "#pergunta"], 3],
        ["ceu.leste", "há 8min", "decisões foram tomadas... não me arrependo de nada", ["#arquivo"], 8],
        ["bear.nado", "agora", "tem muita gente que acha que sabe tudo", ["#sem título"], 5, "./assets/img/foto_einstein_gandalf.jpg"],
        ["eluana", "há 1h", "a festa acabou tarde demais e ainda tem confete até no sofá. quem levou a caixa de som, por favor, me devolve o sono.", ["#festa", "#madrugada"], 7, "./assets/img/foto_festa.jpg"],
        ["verao_nika", "há 2min", "Estava olhando minha galeria e achei essa foto, que saudade de ter todo mundo junto! Agora ou estamos nos afundando em trabalhos ou fugindo para uma cidade qualquer pra passear e tomar café (estou falando com você @cara.lina 0.0). As férias não chegam nunca.", ["#sinal fraco"], 5, "./assets/img/foto_banheiro_festa.jpg"],
        ["cara.lina", "há 4min", "O aeroporto estava cheio e a comida cara. Fiquei pensando em quem viaja em plena terça-feira, mas lá estava eu. Pensei de novo em quem pagava tão caro em comida tão ruim, e de novo, lá estava eu. Acho que sigo condenada a ser uma contradição ambulante! A viagem foi boa, sem acidentes (ufa! não queria dar essa satisfação pra belinha) e depois de trocar de avião para ônibus, finalmente chegamos aqui. Não tive muito tempo ainda, mas logo quero conhecer a cidade!! Ela parece tão pequena e simples, mas sinto que deve ter mais por trás das árvores e das casinhas de concreto, o tempo parece diferente aqui… mais estático. E também mais úmido! Muita chuva, tipo muito… Olá Forks.", ["#forks", "#viagem"], 7, "./assets/img/foto_aeroporto2.png"],
                   ["cara.lina", "há 1min", "Depois de descansar um pouquinho resolvi dar uma volta na cidade antes de escurecer, as pessoas aqui são curiosas, mas convidativas! Fizeram muitas perguntas, aparentemente não é muita gente que vem pra cá, mas também me contaram muito sobre a cidade. É tão legal ouvir as histórias de quem vive aqui, até de lobisomem falaram :o (acho que realmente estou em Forks…), se eu não voltar deve ser porque um vampiro misterioso se apaixonou por mim… Mas encontrei essa livraria bem escondida, achei tão bonitinha! Aqui as pessoas realmente leem, não vi ninguém usando o celular, eles até me olharam estranho quando eu usei o meu, ficaram me perguntando se eu realmente precisava disso, o que me fez pensar, será que a gente realmente precisa disso? Mas também, de que outra forma eu iria poder falar bobagem por aí não é mesmo? Achei que veria mais crianças nessa cidade, mas as que eu vi eram tudo esquisitinhas (sem ofensas), pareciam até ter medo de mim. Estranho, estranho. Mas nada mais estranho do que o café com manteiga que vi no cardápio.. Acho que tem gosto pra tudo mesmo.", ["#livraria", "#forks"], 9, "./assets/img/foto_cafeteria1.png", ["./assets/img/foto_cafeteria2.png"]],
         ["sinal_falho", "agora", "No momento em que pisei nesta cidade, senti que finalmente comecei a te conhecer. O chão molhado pela chuva em que quase escorreguei serviu muito bem pra representar esse sentimento. O susto seguido pelo alívio em me segurar antes da queda, a adrenalina pulsando em minhas veias, indicando que aquele terreno não me era familiar. Ou talvez fosse familiar demais. Afinal ainda podemos escorregar naquilo que conhecemos.", [], 0]
      ]
    },
    {
      mood: "FIQUE LIGADO!",
      headline: "Notou algum perfil estranho rondando suas publicações ou enviando mensagens sem foto? Você pode bloquear ou denunciar contas suspeitas a qualquer momento.",
      posts: [
                 ["sou.phia", "há 3min", "Provando essa nova marca que tá todo mundo falando sobre. Sinceramente, achei sem graça.", ["#não gostei"], 11, "./assets/img/foto_copo_meowbucks.jpg"],
                          ["bear.nado", "agora", "É isso, tão querendo mesmo censurar as pessoas em todo lugar. Não fiquem surpresos quando isso aqui encher de robôs e frases prontas.", ["#rascunho"], 1],
        ["verao_nika", "há 1min", "Quão maluco seria encontrar gente que conheci na internet na vida real? Sei que existe o perigo por serem desconhecidos, mas não tem aquela frase sobre desconhecidos serem amigos que não conhecemos ainda?", ["#moth"], 4],
        ["ceu.leste", "há 1min", "To tão triste pela nota que tirei nessa prova, ai se eu tivesse estudado mais acho que teria sido bem melhor…", ["#rascunho"], 6],
                 ["sou.phia", "agora", "Tenho que ir visitar meus avós no final de semana, mas realmente não queria ir. Desde que minha avó traiu meu avô com o irmão dele o clima lá tá terrível, é indireta atrás de indireta. Quem aguenta?", ["#madrugada"], 3],
        ["cara.lina", "há 2min", "Segundo dia aqui. A internet não parece pegar muito bem, então estou tentando preservar meu 4g. É engraçado, quanto mais ando pela cidade, mais ela parece encolher e ainda assim, quase não vejo as mesmas pessoas. Fui na livraria hoje de novo, e a atendente era outra, tive que me apresentar tuuudo de novo, e ela não parecia saber bem sobre o atendente de ontem. Não sei porque, mas achei que aqui todo mundo conhecia todo mundo. Mas a nova atendente era um doce, não me lembro muito do rosto dela, mas sei que ela tinha um belo sorriso, e ela decorou o meu pedido todo, não anotou nem nada, uma verdadeira relíquia! Falando em decorar, esqueci qual era o número da recepção da pousada, ia mandar mensagem pelo celular, mas eles só usam SMS e eu nem pacote pra isso tenho… realmente essa cidade parece perdida no tempo, até jornal eu li por aqui, quem sabe amanhã estarei andando de charrete, muito a se pensar!!", ["#viagem", "#diário"], 6],
         ["bear.nado", "agora", "( ꩜ ᯅ ꩜;)⁭ ⁭", [], 3, "./assets/img/foto_cidade.png"],
      ]
    },
    {
      mood: "NOVIDADE NO SEU FEED!",
      headline: "Sabia que agora você não precisa esperar seus amigos postarem para descobrir coisas incríveis? A partir de hoje, o seu feed vai sugerir publicações relevantes, tendências e inspirações selecionadas especialmente para você! Aproveite a nova experiência.",
      posts: [
        ["ceu.leste", "há 2min", "To ficando mal de tanto ver gente viajando no meu feed, vou ter que comprar uma passagem urgente.", [], 7],
        ["bear.nado", "agora", "Alguém mais acha estranho que se você falar as coisas perto do celular você começa a receber anuncio disso? Li em um blog que o governo está usando isso pra testar como controlar a mente das pessoas sem elas perceberem O.O", [], 0],
        ["verao_nika", "há 1min", "chega de internet por hoje, descobri que estava conversando com um golpista e quase que perco minhas contas kkkkcrying", [], 9],
        ["sou.phia", "agora", "Amando conhecer o parque das águas, daqui a pouco vou ir no restaurante ali do lado porque quando passei só vi coisa boa e me deixou com vontade. Pena que tive que vir sozinha já que o @marcos_sem_polos tá bravo comigo ainda '-'", [], 2, "./assets/img/foto_rio.png"],
                 ["ceu.leste", "há 30s", "O bom dia de hoje é só pra quem quase foi acusada de plágio do próprio trabalho, nem sabia que isso era possível.", [], 12],
                 ["cara.lina", "agora", "Hoje foi dia de me conectar com a natureza, a trilha por aqui é tão linda, definitivamente é um lugar mágico… É… Apesar da minha falta de habilidades, a caminhada não foi muito difícil, mas todo o resto me deixou reflexiva. Vão ter que me perdoar pela minha comparação, mas me senti igual um pirata em um navio vendo sereias ao longe. Vendo algo tão lindo e tentador, mas com a certeza de que aquilo me puxaria para o fundo se eu deixasse.", [], 4, "./assets/img/foto_floresta.png"],
                   
         ["sinal_falho", "agora", "Tento não deixar a paranoia me atrapalhar, mas tenho sentido algo diferente. Os rastros não levaram a nenhum lugar. Pensei ter te visto, fiquei olhando em volta como se a qualquer momento fosse dar de cara com você, senti seus olhos em mim, mas você não estava lá. Isso não faz sentido, lá é onde deveria te encontrar, será que estou andando em círculos? Será que minha mente está pregando peças em mim?", [], 0]

      ]
    },
    {
      mood: "MENOS RUÍDO, MAIS ESTÉTICA!",
      headline: "Você sabia que perfis sem atividade recente são movidos automaticamente para o final da sua lista? Assim, sua tela fica sempre limpa, atualizada e cheia de novidades fresquinhas para você explorar!",
      posts: [
                        ["sou.phia", "agora", "Nunca vou superar o fato da minha habilidade social cair 101% nas redes sociais comparado com a vida real. NÃO ERA PRA SER O CONTRÁRIO??", ["#foto"], 8],
                 ["bear.nado", "agora", "você ainda está aqui.", ["#sem título"], 0],
                               ["cara.lina", "agora", "Acho que tem algum bug na plataforma, ninguém tá postando mais nada? Ou só não tão aparecendo pra mim?", [], 0],
          ["sinal_falho", "agora", "Comecei essa jornada com o objetivo de encontrar você, mas talvez esteja começando a entender o motivo de você se esconder.\nAinda assim, espero te encontrar. Se não aqui, em outro lugar.", [], 0],
          ["prince.lia", "agora", "Achei que tinha gostado dessa atualização, mas não sei, to um pouco perdida com esse tanto de informação.", ["#atualização"], 6]
       ],
       
       profileOnly: [
         ["cara.lina", "há 1min", "Pensei ter visto a garota da livraria hoje na rua, mas não era ela, pelo menos não acho que seja. Quando voltei lá hoje, tudo estava diferente e ela não estava mais lá. Sei que os funcionários normalmente não dão informações sobre outros por questões de segurança, mas o jeito que o novo atendente me olhou… como se eu fosse uma maluca. O lugar tá diferente também, parece ter menos livros, acho que está virando mais uma cafeteria do que uma livraria. Achei que fosse uma cidade parada, mas estou começando a notar que as coisas aqui mudam muito rápido.", [], 0]
       ]
    },
    {
      mood: "VOCÊ SABIA?",
      headline: "Para manter o ambiente sempre saudável, nosso sistema revisa automaticamente publicações fora do padrão e contas sem vínculo ativo. Se algo parecer estranho ou fora de lugar, não se preocupe: a gente cuida disso para você! :)",
      posts: [
        ["bear.nado", "agora", "fatos...", ["#mothlamp"], 0, "./assets/img/foto_coringa_frase.jpg"],
        ["cara.lina", "agora", "É estranho, eu fiz vários posts, mas a maioria parece não chegar aqui. Não sei se é minha internet ou se tem algo mais esquisito por trás, mas não consigo me comunicar com ninguém. Se você vir esse post, por favor, comenta aqui. Preciso saber se alguém está lendo isso.", ["#ninguém"], 0]
      ]
    },
    {
      mood: "SABIA QUE...",
      headline: "A maioria das pessoas leva menos de dois segundos para decidir o que vale a pena ler? Não se prenda a textos longos! Role para acompanhar o que está acontecendo agora antes que a página atualize.",
      posts: [
        
        
        
        
        
        
        
                 
          ["juliana.almeida", "há 1h", "o momento mais esperado do mês: abrir os recebidos com vocês 📦✨ juro que eu ia gravar só um vídeo rapidinho, mas fiquei uma hora olhando cada detalhe kkk. já separei os meus favoritos da @aura.beauty para testar na rotina e contar tudo nos stories, sem filtro mesmo. é muito especial ver marcas que eu já acompanhava chegando aqui em casa. obrigada por fazerem parte disso comigo! qual vocês querem ver primeiro?", ["#recebidos", "#gratidão"], 1243, "./assets/img/post_1.jpg"],
          ["helena.menezes", "há 2h", "pausa rápida entre uma reunião e outra ⚡🥤 hoje o combo foi energético geladinho e um pouco de foco para terminar o que faltava. tenho tentado escolher algo que me ajude sem me deixar agitado demais, e isso tem feito diferença na correria. a @pulso.energia me mandou para testar e deixei minhas impressões nos stories. qual é o seu jeito de dar aquela energia extra no meio da semana?", ["#lifestyle", "#dia a dia"], 874, "./assets/img/post_2.jpg"],
          ["andre.lima", "há 3h", "tem coisa que a gente só percebe quando para e olha com calma 🕰️ hoje separei um tempo para escolher o relógio do dia. um modelo masculino com pulseira de couro e mostrador discreto mudou a forma como eu encaro um look simples. a @norte.studio tem uma linha que combina com o dia a dia e com ocasiões especiais. quem mais dá valor a um detalhe que fala por você? me conta qual é o seu modelo favorito nos comentários!", ["#conquistas", "#estilo"], 1567, "./assets/img/post_3.jpg"],
          ["bianca.reis", "há 4h", "vim sem muita vontade e saí feliz por ter vindo 🏋️‍♀️💜 tem dia que a motivação não aparece, então eu só coloco uma roupa confortável, pego minha água e faço o que dá. sem transformar todo treino em competição, sabe? cuidar de mim também é respeitar o descanso. esse conjunto da @mov.fit não sai mais da minha mochila, principalmente nos dias de treino de pernas kkk. vocês preferem treinar cedinho ou no fim do dia? vou deixar os detalhes do look nos stories!", ["#academia", "#saúde"], 652, "./assets/img/post_4.jpg"],
          ["daniel.costa", "há 5h", "era só um jantar com os amigos, mas vocês sabem que eu não perco a chance de fazer um fitcheck antes de sair 😂🍷 conversa boa, celular um pouco de lado e aquela noite que acaba muito depois do combinado. fui no básico que funciona: peças da @norte.studio, um caimento mais solto e os detalhes fazendo o resto. já respondo antes de lotarem a dm: deixei as referências do look nos stories. aprovado ou vocês mudariam alguma coisa?", ["#fitcheck", "#ootd"], 2011, "./assets/img/post_5.jpg"],
          ["fernanda.lima", "há 6h", "hora do lanche rápido e sem frescura 🍔😂 hambúrguer quentinho, batata crocante e aquela pausa perfeita no meio do dia. quem aí também não resiste a um fast food? salva a ideia para o próximo rolê e me conta seu combo favorito!", ["#comida", "#sabores"], 498, "./assets/img/post_6.jpg"],
          ["rafael.souza", "há 7h", "04:00. a cidade ainda dormindo e eu separando um tempo para os meus próprios planos 🌅 café, celular no silencioso e as prioridades no papel antes de abrir qualquer mensagem. não comecei assim de um dia para o outro: fui ajustando o horário de dormir e entendendo o que funciona para mim. meu planner da @foco.lab virou companhia fixa nesse ritual. para mim, mindset é menos frase bonita e mais repetir pequenas escolhas. você funciona melhor cedo ou rende quando todo mundo já foi dormir?", ["#mindset", "#4amclub"], 1120, "./assets/img/post_7.jpg"],
          ["leonardo.ferreira", "há 8h", "o escritório de hoje veio com uma vista diferente 🌊💻 entre uma reunião e outra, um mergulho e um café sem olhar o relógio. a foto mostra a parte bonita, mas também tem prazo, wi-fi que falha e planejamento para essa rotina acontecer. muita gente pergunta como comecei a trabalhar de qualquer lugar, então reuni no meu curso o que aprendi sobre serviços digitais, primeiros clientes e organização. não é fórmula mágica, é um caminho possível. os detalhes estão na bio; me conta de onde você gostaria de trabalhar!", ["#home office", "#viagem"], 934, "./assets/img/post_8.jpg"],
          ["carolina.dias", "há 9h", "café da tarde com a mão cheia de pequenos itens que me acompanham no dia ☕🤍 caderninho, chaveiro, batom e aquele café que salva qualquer segunda. juntei tudo numa foto porque sempre esqueço alguma coisa dentro da bolsa kkk. a @casa.serena tem me ajudado a deixar esses momentos mais bonitos. e vocês, o que nunca pode faltar na bolsa? me contem nos comentários!", ["#girldinner", "#comfort"], 743, "./assets/img/post_10.jpg"],
           ["vitor.campos", "há 2h", "A senha do Wi-Fi da casa de um amigo é (875106886104). Perguntei a ele: é tão longa assim, você não vai esquecer? Ele: “Você sabe a tabuada de cor?” Eu: Sei, sim! Ele: Então você já decorou. Eu: Hã... porra... caralho!! Que loucura!!", ["#humor", "#wifi"], 1034, "", []],
          ["gabriela.nunes", "há 10h", "daqueles lugares que a gente chega para jantar e já sai pensando em quando vai voltar 🍷✨ fui conhecer o @quintal.mesa e fiquei com vontade de pedir metade do cardápio. o clima é uma delícia, o atendimento foi superatencioso e a conversa rendeu tanto que quase esqueci de fotografar. quase, né? vocês me conhecem kkk. obrigada à equipe pelo carinho nessa noite! deixei minhas escolhas nos stories para quem também ama descobrir um lugar novo. manda esse post para a pessoa que vai com você.", ["#restaurante", "#jantar"], 1456, "./assets/img/post_11.jpg"],
          ["thiago.martins", "há 11h", "dia de estádio com a turma 🏟️⚽ arquibancada cheia, grito de gol e aquela torcida que não cansa. foi um convite especial da @studio.elo e vim com a camisa do coração. é muito bom encontrar uma marca que entende a paixão pelo esporte. vou contar mais detalhes nos stories. qual foi o último jogo que vocês viram ao vivo? me conta aí!", ["#gratidão", "#parceiros"], 689, "./assets/img/post_12.jpg"],
           ["bruna.oliveira", "há 5h", "que bom que a palavra acho existe porque eu nunca tenho certeza de nada. passei o dia inteiro na dúvida se levava o guarda-chuva, se respondia a mensagem agora ou depois, e se o pão da padaria ainda estava quentinho. no fim, acho que a vida é isso mesmo: decidir com o que tem na mão e seguir. quem mais vive no talvez?", ["#dúvida", "#humor"], 812, "", []],
          ["mariana.costa", "há 12h", "se tiver rosa, brilho e uma desculpa para me arrumar, vocês já sabem que eu vou 🎀✨ hoje fui de make leve, detalhes fofos e aquele tempinho só meu antes de sair. estou usando os queridinhos da @aura.beauty e esse acabamento virou meu favorito para uma produção bem girly sem complicar a rotina. gravei o passo a passo porque sei que vocês vão perguntar kkk. os produtos e meu cupom estão nos stories, junto com os detalhes do look. vocês são time rosinha ou preferem tons neutros?", ["#girly", "#ootd"], 1832, "./assets/img/post_13.jpg"],
          ["lucas.ribeiro", "há 13h", "chegou aquele pacote que eu estava esperando há semanas 📦✨ abri tudo com calma e separei primeiro o celular, o tablet e uns acessórios que facilitam a rotina de estudos e trabalho. depois de testar tudo por alguns dias, percebi que organizar os aparelhos num lugar só mudou meu jeito de usar o tempo livre. quem me acompanha sabe que eu sou chato com configuração, então montei a rotina com calma. e uma novidade: vou sortear um kit parecido entre quem comentar a palavra ROTINA aqui embaixo até sexta. boa sorte!", ["#domingo", "#dia a dia", "#sorteio"], 412, "./assets/img/post_14.jpg"],
          ["camila.torres", "há 14h", "sábado à noite com a turma e a única regra era voltar cedo... que nada 🌙💃 começamos num jantar leve, passamos num bar com música boa e terminamos caminhando pela cidade até o amanhecer quase chegar. o que mais marcou foi a conversa, os planos que surgiram do nada e aquela sensação de que a semana inteira valeu a pena. estava com um look simples de jeans e uma jaqueta leve, e a maquiagem que usei é da minha parceria com a @luzeclat, que segurou a noite inteira sem pesar. meu cupom de 15% está no perfil para quem quiser testar. e vocês, qual foi a última noite que fugiu totalmente do combinado?", ["#rotina", "#casa", "#parceria"], 538, "./assets/img/post_15.jpg"],
          ["pedro.nascimento", "há 15h", "caixa nova, tecnologia nova 📦⚡ separei tudo que chegou (celular, tablet e mais uns gadgets) e passei a noite testando cada um. nem sempre a primeira configuração sai perfeita, e confesso que perdi um tempo com atualização travada. mesmo assim, o resultado final compensou. estou montando um passo a passo de como eu organizo meus aparelhos para quem trabalha com celular o dia inteiro. quem quiser receber o material completo, é só entrar no meu curso gratuito de produtividade digital, o link está na bio. vale a pena dar uma olhada!", ["#aprendizado", "#jornada", "#curso"], 296, "./assets/img/post_16.jpg"],
          ["isabela.moraes", "há 16h", "garagem com cara de sonho 🚗✨ cada carro tem uma história, uma viagem ou uma escolha que fiz com calma. hoje fui revisar tudo com meu mecânico de confiança e aproveitei para organizar a parte de manutenção, que estava uma bagunça. a dica que mais me ajudou foi anotar cada troca de óleo e pneu num app simples, que a @oficinafacil também indicou para quem tem mais de um carro em casa. no fim de semana eu conto como ficou a revisão completa nos stories. qual foi o último cuidado que vocês tiveram com o carro?", ["#fimdetarde", "#calma", "#publi"], 764, "./assets/img/post_17.jpg"],
           ["caio.prado", "há 6h", "3 anos em faculdade e ouvi pela primeira vez a história do “não posso abonar falta pq conheço um prof q deu presença pra um aluno q cometeu um crime e usou a lista como álibi”. porra, fodam esses estudos, vou comprar um CAVALO e virar caubói. pelo menos o cavalo não cobra semestre. Se alguém souber onde se compra cavalo barato em bairro urbano, me chama no privado, que o plano é sério.", ["#faculdade", "#humor"], 1275, "", []],
          ["bruno.teixeira", "há 17h", "olha o que chegou pra mim! 🛍️🖤 sacolas de marcas que eu namorava há um tempo e finalmente saíram do papel. escolhi cada peça com calma, pensando em combinações que funcionam tanto no trabalho quanto num jantar. a sacola da esquerda veio da minha parceria com a @maisonvera, que me convidou para conhecer a coleção de outono antes do lançamento. dá para sentir o cuidado no acabamento e na embalagem. ainda estou decidindo qual look abre a temporada aqui em casa. tenho um sorteio de vale-compra rolando no perfil para quem seguir as regras. boa sorte!", ["#produtividade", "#semana", "#parceria"], 355, "./assets/img/post_18.jpg"],
          ["larissa.prado", "há 18h", "de olho no meu investimento hoje 📱💰 abri o app do banco, conferi os rendimentos e fiquei feliz de ver a rotina de guardar um pouquinho dando resultado. no começo eu achava que precisava de muito dinheiro para começar, mas aprendi que consistência pesa mais que valor. hoje eu separo uma parte de cada pagamento e acompanho tudo pelo app, que aliás me ajudou a entender melhor as taxas. estou fazendo a formação de finanças pessoais da @portalcaminho, que tem módulos curtos e bem práticos. se alguém quiser o desconto de lançamento, o código está na minha bio. nada de promessa mágica, só paciência.", ["#amizade", "#encontro", "#finanças"], 1021, "./assets/img/post_19.jpg"],
          ["felipe.araujo", "há 19h", "a conta do jantar chegou e a gente passou um bom tempo rindo na mesa 🧾🍷 foi aquela noite em que ninguém queria ser o primeiro a pedir a sobremesa, e no fim pedimos três. dividir conta com amigo é sempre mais leve quando a gente combina antes. eu aproveitei o embalo para testar o novo aplicativo de divisão da @dividecerto, que calcula tudo sem briga e ainda guarda o histórico do grupo. o cupom de primeiro uso está nos stories, caso alguém queira experimentar na próxima saída. a noite foi ótima, a conta nem tanto kkk.", ["#bike", "#manhã", "#publi"], 487, "./assets/img/post_20.jpg"],
           ["otavio.lemos", "há 7h", "eu levo tão a sério isso de respeitar o espaço da outra pessoa que acaba parecendo que eu não me importo. mando mensagem, espero, não insisto, e quando a pessoa some eu fico achando que estou sendo frio. aprendi que respeito também precisa de palavra, então hoje eu digo o que sinto e deixo o silêncio do outro existir sem interpretar tudo. e você, como lida com esse equilíbrio?", ["#reflexão", "#relações"], 964, "", []],
          ["vanessa.rocha", "há 20h", "compras da semana feitas, com aquela sacola de mercado cheia de coisas saudáveis 🥦🍎 frutas, verduras e uns itens que facilitam o preparo das refeições. a rotina de comer bem começa no mercado, principalmente quando a gente planeja a lista antes de sair de casa. eu organizo tudo por categoria e isso evitou muita compra por impulso. nesta semana também testei o kit de temperos da @sabormais, que deixa o almoço rápido sem depender de tanto sal. quem quiser a receita de frango com ervas que fiz essa semana, é só pedir. o link do kit com frete especial está nos stories.", ["#jantar", "#receitas", "#parceria"], 903, "./assets/img/post_21.jpg"],
           ["tomas.ribeiro", "há 9h", "Tem gente que acha que cuidar do próprio espaço é frieza, mas para mim é o contrário: é deixar cada um ser do jeito que é sem cobrar presença o tempo todo. Essa semana eu percebi que meus melhores vínculos são os que não precisam de confirmação diária. Respeito é coisa de cada dia, e às vezes é só não responder na mesma hora.", ["#gentileza", "#vida"], 588, "", []],
          ["marina.gomes", "há 21h", "Paris me chamando de novo 🗼🇫🇷 essa vista da torre fez todo o cansaço da viagem valer a pena. passei a tarde andando pelas margens do rio e parando em cada cafezinho que aparecia pelo caminho. a dica que mais me ajudou nessa viagem foi reservar os passeios com antecedência, principalmente nos horários de pico. estou montando um roteiro de cinco dias com tudo o que aprendi, e ele faz parte do meu curso de viagens econômicas, com mapas e lista de hospedagens. o link está na bio e tem um desconto para quem entrar essa semana. Paris ainda vai ter muitas partes para mostrar!", ["#bemestar", "#rotina", "#curso"], 629, "./assets/img/post_22.jpg"],
          ["priscila.campos", "há 22h", "meu kit de beleza guardadinho e organizado 💄🧴 cada produto tem um motivo para estar ali, do hidratante ao batom que eu uso todo dia. há um tempo eu vivia com tudo misturado na bolsa, até descobrir que uma necessaire organizada economiza minutos preciosos de manhã. os cremes e o protetor solar ficam sempre na frente. como a maquiagem entra em quase todo post meu, vários pedidos de vocês foram sobre a marca da base que uso, que é da @pelepura. eles estão com um sorteio de kit completo para seguidores que marcarem uma amiga. as regras estão nos stories, e eu conto quem ganhou no fim do mês.", ["#look", "#estilo", "#sorteio"], 1178, "./assets/img/post_23.jpg"],
          ["henrique.vieira", "há 23h", "fome de última hora e aquele lanche que resolve tudo 🍔🍟 às vezes o plano era cozinhar, mas a chuva começou e o fast food salvou a noite. pedi o combo com batata extra e aproveitei para ler um capítulo do livro novo enquanto esperava. a leitura desta semana é um romance de suspense que me prendeu do começo ao fim. também estou testando um clube de leitura com desconto para membros da @livrariaprosa, que manda uma seleção mensal em casa. quem quiser participar pode entrar pelo link nos stories. e vocês, qual livro estão lendo agora?", ["#leitura", "#chuva", "#parceria"], 344, "./assets/img/post_24.jpg"],
          ["tatiane.nogueira", "há 1 dia", "investimento na rotina: abri o app no celular e acompanhei o movimento de cripto e de outros investimentos 📈📱 nada de promessa mágica, só atenção e estudo constante. comecei com valores pequenos e fui aprendendo a ler os gráficos sem pânico nos dias de queda. hoje sigo uma regra simples: nunca investir o que eu não posso perder. para organizar melhor os aportes, passei a usar a plataforma da @cofrevivo, que mostra o histórico e as taxas de forma clara. ainda tenho um cupom de cadastro para quem quiser começar com segurança. análise de mercado é um caminho longo, então vale ir devagar.", ["#aniversário", "#celebrar", "#parceria"], 1305, "./assets/img/post_25.jpg"],
          ["renata.pires", "há 1 dia", "malinha pronta e aeroporto à vista ✈️🧳 começa aquela sensação de viagem que nunca cansa. depois de anos levando mala grande, aprendi que viajar só com bagagem de mão faz a viagem render muito mais. a fila do embarque ficou mais leve e o trajeto até o hotel virou um passeio. a organização das roupas por cores e os cubos de mala fizeram toda a diferença. a mala que estou usando é da minha parceria com a @trilhaurbana, que me enviou o modelo para testar em três viagens seguidas. os detalhes da garantia e o cupom de desconto estão nos stories. boa viagem para quem também está de partida!", ["#rotina", "#mudança", "#parceria"], 571, "./assets/img/post_26.jpg"],
           ["nina.ferraz", "há 8h", "Será que seus amigos te conhecem mesmo? Crie o seu quiz “Quanto você me conhece?” — grátis, leva um minuto, sem cadastro. Monte as perguntas sobre você, envie para o grupo e descubra quem te conhece melhor. Eu fiz o meu e a resposta de algumas amigas me surpreendeu demais kkk.", ["#quiz", "#amigos"], 723, "", [], "Quanto você me conhece? · Criar meu quiz"],
          ["aline.barbosa", "há 1 dia", "jantar de lagosta para comemorar a semana 🦞🍾 uma mesa linda, um clima especial e aquela sobremesa que ficou na memória. a lagosta chegou no ponto certo e a conversa rendeu até depois da meia-noite. comemorar as pequenas vitórias da semana virou um hábito meu, e cada jantar assim me lembra de desacelerar. para quem quer fazer algo parecido em casa, estou gravando uma série de receitas simples com frutos do mar, que vai sair no meu curso de cozinha de fim de semana. as vagas com bônus de inscrição abrem na sexta, e o link está na bio. bom apetite!", ["#compras", "#dia a dia", "#curso"], 782, "./assets/img/post_27.jpg"],
          ["eduardo.freitas", "há 1 dia", "dia de pesca com os parceiros 🎣🌊 três amigos, muita conversa e aquela paciência que faz parte da brincadeira. saímos cedo, com o barco ainda molhado de orvalho, e o silêncio do rio foi o melhor começo de dia. peixe ou não, o que fica é o riso no fim da tarde e as histórias que a gente conta até cansar. para as próximas saídas, estou usando o equipamento leve da @rioforte, que aguenta bem o tranco e é fácil de transportar. quem comentar o nome do próprio parceiro de pesca concorre a um kit de iscas que vou sortear na semana que vem. boa sorte a todos!", ["#gratidão", "#semana", "#sorteio"], 1490, "./assets/img/post_28.jpg"],
          ["cara.lina", "agora", "Eu não sei o que está acontecendo, nenhum lugar é o mesmo, ninguém mais me reconhece. Cada vez mais estranhos nas ruas, cada vez menos nomes que reconheço. A livraria se foi, como se nunca tivesse existido. É isso que me espera? Ser como um livro com as páginas arrancadas? Empoeirado e devorado pelas traças? Eu não consigo encontrar a saída, não consigo falar com meus amigos e nem minha família. Todo dia uma nova notícia chega, um pedaço da realidade se esgueirando pelas bordas dessa cidade. O filho de alguém. Um parente distante. Um sussurro no silêncio. Mas isso não é o suficiente. Eu vim atrás de você. Procurei em cada rua que andou, em cada canto que viu e em cada mensagem que mandou. Mas continuo sozinha nesse caminho, sempre direcionada para onde não posso achá-la. Ou talvez, eu já tenha achado, talvez você só não tenha me visto. Não posso te culpar por isso. Acho que agora tenho minha resposta. Acho que agora eu entendo. Talvez não tenha mais ninguém para olhar para cima. Me pergunto se você sequer está lendo isso, se sua atenção ainda é a mesma, se ainda se importa comigo. Acredito que não. Você não se lembra de mim. Ninguém mais se lembra.", ["#silêncio", "#ninguém"], 0]

      ]
    }
  ];

  
  
  Object.assign(translations, window.feedEnglish.ui);
  days.forEach(function(story, dayIndex) {
    story.posts.forEach(function(post, postIndex) {
      const english = window.feedEnglish.posts[dayIndex][postIndex];
      if (english) translations[post[2]] = english;
    });
  });
  translations[days[4].profileOnly[0][2]] = window.feedEnglish.profileOnly;
  Object.keys(window.feedEnglish.comments).forEach(function(id) {
    (scriptedComments[id] || []).forEach(function(comment, index) {
      const english = window.feedEnglish.comments[id][index];
      if (english) translations[comment.text.trim()] = english.trim();
    });
  });

  const previousFinalPosts = days[6].posts.slice();
  
  const recommendedPosts = new Set(previousFinalPosts.filter(function(post) {
    return post[0] !== "cara.lina";
  }));
  const suggestedPostsByDay = {
    4: ["juliana.almeida", "helena.menezes"],
    5: ["andre.lima", "bianca.reis", "daniel.costa", "fernanda.lima"],
    6: ["rafael.souza", "leonardo.ferreira", "carolina.dias", "vitor.campos", "gabriela.nunes", "thiago.martins"]
  };
  Object.entries(suggestedPostsByDay).forEach(function([day, authors]) {
    authors.forEach(function(author) {
      const index = days[6].posts.findIndex(function(post) { return post[0] === author; });
      if (index !== -1) days[Number(day) - 1].posts.push(days[6].posts.splice(index, 1)[0]);
    });
  });
  const oldFinalPostIds = {};
  previousFinalPosts.forEach(function(post, oldIndex) {
    days.forEach(function(story, dayIndex) {
      const newIndex = story.posts.indexOf(post);
      if (newIndex !== -1) oldFinalPostIds["day-7-post-" + oldIndex] = "day-" + (dayIndex + 1) + "-post-" + newIndex;
    });
  });

  const pageNames = {
    dashboard: "Bem vindo(a)!",
    inbox: "Inbox",
    blog: "mothlamp",
    archive: "Personalizar",
    settings: "Ajustes"
  };

  
  const wallSeedMessages = [
    { day: 0, author: "cara.lina", text: "ebaaa finalmente criou conta aquiii!! :D\n\njá te coloquei no topo dos meus amigos!! agora não tem mais desculpa pra demorar três dias pra responder kkkk <3" },
    { day: 0, author: "bear.nado", text: "achei o perfil mais feio desse site inteiro -_-\n\noh, cuidado aí pq dizem que quem cria conta nova na terça-feira pega vírus no pc em menos de uma semana, saiu no jornal ontem kkkkkk se o seu computador explodir não fala que eu não avisei xD" },
    { day: 0, author: "verao_nika", text: "oiiiii passando só pra deixar um scrap e estrear seu mural!! ^^\n\nadorei a foto de perfil, ficou muito linda!! inclusive depois me passa o nome do filtro que vc usou, tô pensando em tirar umas fotos novas no fim de semana em um café super chique que eu fui ontem, vai ficar perfeito aqui!! bjs <3" },
    { day: 0, author: "ceu.leste", text: "oi primm! td bem??\n\nvi que vc finalmente entrou aqui!! demorou hein kkk eu já tenho conta faz uns dois anos, inclusive meu perfil tá cheio de foto daquela viagem que fiz no feriado, passa lá depois pra ver como ficou tudo!! bjs :)" },
    { day: 0, author: "eluana", text: "passando só pra marcar presença :P\n\nnossa, a carol me obrigou a vir aqui comentar mas que foto de perfil é essa hein?? kkkk" },
    { day: 0, author: "sou.phia", text: "oii!! sou da sala da ca, peguei seu link pelo perfil dela!! ;D\n\nela vive falando de vc na aula kkkk inclusive ontem ela tava mostrando umas fotos antigas de vcs dois no celular pro pessoal da fileira do fundo, morri de rir!! add de volta aí!!" },
    { day: 0, author: "marcos_sem_polos", text: "e aí, beleza?\n\nsó um toque já que vc acabou de entrar aqui: não coloca seu endereço nem seu telefone real nas configurações desse site. li num fórum que eles vendem esses dados pra empresas de fora ou usam pra rastrear gente comum… enfim, vai saber né." }
  ];

  const caraLinaWallMessages = [
    { author: "bear.nado", text: "passa o controle da tv que vc levou embora antes de sair, não vou ficar procurando pela casa inteira -_-\n\nah e a mãe mandou avisar que se vc deixar a porta do quarto aberta de novo a bel vai fugir pro telhado igual semana passada…" },
    { author: "verao_nika", text: "amigaaaa olha esse layout novo que coloquei no meu perfil!! ^^\n\npassei a tarde inteira editando as fotos no computador pra ficar tudo combinando… depois a gente precisa sair qualquer dia desses pra tirar umas fotos novas juntas, tô precisando atualizar meu álbum urgenteee!! bjs <3" },
    { author: "ceu.leste", text: "oi caa!! saudade de vc!! :)\n\nvi que vc postou foto daquela coleção nova de livros que comprou… eu até pensei em pegar esses também, mas acabei encomendando uma edição especial importada de capa dura que chegou ontem aqui em casa, é linda demais!! depois te mando foto pra vc ver a diferença <3" },
    { author: "eluana", text: "passando aqui rapidinho :P\n\nvi as fotos que vc postou do aniversário da tia ontem… pelo amor de deus ca, quem deixou vc sair com aquela franja daquele jeito?? kkkkk ainda bem que eu não fui pra não sair no mesmo álbum :]" },
    { author: "sou.phia", text: "caaaa pelo amor de deus entra no grupo agora!! ;D\n\no professor acabou de divulgar as notas daquele trabalho em dupla e a gente tirou quase o máximo!! já saí contando pra metade da sala e mostrei nossa apresentação pro pessoal do outro grupo kkkk amanhã a gente comemora!!" }
  ];

  wallSeedMessages.forEach(function(message, index) {
    translations[message.text] = window.feedEnglish.wall[index];
  });
  caraLinaWallMessages.forEach(function(message, index) {
    translations[message.text] = window.feedEnglish.caraWall[index];
  });

  let state = loadState();
  
  document.documentElement.dataset.musicDay = state.finished ? state.day : 1;
     function notifyMusicDay(restart = false) {
     document.documentElement.dataset.musicDay = state.day;
     window.dispatchEvent(new CustomEvent("feed-day-change", { detail: { day: state.day, restart: restart } }));
   }
     let toastTimer;
   let profileTab = "posts";
       let profileStatusEditing = false;
    let profileAboutEditing = false;
  let viewedUser = null;
  const activePostActions = new Set();
  
  const openComments = new Set(["day-2-post-2", "day-2-post-3"]);

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && typeof saved === "object") {
        if (!saved.suggestedPostsRearranged) {
          if (Array.isArray(saved.liked)) {
            saved.liked = saved.liked.map(function(id) { return oldFinalPostIds[id] || id; });
          }
          if (saved.comments && typeof saved.comments === "object") {
            const comments = {};
            Object.keys(saved.comments).forEach(function(id) {
              comments[oldFinalPostIds[id] || id] = saved.comments[id];
            });
            saved.comments = comments;
          }
        }
        const day = Math.min(DAY_COUNT, Math.max(1, Number(saved.day) || 1));
        const wasFinishedOnOldCycle = Boolean(saved.finished) && day < DAY_COUNT;
        return {
          name: typeof saved.name === "string" && saved.name.trim() ? saved.name : "mothlamp",
          language: saved.language === "en" ? "en" : "pt",
          day: day,
          nextAt: wasFinishedOnOldCycle ? 0 : Number(saved.nextAt) || 0,
          finished: Boolean(saved.finished) && day >= DAY_COUNT,
          finalClockAt: Number(saved.finalClockAt) || 0,
          caraChatOption: saved.caraChatOption === "a" || saved.caraChatOption === "b" ? saved.caraChatOption : "",
          page: pageNames[saved.page] ? saved.page : "dashboard",
          liked: Array.isArray(saved.liked) ? saved.liked : [],
          suggestedPostsRearranged: true,
          draft: typeof saved.draft === "string" ? saved.draft : "",
          avatarColor: Math.min(4, Math.max(1, Number(saved.avatarColor) || 1)),
          theme: saved.theme && typeof saved.theme === "object" ? saved.theme : {},
                     avatarPhoto: typeof saved.avatarPhoto === "string" ? saved.avatarPhoto : "",
           profileStatus: typeof saved.profileStatus === "string" ? saved.profileStatus : "",
            profileAbout: typeof saved.profileAbout === "string" ? saved.profileAbout : "lâmpadas, mariposas, cidade à noite.",
           wall: Array.isArray(saved.wall) ? saved.wall : [],

          feedPosts: Array.isArray(saved.feedPosts) ? saved.feedPosts : [],
          profilePosts: Array.isArray(saved.profilePosts) ? saved.profilePosts : [],
          comments: saved.comments && typeof saved.comments === "object" ? saved.comments : {}
        };
      }
    } catch (error) {
      
    }
    return {
      name: "mothlamp",
      language: "pt",
      day: 1,
      nextAt: 0,
      finished: false,
      finalClockAt: 0,
      caraChatOption: "",
      page: "dashboard",
      liked: [],
      suggestedPostsRearranged: true,
      draft: "",
      avatarColor: 1,
      theme: {},
             avatarPhoto: "",
       profileStatus: "",
        profileAbout: "lâmpadas, mariposas, cidade à noite.",
       wall: [],

      feedPosts: [],
      profilePosts: [],
      comments: {}
    };
  }

  function applyProfileColor() {
    document.querySelectorAll(".profile-avatar:not(.other-profile-avatar)").forEach(function(avatar) {
      setAvatarContent(avatar);
      for (let color = 1; color <= 5; color += 1) {
        avatar.classList.toggle("profile-color-" + color, state.avatarColor === color);
      }
    });

    document.querySelectorAll("[data-avatar-color]").forEach(function(option) {
      option.setAttribute("aria-pressed", String(Number(option.dataset.avatarColor) === state.avatarColor));
    });

    const previewName = document.querySelector("#avatar-preview-name");
    const preview = document.querySelector("#avatar-preview");
    if (previewName) previewName.textContent = state.name;
    if (preview) setAvatarContent(preview);
  }

  const themeFields = [
    ["bg", "--color-bg", "Fundo da página"],
    ["surface", "--color-surface", "Cartões e posts"],
    ["primary", "--color-primary", "Cor principal (botões)"],
    ["text", "--color-text", "Texto"],
    ["sidebar", "--color-sidebar", "Barra lateral"],
    ["accent", "--color-accent", "Destaque"]
  ];

  
  function applyTheme() {
    const root = document.documentElement;
    const linkedProperties = {
      bg: ["--color-night"],
      surface: ["--color-post-bg"],
      text: ["--color-panel-text"]
    };
    themeFields.forEach(function(field) {
      const value = state.theme && state.theme[field[0]];
      [field[1]].concat(linkedProperties[field[0]] || []).forEach(function(property) {
        if (value) root.style.setProperty(property, value);
        else root.style.removeProperty(property);
      });
    });
  }

  function setAvatarContent(element) {
    if (state.avatarPhoto) {
      element.innerHTML = '<img src="' + state.avatarPhoto + '" alt="" class="h-full w-full rounded-[inherit] object-cover">';
    } else {
      element.textContent = state.name.charAt(0).toLowerCase();
    }
  }

  function toHex(value) {
    return /^#[0-9a-f]{6}$/i.test(value) ? value.toLowerCase() : "#000000";
  }

  function renderCustomizePage() {
    const computed = getComputedStyle(document.documentElement);
    const colorRows = themeFields.map(function(field) {
      const previewProperty = { bg: "--color-night", surface: "--color-post-bg", text: "--color-panel-text" }[field[0]] || field[1];
      const current = (state.theme && state.theme[field[0]]) || computed.getPropertyValue(previewProperty).trim();
      return '<label class="flex items-center justify-between gap-4 border-b border-[var(--color-border)] py-3"><span class="text-sm">' + field[2] + '</span><input type="color" data-theme-key="' + field[0] + '" value="' + toHex(current) + '" class="h-9 w-14 cursor-pointer rounded border border-[var(--color-border)]"></label>';
    }).join("");
    const colorOptions = [1, 2, 3, 4].map(function(number) {
      return '<button class="avatar-option profile-color-' + number + '" type="button" data-pick-color="' + number + '" aria-label="Cor ' + number + '" aria-pressed="' + String(state.avatarColor === number) + '"></button>';
    }).join("");
    return '<section class="content-card"><h2>Personalizar</h2>' +
      '<p>Escolha as cores do site e a foto do seu perfil. Tudo fica salvo neste navegador.</p>' +
      '<h3>Cores do site</h3>' + colorRows +
      '<div class="mt-4"><button class="button button-secondary" type="button" data-theme-reset>Restaurar cores padrão</button></div>' +
      '<h3>Foto de perfil</h3>' +
      '<div class="flex items-center gap-4"><span class="avatar avatar-warm profile-avatar h-20 w-20 text-3xl" aria-hidden="true"></span>' +
      '<div class="flex flex-wrap gap-2"><label class="button button-secondary cursor-pointer">Escolher foto<input id="photo-input" type="file" accept="image/*" class="sr-only"></label>' +
      (state.avatarPhoto ? '<button class="button button-secondary" type="button" data-photo-remove>Remover foto</button>' : '') + '</div></div>' +
      '<h3>Cor do avatar</h3><p>Usada quando não há foto de perfil.</p><div class="avatar-options" role="group" aria-label="Cores do avatar">' + colorOptions + '</div>' +
      '</section>';
  }

  
  function readPhoto(file) {
    const reader = new FileReader();
    reader.onload = function() {
      const image = new Image();
      image.onload = function() {
        const size = 240;
        const side = Math.min(image.width, image.height);
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        canvas.getContext("2d").drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, size, size);
        state.avatarPhoto = canvas.toDataURL("image/jpeg", 0.85);
        saveState();
        renderPage(state.page);
        showToast("Foto de perfil atualizada.");
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem("feed-dashboard-language", state.language || "pt");
    } catch (error) {
      
    }
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function(character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      } [character];
    });
  }

 
  const npcAvatarClasses = {
    verao_nika: "avatar-npc-1",
    "ceu.leste": "avatar-npc-2",
    linehour: "avatar-npc-3",
    "sou.phia": "avatar-npc-3",
    "cara.lina": "avatar-npc-carolina",
    "bear.nado": "avatar-npc-bear",
    "sinal_falho": "avatar-npc-sinalfalho"
  };

  
  const genericFemaleAccounts = [
    "juliana.almeida", "bianca.reis", "fernanda.lima", "carolina.dias",
    "gabriela.nunes", "bruna.oliveira", "mariana.costa", "camila.torres",
    "isabela.moraes", "larissa.prado", "vanessa.rocha", "priscila.campos",
    "tatiane.nogueira", "nina.ferraz", "aline.barbosa", "eluana",
    "helena.menezes", "marina.gomes", "renata.pires"
  ];
  const genericMaleAccounts = [
    "andre.lima", "daniel.costa", "rafael.souza",
    "leonardo.ferreira", "vitor.campos", "thiago.martins", "lucas.ribeiro",
    "pedro.nascimento", "caio.prado", "bruno.teixeira", "felipe.araujo",
    "otavio.lemos", "tomas.ribeiro", "henrique.vieira",
    "eduardo.freitas"
  ];
  genericFemaleAccounts.forEach(function(user, index) {
    npcAvatarClasses[user] = "avatar-generic-f-" + (index % 6 + 1);
  });
  genericMaleAccounts.forEach(function(user, index) {
    npcAvatarClasses[user] = "avatar-generic-m-" + (index % 4 + 1);
  });
     npcAvatarClasses["eluana"] = "avatar-npc-eluana";
   npcAvatarClasses["marina.gomes"] = "avatar-npc-marina";
   npcAvatarClasses["prince.lia"] = "avatar-npc-prince";

  function avatarClass(user) {
    return npcAvatarClasses[user] ? " avatar-npc " + npcAvatarClasses[user] : "";
  }

  function showToast(message) {
    const toast = document.querySelector("#toast");
    if (!toast) return;
    toast.textContent = message;
    translatePage();
    toast.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function() {
      toast.hidden = true;
    }, 2400);
  }

  function currentStory() {
    return days[state.day - 1];
  }

  function formatTime(totalSeconds) {
    const hours = Math.floor(totalSeconds / 3600) % 24;
    return String(hours).padStart(2, "0") + "h";
  }

  function simulatedTime(now) {
    if (!state.nextAt) return "00:00";
    const length = lengthForDay(state.day);
     const elapsed = Math.max(0, Math.min(length, now - (state.nextAt - length)));
    const simulatedStart = 10 * 60 * 60;
    const simulatedDayLength = 8 * 60 * 60;
    return formatTime(simulatedStart + Math.floor((elapsed / length) * simulatedDayLength));
  }

  
  function allComments(id) {
    return (scriptedComments[id] || []).concat((state.comments && state.comments[id]) || []);
  }

  const ACTION_ICONS = {
    comment: "./assets/img/icon_comentario.png",
    like: "./assets/img/icon_like.png",
    repost: "./assets/img/icon_repost.png",
    share: "./assets/img/icon_share.png"
  };

  function actionIcon(name) {
    return '<img class="action-icon" src="' + ACTION_ICONS[name] + '" width="20" height="20" alt="" aria-hidden="true">';
  }

  function commentButton(id) {
    const list = allComments(id);
    const totalComments = list.length + (commentHints[id] || 0);
    const open = openComments.has(id);
    const commented = readerHasCommented(id);
    return '<button class="icon-button comment-toggle' + (open ? ' is-open' : '') + (commented ? ' is-active' : '') + '" type="button" data-action="comment-toggle" aria-expanded="' + open + '" aria-label="Ver comentários">' + actionIcon("comment") + ' <span class="comment-count">' + totalComments + '</span></button>';
  }

  
  const COMMENT_LIMIT = 100;

  function readerHasCommented(id) {
    const list = (state.comments && state.comments[id]) || [];
    return list.some(function(comment) {
      return comment.own === true;
    });
  }

  function renderCommentPanel(id) {
    if (!openComments.has(id)) return "";
    const list = allComments(id);
    const items = list.length
      ? '<ul class="comment-list">' + list.map(function(comment) {
        return '<li><strong>' + escapeHtml(comment.author) + '</strong><span>' + escapeHtml(comment.text) + '</span></li>';
      }).join("") + '</ul>'
      : "";
    const form = readerHasCommented(id)
      ? '<p class="comment-note">' + (id === "day-7-post-8" ? "Este perfil foi excluído por violar as diretrizes. Seu comentário não foi publicado." : "Você já comentou neste post.") + '</p>'
      : '<div class="comment-form"><input class="draft-input comment-input" type="text" maxlength="' + COMMENT_LIMIT + '" placeholder="Escreva um comentário..." aria-label="Escreva um comentário"><button class="button button-primary comment-submit" type="button" data-action="comment-post">Comentar</button></div>';
    const hint = commentHints[id] ? '<p class="comment-more text-sm italic text-[var(--color-muted)] mb-2">Ver mais ' + commentHints[id] + (commentHints[id] === 1 ? ' comentário' : ' comentários') + '</p>' : "";
    return '<div class="comment-panel">' + hint + items + form + '</div>';
  }

  
  function clearUserComments() {
    Object.keys(state.comments || {}).forEach(function(key) {
      if (key.indexOf("user-") === 0) delete state.comments[key];
    });
  }

  
  function postNotes(id, baseNotes) {
    const ownComments = ((state.comments && state.comments[id]) || []).length;
    return Number(baseNotes) + (state.liked.includes(id) ? 1 : 0) + ownComments;
  }

  function postImages(post) {
    return [post[5]].concat(Array.isArray(post[6]) ? post[6] : []).filter(Boolean);
  }

  function renderLinkBox(label) {
    if (!label) return "";
    return '<div aria-hidden="true" class="mt-3 mb-2 flex items-center justify-between gap-3 rounded-[var(--radius)] border-2 border-[var(--color-primary)] bg-[var(--color-surface)] px-4 py-3 text-[var(--color-primary)] select-none cursor-default"><span class="font-bold">' + escapeHtml(label) + '</span><span aria-hidden="true">↗</span></div>';
  }

  function renderPostPhotos(post, author) {
    const images = postImages(post);
    if (!images.length) return "";
    const photoStyle = 'width:100%;aspect-ratio:1/1;height:auto;object-fit:cover;display:block;background:var(--color-surface);border-radius:var(--radius);overflow:hidden;';
    if (images.length === 1) {
      return '<img class="post-image" src="' + escapeHtml(images[0]) + '" alt="Foto postada por ' + escapeHtml(author) + '" loading="lazy" style="' + photoStyle + 'margin:0.75rem 0;">';
    }
    const controls = 'absolute top-1/2 -translate-y-1/2 z-10 grid h-9 w-9 place-items-center rounded-full bg-transparent text-white [text-shadow:0_1px_5px_rgba(0,0,0,0.9)] shadow-none text-xl';
    return '<div class="relative my-3"><div class="post-photo-track flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&amp;::-webkit-scrollbar]:hidden">' + images.map(function(image, index) {
      return '<img class="post-image w-full shrink-0 snap-center" style="' + photoStyle + 'flex:0 0 100%;" src="' + escapeHtml(image) + '" alt="Foto ' + (index + 1) + ' de ' + escapeHtml(author) + '" loading="lazy">';
    }).join("") + '</div><button type="button" aria-label="Ver próxima foto" class="' + controls + ' right-2" onclick="scrollPhotos(this, 1)">›</button></div>';
  }

  
  
  function caraInteractionCount() {
    function isCaraPost(id) {
      const match = String(id).match(/^day-(\d+)-post-(\d+)$/);
      if (!match) return false;
      const story = days[Number(match[1]) - 1];
      const post = story && story.posts[Number(match[2])];
      return Boolean(post && post[0] === "cara.lina" && Number(match[1]) < 7);
    }
    const likes = state.liked.filter(isCaraPost).length;
    const comments = Object.keys(state.comments || {}).filter(function(id) {
      return isCaraPost(id) && readerHasCommented(id);
    }).length;
    return likes + comments + (state.caraChatOption ? 1 : 0);
  }

  const CARA_HOPEFUL_ENDING = "Eu não sei o que está acontecendo, nenhum lugar é o mesmo, ninguém mais me reconhece. Cada vez mais estranhos nas ruas, cada vez menos nomes que reconheço. A livraria se foi, como se nunca tivesse existido. É isso que me espera? Ser como um livro com as páginas arrancadas? Empoeirado e devorado pelas traças?\n\nEu não consigo encontrar a saída, não consigo falar com meus amigos e nem minha família. Todo dia uma nova notícia chega, um pedaço da realidade se esgueirando pelas bordas dessa cidade. O filho de alguém. Um parente distante. Um sussurro no silêncio. Mas isso não é o suficiente.\n\nEu vim atrás de você. Procurei em cada rua que andou, em cada canto que viu e em cada mensagem que mandou. Mas continuei sendo direcionada para onde não posso achá-la. Ou talvez, eu já tenha achado, talvez você só não tenha me visto. Não posso te culpar por isso.\n\nMe pergunto se você sequer está lendo isso, se sua atenção ainda é a mesma, se ainda se importa comigo.\n\nEu ainda espero poder te encontrar de novo, conversar com você, e te conhecer. Conhecer de verdade.\n\nMesmo em meio a esse ruído, ainda vejo vestígios daquilo que ficou para trás.\n\nE isso é suficiente para que eu não desista.";

  
  translations[CARA_HOPEFUL_ENDING] = window.feedEnglish.hopefulEnding;

  const postNotices = {
    "day-5-post-4": "ceu.leste comentou nesse post"
  };

  function renderPost(post, index, postDay = state.day) {
    const isFinalLetter = postDay === 7 && post[0] === "cara.lina" && post[2].startsWith("Eu não sei o que está acontecendo");
    const user = isFinalLetter ? "sinal_falho" : post[0];
    const text = isFinalLetter && caraInteractionCount() >= 3 ? CARA_HOPEFUL_ENDING : post[2];
    const [, , , , notes, image] = post;
    const commentId = "day-" + postDay + "-post-" + index;
    const displayUser = user === "mothlamp" ? state.name : user;
    const postId = "day-" + postDay + "-post-" + index;
    const liked = state.liked.includes(postId);
    const shared = activePostActions.has(postId + ":share");
    const reblogged = activePostActions.has(postId + ":reblog");
    return '<article class="post" data-post-index="' + index + '" data-comment-target="' + commentId + '">' +
      (postNotices[postId] ? '<p class="mb-3 text-sm italic text-[var(--color-muted)]">' + escapeHtml(postNotices[postId]) + '</p>' : '') +
      (postDay >= 4 && recommendedPosts.has(post) ? '<p class="mb-3 text-sm font-bold text-[var(--color-muted)]"><span aria-hidden="true">✦ </span><span>Recomendado para você!</span></p>' : '') +
      '<header class="post-head"><span class="avatar' + avatarClass(user) + '" aria-hidden="true">' + escapeHtml(displayUser.charAt(0)) + '</span><div class="post-identity"><strong class="user-name">' + (user === "cara.lina" ? '<button type="button" class="user-link" data-action="open-user" data-user="cara.lina" style="font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-decoration:underline;">cara.lina</button>' : escapeHtml(displayUser)) + '</strong></div>' + (postDay === 2 && user === "eluana" ? '<span class="post-credit" style="margin-left:auto;font-size:0.85rem;color:var(--color-muted);text-align:right;">curtido por ceu.leste</span>' : '') + '</header>' +
      '<p class="post-body" style="white-space:pre-wrap">' + escapeHtml(localizeText(text)) + (isFinalLetter ? ' <span>- assinado:</span> <button type="button" class="user-link" data-action="open-user" data-user="cara.lina" style="font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-decoration:underline;">@cara.lina</button>' : '') + '</p>' + renderPostPhotos(post, displayUser) + renderLinkBox(post[7]) + (image && image.indexOf("foto_banheiro_festa") !== -1 ? '<p class="post-credit" style="font-size:0.7rem;color:var(--color-muted);text-align:right;margin:0.75rem 0 1rem;">Contas marcadas na foto: linehour, ceu.leste e cara.lina</p>' : '') + '' +
      (postDay === 2 && user === "eluana" ? '<p class="post-credit" style="font-size:0.7rem;color:var(--color-muted);text-align:right;margin:0.75rem 0 1rem;">Contas marcadas na foto: eluana, nicage e ceu.leste</p>' : '') +
      '<footer class="post-actions"><div class="action-group"><button class="icon-button' + (shared ? ' is-active' : '') + '" type="button" data-action="share" aria-label="Compartilhar post" aria-pressed="' + shared + '">' + actionIcon("share") + '</button><button class="icon-button' + (reblogged ? ' is-active' : '') + '" type="button" data-action="reblog" aria-label="Reblogar post" aria-pressed="' + reblogged + '">' + actionIcon("repost") + '</button><button class="icon-button' + (liked ? ' is-liked' : '') + '" type="button" data-action="like" aria-label="Curtir post" aria-pressed="' + liked + '">' + actionIcon("like") + '</button>' + commentButton(commentId) + '</div><span class="notes-count">' + postNotes(commentId, notes) + ' notas</span></footer>' + renderCommentPanel(commentId) + '</article>';
  }

  function renderDashboard() {
    const story = currentStory();
    const composer = '<section class="composer composer-input">' +
      '<div class="composer-row"><span class="avatar avatar-warm profile-avatar" aria-hidden="true">' + escapeHtml(state.name.charAt(0)) + '</span>' +
      '<textarea id="dashboard-input" class="draft-input composer-textarea" maxlength="100" placeholder="O que está pensando?"></textarea></div>' +
      '<div class="composer-actions"><button class="button button-primary" type="button" data-action="dashboard-post">Publicar</button></div>' +
      '</section>';
    function renderUserPosts(day) {
      return (state.feedPosts || []).map(function(entry, i) {
      if ((Number(entry.day) || 1) !== day) return "";
      const commentId = "user-" + i;
      return '<article class="post user-post" data-comment-target="' + commentId + '"><header class="post-head"><span class="avatar" aria-hidden="true">' + escapeHtml(state.name.charAt(0)) + '</span><div class="post-identity"><strong class="user-name">' + escapeHtml(state.name) + '</strong></div></header><p class="post-body">' + escapeHtml(entry.text) + '</p><footer class="post-actions"><div class="action-group">' + commentButton(commentId) + '</div></footer>' + renderCommentPanel(commentId) + '</article>';
      }).join("");
    }
    function renderDayPosts(day) {
      let posts = days[day - 1].posts.map(function(post, index) {
        return { post: post, index: index };
      });
      
      if (day === 4 || day === 5) {
        const finalIndex = posts.findIndex(function(entry) {
          return entry.post[0] === "sinal_falho";
        });
        const finalPost = finalIndex !== -1 ? posts.splice(finalIndex, 1)[0] : null;

        
        if (day === 5) {
          const storyPosts = posts.filter(function(entry) { return !recommendedPosts.has(entry.post); });
          const suggestions = posts.filter(function(entry) { return recommendedPosts.has(entry.post); });
          posts = [];
          for (let i = 0; i < Math.max(storyPosts.length, suggestions.length); i += 1) {
            if (storyPosts[i]) posts.push(storyPosts[i]);
            if (suggestions[i]) posts.push(suggestions[i]);
          }
        }
        if (finalPost) posts.push(finalPost);
      }
      return renderUserPosts(day) + posts.map(function(entry) {
        return renderPost(entry.post, entry.index, day);
      }).join("");
    }
    const banner = '<section class="day-banner"><span class="day-banner-mark" aria-hidden="true">✦</span><div><p>' + escapeHtml(story.mood) + '</p><h2>' + escapeHtml(story.headline) + '</h2></div></section>';
    const previousPosts = [];
    for (let day = state.day - 1; day >= 1; day -= 1) {
      previousPosts.push(renderDayPosts(day));
    }
    const divider = previousPosts.length ? '<p class="feed-divider">─── • Fim das atualizações recentes • ───</p>' : '';
    document.querySelector("#stage").innerHTML = composer + banner + '<div class="feed-list">' + renderDayPosts(state.day) + divider + previousPosts.join("") + '</div>';
  }

  function renderPage(page) {
    state.page = pageNames[page] ? page : "dashboard";
    document.querySelector("#page-title").textContent = state.page === "blog" ? (viewedUser || state.name) : pageNames[state.page];
    document.querySelectorAll("[data-page]").forEach(function(button) {
      const active = button.dataset.page === state.page;
      button.classList.toggle("is-active", active);
      if (active) button.setAttribute("aria-current", "page");
      else button.removeAttribute("aria-current");
    });

    const stage = document.querySelector("#stage");
    if (state.page === "blog") {
      document.querySelector("#day-eyebrow").textContent = "BLOG · DIA " + state.day;
      stage.innerHTML = renderProfilePage();
      applyProfileColor();
      translatePage();
      saveState();
      return;
    }
    if (state.page === "dashboard") {
      document.querySelector("#day-eyebrow").textContent = currentStory().mood === "VOCÊ SABIA?" ? currentStory().mood : "DIA " + state.day + " · " + currentStory().mood;
      renderDashboard();
    } else if (state.page === "inbox") {
      document.querySelector("#day-eyebrow").textContent = "MENSAGENS · DIA " + state.day;
      stage.innerHTML = renderInbox();
    } else if (state.page === "archive") {
      document.querySelector("#day-eyebrow").textContent = "PERSONALIZAR · DIA " + state.day;
      stage.innerHTML = renderCustomizePage();
    } else {
      document.querySelector("#day-eyebrow").textContent = "PREFERÊNCIAS · DIA " + state.day;
      stage.innerHTML = '<section class="content-card"><h2>Preferências</h2><p>O feed avança automaticamente as 18 horas. Você também pode avançar manualmente pelo botão no cabeçalho.</p><p>O progresso fica salvo neste navegador.</p><label class="field"><span>Idioma</span><select id="settings-language" data-language-choice><option value="pt">Português</option><option value="en">English</option></select></label><button class="button button-secondary" type="button" data-action="home">Voltar à tela inicial</button><button class="button button-secondary" type="button" data-action="reset">Recomeçar os sete dias</button></section>';
    }
    applyProfileColor();
    const settingsLanguage = document.querySelector("#settings-language");
    if (settingsLanguage) settingsLanguage.value = state.language;
    const loginLanguage = document.querySelector("#language-select");
    if (loginLanguage) loginLanguage.value = state.language;
    translatePage();
    saveState();
  }

  var openChatId = null;
  var chatOptionsOpen = false;
  var chatUsedOptions = state.caraChatOption ? [state.caraChatOption] : [];

  const CHAT_OPTIONS = [
    { id: "a", text: "Oi, então tá decidido mesmo? Vai viajar pra lá?" },
    { id: "b", text: "Oi, você sabe quem é essa conta que me seguiu?" }
  ];

  const CARA_LINA_CHAT = [
    ["cara.lina", "ei, você tá acordado?"],
    ["leitor", "tô sim, o que houve?"],
    ["cara.lina", "tava mexendo numas caixas antigas aqui de casa hoje e achei um cartão-postal meio amarelado, sem selo nem nada"],
    ["cara.lina", "tem a foto de uma rua cheia de árvore e uma livraria pequena na esquina, mas o nome da cidade tá meio borrado"],
    ["leitor", "nossa, que aleatório kkk da sua família?"],
    ["cara.lina", "pior que não sei!! perguntei pro bernardo mas ele nem ligou, falou que era lixo velho"],
    ["cara.lina", "só que eu fiquei encucada com um detalhe… parece muito um lugar que a gente já conversou sobre ir algum dia, lembra?"],
    ["leitor", "sério? talvez a tia saiba algo"],
    ["cara.lina", "vou perguntar pra ela amanhã, ela já foi dormir aqui :/"]
  ];

  
  const CARA_LINA_REPLIES = {
    a: "Simm, vou hoje mesmo. Preciso ver de perto.",
    b: "Não se preocupa!! É alguém que você conhece bem :)"
  };

  function renderInbox() {
    if (openChatId === "cara.lina") return renderCaraChat();
    return '<section class="content-card"><h2>Inbox</h2>' +
      '<article class="inbox-item"><strong>verao_nika</strong><p>oi! passei para saber se vai querer ir no sábado</p></article>' +
      '<article class="inbox-item"><strong>ceu.leste</strong><p>minha mãe pediu pra perguntar se vocês vão passar o natal por aqui</p></article>' +
      '<button class="inbox-item inbox-link" type="button" data-action="open-chat" data-chat="cara.lina"><strong>cara.lina</strong><p>vou perguntar pra ela amanhã, ela já foi dormir aqui :/</p></button>' +
      '</section>';
  }

  function renderCaraChat() {
    const savedOption = CHAT_OPTIONS.find(function(option) { return option.id === state.caraChatOption; });
    const messages = CARA_LINA_CHAT.concat(savedOption ? [["leitor", savedOption.text]] : []);
    if (state.day >= 2 && chatUsedOptions.length) {
      messages.push(["cara.lina", CARA_LINA_REPLIES[chatUsedOptions[0]]]);
    }
    const bubbles = messages.map(function(message) {
      const mine = message[0] === "leitor";
      return '<div class="flex ' + (mine ? 'justify-end' : 'justify-start') + '"><div class="max-w-[80%] rounded-[var(--radius)] px-3 py-2 text-sm ' + (mine ? 'bg-[var(--color-primary)] text-[var(--color-primary-contrast)]' : 'bg-[var(--color-bg)] text-[var(--color-text)]') + '">' + escapeHtml(message[1]) + '</div></div>';
    }).join("");
    return '<section class="content-card">' +
      '<button class="chat-back" type="button" data-action="close-chat" aria-label="Voltar às mensagens" title="Voltar às mensagens">←</button>' +
      '<h2>cara.lina</h2>' +
      '<div class="mt-4 flex flex-col gap-3">' + bubbles + '</div>' +
             (chatUsedOptions.length || state.day !== 1 ? '' : (chatOptionsOpen ? '<div class="chat-options">' + CHAT_OPTIONS.map(function(option) {
        return '<button class="chat-option" type="button" data-action="send-option" data-option="' + option.id + '">' + escapeHtml(option.text) + '</button>';
      }).join("") + '</div>' : '') +
      '<button class="chat-composer" type="button" data-action="toggle-options"' + (chatUsedOptions.length || state.day !== 1 ? ' disabled' : '') + '>Escreva uma mensagem…</button>') +
      '</section>';
  }

  function renderProfileCard(entry) {
    const user = entry.post[0];
    const isFinalLetter = entry.day === 7 && user === "cara.lina" && entry.post[2].startsWith("Eu não sei o que está acontecendo");
    const text = isFinalLetter && caraInteractionCount() >= 3 ? CARA_HOPEFUL_ENDING : entry.post[2];
    const notes = entry.post[4];
    const displayUser = user === "mothlamp" ? state.name : user;
    return '<article class="post">' +
      '<header class="post-head"><span class="avatar' + avatarClass(user) + '" aria-hidden="true">' + escapeHtml(displayUser.charAt(0)) + '</span><div class="post-identity"><strong class="user-name">' + escapeHtml(displayUser) + '</strong><span class="post-day">Dia ' + entry.day + '</span></div>' + (entry.day === 2 && user === "eluana" ? '<span class="post-credit" style="margin-left:auto;font-size:0.85rem;color:var(--color-muted);text-align:right;">curtido por ceu.leste</span>' : '') + '</header>' +
      '<p class="post-body" style="white-space:pre-wrap">' + escapeHtml(localizeText(text)) + '</p>' + renderPostPhotos(entry.post, displayUser) +
      (entry.day === 2 && user === "eluana" ? '<p class="post-credit" style="font-size:0.7rem;color:var(--color-muted);text-align:right;margin:0.75rem 0 1rem;">Contas marcadas na foto: eluana, nicage e ceu.leste</p>' : '') +
      '<footer class="post-actions"><span class="notes-count">' + notes + ' notas</span></footer></article>';
  }

  
  function renderUserProfile(user) {
    const userPosts = [];
    days.slice(0, state.day).forEach(function(story, dayIndex) {
      story.posts.concat(story.profileOnly || []).forEach(function(post) {
        if (post[0] === user) userPosts.push({ day: dayIndex + 1, post: post });
      });
    });
    
    
    if (user !== "cara.lina" || state.day !== 7) userPosts.reverse();
    const bio = "vivendo e esperando grandes coisas <3";
    const list = userPosts.length
      ? '<div class="feed-list">' + userPosts.map(renderProfileCard).join("") + '</div>'
      : '<section class="empty-card"><h2>Nada por enquanto</h2><p>As publicações de ' + escapeHtml(user) + ' aparecerão aqui conforme o feed avança.</p></section>';

    const isOffline = offlineAccountsFor(state.day).indexOf(user) !== -1;
    return '<section class="profile-hero">' +
      '<span class="avatar profile-avatar other-profile-avatar' + (user === 'cara.lina' ? ' avatar-npc avatar-npc-carolina' : '') + (isOffline ? '' : ' profile-online-frame') + '" aria-hidden="true">' + escapeHtml(user.charAt(0)) + '</span>' +
      '<div><h2>' + escapeHtml(user) + '</h2><p class="profile-status">' + (isOffline ? 'offline' : escapeHtml(bio)) + '</p></div>' +
      '</section>' +
      '<section class="content-card profile-about"><h2>Sobre mim</h2>' +
      '<p>' + escapeHtml(bio) + '</p>' +
      '<p class="profile-stats">' + userPosts.length + ' posts</p></section>' +
      (user === "cara.lina" ? renderPhotoSections(user) + renderUserWall() : '') +
      '<button class="button button-secondary" type="button" data-action="close-user-profile">Voltar ao feed</button>' +
      list +
      (user === "cara.lina" && state.day === 7 ? '<section class="content-card mt-6 text-center"><button class="button button-primary" type="button" data-action="finish-story">Fim da história</button></section>' : '');
  }

  
  function photoTagsOf(image) {
    return image && image.indexOf("foto_banheiro_festa") !== -1 ? ["linehour", "ceu.leste", "cara.lina"] : [];
  }

  
  function collectPhotos(filter) {
    const photos = [];
    days.slice(0, state.day).forEach(function(story, dayIndex) {
      story.posts.forEach(function(post) {
        if (!filter(post)) return;
        postImages(post).forEach(function(image) {
          photos.push({ day: dayIndex + 1, post: post, image: image });
        });
      });
    });
    return photos;
  }

  
  window.scrollPhotos = function(button, direction) {
    const track = button.parentElement.querySelector(".photo-track, .post-photo-track");
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    if (direction > 0 && track.scrollLeft >= maxScroll - 2) {
      track.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction < 0 && track.scrollLeft <= 2) {
      track.scrollTo({ left: maxScroll, behavior: "smooth" });
    } else {
      track.scrollBy({ left: direction * track.clientWidth, behavior: "smooth" });
    }
  };

  function photoGrid(photos) {
    const arrowClass = 'absolute top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-[var(--color-surface)] text-[var(--color-text)] shadow flex items-center justify-center text-xl leading-none';
    const figures = photos.map(function(entry) {
      const user = entry.post[0];
      const author = user === "mothlamp" ? state.name : user;
      return '<figure class="m-0 shrink-0 snap-start w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)]"><img class="w-full aspect-square object-contain rounded-[6px] bg-[var(--color-surface)]" src="' + escapeHtml(entry.image || entry.post[5]) + '" alt="Foto postada por ' + escapeHtml(author) + '" loading="lazy"><figcaption class="mt-1 text-xs text-[var(--color-muted)]">Dia ' + entry.day + ' · ' + escapeHtml(author) + '</figcaption></figure>';
    }).join("");
    return '<div class="relative mt-4">' +
      '<button type="button" aria-label="Foto anterior" class="' + arrowClass + ' left-1" onclick="scrollPhotos(this, -1)">‹</button>' +
      '<div class="photo-track flex gap-3 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">' + figures + '</div>' +
      '<button type="button" aria-label="Próxima foto" class="' + arrowClass + ' right-1" onclick="scrollPhotos(this, 1)">›</button>' +
      '</div>';
  }

  
  function renderPhotoSections(user) {
    const photos = collectPhotos(function(post) { return post[0] === user || photoTagsOf(post[5]).indexOf(user) !== -1; });
    const groupedPhotos = [];
    photos.forEach(function(photo) {
      const lastGroup = groupedPhotos[groupedPhotos.length - 1];
      if (lastGroup && lastGroup[0].post === photo.post) lastGroup.push(photo);
      else groupedPhotos.push([photo]);
    });
    const newestFirst = [].concat.apply([], groupedPhotos.reverse());
    return '<section class="content-card photo-section"><h2>Fotos</h2>' + (newestFirst.length ? photoGrid(newestFirst) : '<p>Nenhuma foto ainda.</p>') + '</section>';
  }

  function renderProfilePage() {
    if (viewedUser) return renderUserProfile(viewedUser);
    const ownPosts = [];
    days.slice(0, state.day).forEach(function(story, dayIndex) {
      story.posts.forEach(function(post) {
        if (post[0] === "mothlamp") ownPosts.push({ day: dayIndex + 1, post: post });
      });
    });

    
    const readerPosts = (state.profilePosts || []).map(function(entry) {
      return { day: entry.day, post: [state.name, "agora", entry.text, [], 0] };
    });
    ownPosts.unshift.apply(ownPosts, readerPosts);

    const likedPosts = [];
    state.liked.forEach(function(id) {
      const match = String(id).match(/^day-(\d+)-post-(\d+)$/);
      if (!match) return;
      const dayNumber = Number(match[1]);
      const story = days[dayNumber - 1];
      if (!story || dayNumber > state.day || !story.posts[Number(match[2])]) return;
      likedPosts.push({ day: dayNumber, post: story.posts[Number(match[2])] });
    });

    const shown = profileTab === "likes" ? likedPosts : ownPosts;
    const emptyMessage = profileTab === "likes"
      ? "Curta posts no feed e eles aparecerão aqui."
      : "As publicações deste blog aparecerão aqui conforme o feed avança.";
    const list = profileTab === "mural" ? renderWall() : shown.length
      ? '<div class="feed-list">' + shown.map(renderProfileCard).join("") + '</div>'
      : '<section class="empty-card"><h2>Nada por enquanto</h2><p>' + emptyMessage + '</p></section>';

    return '<section class="profile-hero">' +
      '<span class="avatar avatar-warm profile-avatar profile-color-4 profile-online-frame" aria-hidden="true">' + escapeHtml(state.name.charAt(0)) + '</span>' +
             '<div class="profile-identity"><h2>' + escapeHtml(state.name) + '</h2>' +
               (profileStatusEditing
          ? '<div class="profile-status profile-status-editor">' +
            '<input id="profile-status-input" type="text" maxlength="80" value="' + escapeHtml(state.profileStatus || "") + '" placeholder="Adicione um status..." aria-label="Status do perfil">' +
            '<button class="profile-status-save" type="button" data-action="save-profile-status">Salvar status</button>' +
            '</div>'
          : '<button class="profile-status profile-status-display" type="button" data-action="edit-profile-status" aria-label="Clique para editar seu status">' + escapeHtml(state.profileStatus || "Adicione um status...") + '</button>') +
        '</div>' +

      '</section>' +
      '<section class="content-card profile-about"><h2>Sobre mim</h2>' +
      (profileAboutEditing
        ? '<textarea id="profile-about-input" maxlength="300" aria-label="Sobre mim" style="width:100%;min-height:90px;font:inherit;color:inherit;background:transparent;border:1px solid currentColor;border-radius:var(--radius);padding:0.5rem;">' + escapeHtml(state.profileAbout || "") + '</textarea>' +
          '<button class="profile-status-save" type="button" data-action="save-profile-about">Salvar</button>'
        : '<p>' + escapeHtml(state.profileAbout || "Adicione uma descrição...") + '</p>' +
          '<button class="profile-status-save" type="button" data-action="edit-profile-about">Editar</button>') +
      '<p class="profile-stats">' + ownPosts.length + ' posts · ' + likedPosts.length + ' curtidas</p></section>' +
      '<nav class="profile-tabs" aria-label="Seções do perfil">' +
      '<button class="profile-tab' + (profileTab === "posts" ? ' is-active' : '') + '" type="button" data-action="profile-tab" data-tab="posts" aria-pressed="' + (profileTab === "posts") + '">Posts (' + ownPosts.length + ')</button>' +
      '<button class="profile-tab' + (profileTab === "likes" ? ' is-active' : '') + '" type="button" data-action="profile-tab" data-tab="likes" aria-pressed="' + (profileTab === "likes") + '">Curtidas (' + likedPosts.length + ')</button>' +
      '<button class="profile-tab' + (profileTab === "mural" ? ' is-active' : '') + '" type="button" data-action="profile-tab" data-tab="mural" aria-pressed="' + (profileTab === "mural") + '">Mural (' + (wallSeedMessages.length + state.wall.length) + ')</button>' +
      '</nav>' +
      list;
  }

    function renderUserWall() {
    const items = caraLinaWallMessages.map(function(message) {
      return '<article class="post">' +
        '<header class="post-head"><span class="avatar' + avatarClass(message.author) + '" aria-hidden="true">' + escapeHtml(message.author.charAt(0)) + '</span>' +
        '<div class="post-identity"><strong class="user-name">' + escapeHtml(message.author) + '</strong></div></header>' +
        '<p class="post-body">' + escapeHtml(message.text) + '</p></article>';
    }).join("");
    return '<section class="content-card"><h2>Mural</h2><div class="feed-list">' + items + '</div></section>';
  }

  function renderWall() {
     
     const all = wallSeedMessages.concat(state.wall);


    const form = '<section class="content-card wall-form">' +
      '<h2>Deixe um recado</h2>' +
      '<label class="field" for="wall-input"><span>Seu recado</span>' +
      '<textarea id="wall-input" class="draft-input" placeholder="Escreva um recado para ' + escapeHtml(state.name) + '..."></textarea></label>' +
      '<button class="button button-primary" type="button" data-action="wall-post">Publicar recado</button>' +
      '</section>';

    const items = all.length
      ? '<div class="feed-list">' + all.map(function(message) {
        return '<article class="post">' +
          '<header class="post-head"><span class="avatar' + avatarClass(message.author) + '" aria-hidden="true">' + escapeHtml(message.author.charAt(0)) + '</span>' +
          '<div class="post-identity"><strong class="user-name">' + escapeHtml(message.author) + '</strong>' +
          (message.day ? '<span class="post-day">Dia ' + message.day + '</span>' : '') + '</div></header>' +
          '<p class="post-body">' + escapeHtml(message.text) + '</p></article>';
      }).join("") + '</div>'
      : '<section class="empty-card"><h2>Mural vazio</h2><p>Os recados dos amigos aparecerão aqui.</p></section>';

    return form + items;
  }

  
  const SLOW_RATE = 0.25;
  const TIME_LOSS_KEY = "feed-dashboard-time-loss";
  let timeLoss = Number(localStorage.getItem(TIME_LOSS_KEY)) || 0;
  let slowSince = 0;

  function foldTimeLoss() {
    if (!slowSince) return;
    const real = Date.now();
    timeLoss += (real - slowSince) * (1 - SLOW_RATE);
    slowSince = real;
    localStorage.setItem(TIME_LOSS_KEY, String(timeLoss));
  }

  function setTimeSlow(on) {
    if (on && !slowSince) slowSince = Date.now();
    if (!on && slowSince) {
      foldTimeLoss();
      slowSince = 0;
    }
  }

  function gameNow() {
    if (state.finalClockAt) return state.finalClockAt;
    const real = Date.now();
    return real - timeLoss - (slowSince ? (real - slowSince) * (1 - SLOW_RATE) : 0);
  }

  function formatCountdown(milliseconds) {
    const seconds = Math.ceil(milliseconds / 1000);
    return String(Math.floor(seconds / 60)).padStart(2, "0") + ":" + String(seconds % 60).padStart(2, "0");
  }

  function updateClock() {
    setTimeSlow(state.page === "blog" && !state.finished && !state.finalClockAt);
    foldTimeLoss();
    const now = gameNow();
    if (!state.finished && state.nextAt && now >= state.nextAt) {
      const passed = Math.floor((now - state.nextAt) / lengthForDay(state.day)) + 1;
      advanceDay(passed);
      return;
    }
    const clock = simulatedTime(now);
    const remaining = state.finished ? "00:00" : formatCountdown(state.nextAt ? Math.max(0, state.nextAt - now) : lengthForDay(state.day));
    document.querySelector("#day-clock").textContent = clock;
    document.querySelector("#day-date").textContent = "Dia " + state.day + " de " + DAY_COUNT;
    document.querySelector("#profile-day").textContent = "Dia " + state.day + " · " + clock;
    document.querySelector("#mobile-time").textContent = "Dia " + state.day + " · " + clock;
    document.querySelector("#countdown").textContent = remaining;
    document.querySelector("#timer-copy").textContent = state.finished ? "O ciclo dos sete dias terminou." : state.finalClockAt ? "O tempo parou" : "O próximo dia começa em";
    document.querySelector("#refresh-button").disabled = state.finished || Boolean(state.finalClockAt);
    document.querySelector("#refresh-button").textContent = state.finished ? "Ciclo concluído" : state.finalClockAt ? "Tempo parado" : "Atualizar agora ↻";
    document.querySelector("#feed-status").textContent = state.finished ? "ciclo concluído" : "feed em sincronia";
    updateOnlineList();
    translatePage();
    saveState();
  }

  
  function updateOnlineList() {
    const card = document.querySelector(".online-card");
    if (!card) return;
    const nobody = state.day === 7;
    card.classList.toggle("online-card-empty", nobody);
    const people = card.querySelectorAll(".online-people li");
    let onlineCount = 0;
    people.forEach(function(person) {
      const name = person.querySelector("strong").textContent;
      const offline = (state.day === 5 || state.day === 6) && offlineAccountsFor(state.day).includes(name);
      person.classList.toggle("online-person-offline", offline);
      if (offline) person.setAttribute("aria-label", name + " — offline");
      else person.removeAttribute("aria-label");
      if (!offline) onlineCount++;
    });
    const count = card.querySelector(".online-count");
    if (count) count.lastChild.textContent = " " + (nobody ? 0 : onlineCount);
    const caption = card.querySelector(".online-caption");
    if (caption) caption.textContent = nobody ? "Ninguém está online agora" : "Pessoas acompanhando o feed · ilustrativo";
  }

  function showDayTransition(day, onComplete) {
    let screen = document.querySelector("#day-transition");
    if (!screen) {
      screen = document.createElement("section");
      screen.id = "day-transition";
      screen.setAttribute("aria-live", "assertive");
      screen.setAttribute("aria-atomic", "true");
      Object.assign(screen.style, {
        position: "fixed",
        zIndex: "35",
        inset: "0",
        display: "grid",
        placeItems: "center",
        background: "#5366a8",
        color: "var(--color-primary-contrast)",
        textAlign: "center",
        opacity: "0",
        transition: "opacity 1400ms ease"
      });
      screen.innerHTML = '<div style="padding:24px"><p style="margin:0 0 12px;color:rgba(248,249,255,.78);font-size:.75rem;font-weight:700;letter-spacing:.14em;text-transform:uppercase">Novo feed</p><h1 id="day-transition-title" style="margin:0;color:var(--color-primary-contrast);font-family:var(--font-heading);font-size:clamp(2.5rem,9vw,5rem);letter-spacing:-.06em">Capítulo ' + day + '</h1><p style="margin:12px 0 0;color:var(--color-primary-contrast)"></p></div>';
      document.body.appendChild(screen);
    }
    screen.style.background = "#5366a8";
    screen.hidden = false;
    screen.style.display = "grid";
    screen.style.pointerEvents = "auto";
    screen.querySelector("#day-transition-title").textContent = (state.language === "en" ? "Chapter " : "Capítulo ") + day;
    screen.querySelector("#day-transition-title").nextElementSibling.textContent = state.language === "en" ? "November " + (16 + day) : CHAPTER_DATES[day - 1] || "";
    translatePage();
    screen.hidden = false;
    window.requestAnimationFrame(function() {
      screen.style.opacity = "1";
    });
    window.setTimeout(function() {
      if (typeof onComplete === "function") onComplete();
      screen.style.opacity = "0";
      window.setTimeout(function() {
        screen.hidden = true;
        screen.style.display = "none";
        screen.style.pointerEvents = "none";
      }, 1400);
    }, 2400);
  }

  function finishJourney() {
    state.finished = true;
    state.nextAt = 0;
    saveState();
    showEndingScreen();
  }

  function advanceDay(amount) {
    if (state.finished || state.finalClockAt) return;
    if (state.day >= DAY_COUNT) {
      finishJourney();
      updateClock();
      return;
    }

    const previous = state.day;
    const steps = Math.max(1, Number(amount) || 1);
    state.day = Math.min(DAY_COUNT, state.day + steps);
    notifyMusicDay();
    state.nextAt = 0;
    saveState();

    if (state.day === previous) {
      state.nextAt = gameNow() + lengthForDay(state.day);
      updateClock();
      renderPage(state.page);
      return;
    }

    const app = document.querySelector("#app");
    app.classList.add("is-ending");
    showDayTransition(state.day, function() {
      state.nextAt = gameNow() + lengthForDay(state.day);
      updateClock();
      renderPage("dashboard");
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      app.classList.remove("is-ending");
      showToast("O feed mudou. Dia " + state.day + " de " + DAY_COUNT + ".");
    });
  }

  function updateCycleCopy() {
    const intro = document.querySelector(".login-intro");
    if (intro) intro.textContent = "Um lugar perdido no tempo, estranhos que não param de chegar e uma garota em buscas de respostas que só você pode encontrar. Você consegue encontrar Carolina antes do tempo acabar?";
    const note = document.querySelector(".timer-note");
    if (note) note.textContent = "A cada 2 minutos e 30 segundos reais, o relógio chega às 18:00, o feed atualiza e um novo ciclo começa em 10:00.";
    const endingIntro = document.querySelector(".ending-intro");
    if (endingIntro) endingIntro.textContent = "Você chegou ao fim dos sete dias desta história. Obrigada por acompanhar cada feed e fazer parte desta jornada.";
    const endingEyebrow = document.querySelector("#ending-screen .eyebrow");
    if (endingEyebrow) endingEyebrow.textContent = "FIM DOS SETE DIAS";
  }

  function startSession() {
    const username = document.querySelector("#username").value.trim();
    if (username) state.name = username;
    state.day = 1;
    notifyMusicDay();
    state.page = "dashboard";
    state.finished = false;
    state.finalClockAt = 0;
    state.caraChatOption = "";
    chatUsedOptions.length = 0;
    state.comments = {};
    state.liked = [];
    state.nextAt = gameNow() + lengthForDay(state.day);
    document.querySelector("#profile-name").textContent = state.name;
    document.querySelector("#rail-name").textContent = state.name;
    document.querySelector("#nav-blog-name").textContent = state.name;
    document.querySelector("#display-blog").textContent = state.name + " · dashboard";
    document.querySelector("#login").hidden = true;
    document.querySelector("#follower-screen").hidden = true;
    const app = document.querySelector("#app");
    app.hidden = false;
    app.classList.remove("is-ending");
    const ending = document.querySelector("#ending-screen");
    ending.hidden = true;
    ending.classList.remove("is-visible");
    ending.setAttribute("aria-hidden", "true");
    if (!state.finished && !state.nextAt) state.nextAt = gameNow() + lengthForDay(state.day);
    updateClock();
    renderPage(state.page);
    saveState();
    if (state.finished) showEndingScreen();
  }

     function showLogin() {
     document.documentElement.dataset.musicDay = 1;
     window.dispatchEvent(new CustomEvent("feed-day-change", { detail: { day: 1, restart: true } }));
          document.querySelector("#app").hidden = true;
     document.querySelector("#follower-screen").hidden = true;
     document.querySelector("#login").hidden = false;
  }

  function showEndingScreen() {
    const app = document.querySelector("#app");
    const ending = document.querySelector("#ending-screen");
    document.querySelector("#login").hidden = true;
    document.querySelector("#follower-screen").hidden = true;
    app.classList.add("is-ending");
    ending.hidden = false;
    ending.scrollTop = 0;
    ending.setAttribute("aria-hidden", "false");
    window.requestAnimationFrame(function() {
      if (state.finished) ending.classList.add("is-visible");
    });
    window.setTimeout(function() {
      if (state.finished) app.hidden = true;
    }, 700);
  }

  function resetJourney() {
    const app = document.querySelector("#app");
    const ending = document.querySelector("#ending-screen");

    
    slowSince = 0;
    timeLoss = 0;
    localStorage.removeItem(TIME_LOSS_KEY);
    state.day = 1;
    state.finished = false;
    state.finalClockAt = 0;
    state.nextAt = gameNow() + lengthForDay(state.day);
    state.caraChatOption = "";
    state.liked = [];
    state.comments = {};
    state.draft = "";
    state.wall = [];
    state.feedPosts = [];
    state.profilePosts = [];
    state.profileStatus = "";
    state.profileAbout = "lâmpadas, mariposas, cidade à noite.";
    state.page = "dashboard";

    viewedUser = null;
    profileTab = "posts";
    profileStatusEditing = false;
    profileAboutEditing = false;
    openChatId = null;
    chatUsedOptions.length = 0;
    chatOptionsOpen = false;
    activePostActions.clear();
    openComments.clear();
         openComments.add("day-2-post-2");
     openComments.add("day-2-post-3");
     notifyMusicDay(true);

    app.hidden = false;
    app.classList.remove("is-ending");
    ending.classList.remove("is-visible");
    ending.hidden = true;
    ending.setAttribute("aria-hidden", "true");
    document.querySelector("#about-panel").hidden = true;
    updateClock();
    renderPage("dashboard");
    saveState();
    showToast("A contagem dos sete dias recomeçou.");
  }

  function handleStageClick(event) {
    const button = event.target.closest("[data-action]");
    if (!button) return;
    const action = button.dataset.action;
    if (action === "open-chat") {
      openChatId = button.dataset.chat;
      renderPage(state.page);
    } else if (action === "toggle-options") {
      chatOptionsOpen = !chatOptionsOpen;
      renderPage(state.page);
    } else if (action === "send-option") {
      const option = CHAT_OPTIONS.find(function(item) {
        return item.id === button.dataset.option;
      });
      if (option && state.day === 1 && chatUsedOptions.length === 0) {
         chatUsedOptions.push(option.id);
         state.caraChatOption = option.id;
         saveState();
       }
      chatOptionsOpen = false;
      renderPage(state.page);
    } else if (action === "close-chat") {
      openChatId = null;
      chatOptionsOpen = false;
      renderPage(state.page);
    } else if (action === "like") {
      const article = button.closest("[data-post-index]");
      const id = article.dataset.commentTarget;
      state.liked = state.liked.includes(id) ? state.liked.filter(function(item) {
        return item !== id;
      }) : state.liked.concat(id);
      renderPage(state.page);
      showToast(state.liked.includes(id) ? "Post curtido." : "Curtida removida.");
    } else if (action === "comment-toggle") {
      const targetId = button.closest("[data-comment-target]").dataset.commentTarget;
      if (openComments.has(targetId)) openComments.delete(targetId);
      else openComments.add(targetId);
      renderPage(state.page);
      const input = document.querySelector('[data-comment-target="' + targetId + '"] .comment-input');
      if (input) input.focus();
    } else if (action === "comment-post") {
      const article = button.closest("[data-comment-target]");
      const input = article.querySelector(".comment-input");
      const text = input ? input.value.trim() : "";
      if (!text) {
        showToast("Escreva algo antes de comentar.");
        return;
      }
      const targetId = article.dataset.commentTarget;
      if (readerHasCommented(targetId)) {
        showToast(targetId === "day-7-post-8" ? "Este perfil foi excluído por violar as diretrizes. Seu comentário não foi publicado." : "Você já comentou neste post.");
        return;
      }
      if (text.length > COMMENT_LIMIT) {
        showToast("O comentário pode ter até 100 caracteres.");
        return;
      }
      
      let forcedText = text;
      if (targetId === "day-1-post-0") forcedText = "eu odeio essa música";
      if (targetId === "day-5-post-2") forcedText = "eu estou aqui, carol. pra onde você foi?";
      if (targetId === "day-7-post-8") forcedText = "eu ainda me lembro";
      state.comments = state.comments || {};
      state.comments[targetId] = (state.comments[targetId] || []).concat({
        author: state.name,
        text: forcedText,
        day: state.day,
        own: true
      });
      openComments.add(targetId);
      renderPage(state.page);
      if (targetId === "day-7-post-8") {
        showToast("Este perfil foi excluído por violar as diretrizes.");
      } else {
        showToast("Comentário publicado.");
      }
    } else if (action === "open-user") {
      viewedUser = button.dataset.user;
      if (state.day === 7 && viewedUser === "cara.lina" && !state.finalClockAt) {
        setTimeSlow(false);
        state.finalClockAt = gameNow();
        saveState();
        updateClock();
      }
      renderPage("blog");
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    } else if (action === "close-user-profile") {
      viewedUser = null;
      renderPage("dashboard");
    } else if (action === "finish-story" && state.day === 7 && viewedUser === "cara.lina") {
      finishJourney();
         } else if (action === "profile-tab") {
       const tab = button.dataset.tab;
       profileTab = tab === "likes" || tab === "mural" ? tab : "posts";
       renderPage("blog");
           } else if (action === "edit-profile-about") {
        profileAboutEditing = true;
        renderPage("blog");
        const aboutField = document.querySelector("#profile-about-input");
        if (aboutField) aboutField.focus();
      } else if (action === "save-profile-about") {
        const aboutField = document.querySelector("#profile-about-input");
        if (!aboutField) return;
        state.profileAbout = aboutField.value.trim();
        profileAboutEditing = false;
        saveState();
        renderPage("blog");
      } else if (action === "edit-profile-status") {
        profileStatusEditing = true;
        renderPage("blog");
        const field = document.querySelector("#profile-status-input");
        if (field) field.focus();
      } else if (action === "save-profile-status") {
        const field = document.querySelector("#profile-status-input");
        if (!field) return;
        state.profileStatus = field.value.trim();
        profileStatusEditing = false;
        saveState();
        renderPage("blog");
        showToast("Status atualizado.");
     } else if (action === "dashboard-post") {

      const field = document.querySelector("#dashboard-input");
      if (!field || !field.value.trim()) {
        showToast("Escreva algo antes de publicar.");
        return;
      }
      const newPost = { text: field.value.trim(), day: state.day };
      state.feedPosts = (state.feedPosts || []).concat(newPost);
      state.profilePosts = (state.profilePosts || []).concat(newPost);
      saveState();
      renderPage(state.page);
      showToast("Post publicado no feed.");
    } else if (action === "wall-post") {
      const field = document.querySelector("#wall-input");
      if (!field || !field.value.trim()) {
        showToast("Escreva algo antes de publicar.");
        return;
      }
      state.wall = state.wall.concat({
        author: "você",
        text: field.value.trim(),
        day: state.day
      });
      renderPage("blog");
      showToast("Recado publicado no mural.");
    } else if (action === "choose-avatar") {
      const dialog = document.querySelector("#avatar-dialog");
      applyProfileColor();
      if (dialog && !dialog.open) dialog.showModal();
    } else if (action === "home") {
      showLogin();
    } else if (action === "reset") {
      resetJourney();
    } else if (action === "share" || action === "reblog") {
      const article = button.closest("[data-post-index]");
      if (article) {
        const postId = article.dataset.commentTarget;
        activePostActions.add(postId + ":" + action);
      }
      button.classList.add("is-active");
      button.setAttribute("aria-pressed", "true");
      showToast(action === "share" ? "Compartilhamento de exemplo." : "Reblog de exemplo.");
    }
  }

  
  applyTheme();
  document.addEventListener("input", function(event) {
    const key = event.target.dataset && event.target.dataset.themeKey;
    if (!key) return;
    state.theme = Object.assign({}, state.theme, { [key]: event.target.value });
    applyTheme();
    saveState();
  });
  document.addEventListener("change", function(event) {
    if (event.target.id === "photo-input" && event.target.files[0]) readPhoto(event.target.files[0]);
  });
  document.addEventListener("click", function(event) {
    const pick = event.target.closest("[data-pick-color]");
    if (pick) {
      state.avatarColor = Number(pick.dataset.pickColor);
      saveState();
      renderPage(state.page);
      return;
    }
    if (event.target.closest("[data-theme-reset]")) {
      state.theme = {};
      applyTheme();
      saveState();
      renderPage(state.page);
      showToast("Cores restauradas.");
    } else if (event.target.closest("[data-photo-remove]")) {
      state.avatarPhoto = "";
      saveState();
      renderPage(state.page);
    }
  });
  updateCycleCopy();
  document.querySelector("#login-form").addEventListener("submit", function(event) {
    event.preventDefault();
    document.querySelector("#login").hidden = true;
    document.querySelector("#follower-screen").hidden = false;
    document.querySelector("#follow-back").focus();
  });
  document.querySelector("#follow-back").addEventListener("click", function() {
    startSession();
  });
  function changeLanguage(language) {
    state.language = language === "en" ? "en" : "pt";
    saveState();
    const loginLanguage = document.querySelector("#language-select");
    const settingsLanguage = document.querySelector("#settings-language");
    if (loginLanguage) loginLanguage.value = state.language;
    if (settingsLanguage) settingsLanguage.value = state.language;
    translatePage();
    renderPage(state.page);
  }
  document.querySelector("#language-select").addEventListener("change", function(event) {
    changeLanguage(event.target.value);
  });
  document.addEventListener("change", function(event) {
    if (event.target.matches("[data-language-choice]")) changeLanguage(event.target.value);
  });
  document.querySelectorAll("[data-page]").forEach(function(button) {
    button.addEventListener("click", function() {
      viewedUser = null;
      renderPage(button.dataset.page);
      if (button.dataset.page === "dashboard") {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      }
    });
  });
  document.querySelectorAll(".brand").forEach(function(brand) {
    brand.addEventListener("click", function(event) {
      event.preventDefault();
      viewedUser = null;
      renderPage("dashboard");
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    });
  });
  const rail = document.querySelector("#rail");
  const railToggle = document.querySelector("#rail-toggle");
  if (rail && railToggle) {
    railToggle.addEventListener("click", function() {
      const isOpen = rail.classList.toggle("is-open");
      railToggle.setAttribute("aria-expanded", String(isOpen));
    });
    document.addEventListener("keydown", function(event) {
      if (event.key === "Escape" && rail.classList.contains("is-open")) {
        rail.classList.remove("is-open");
        railToggle.setAttribute("aria-expanded", "false");
        railToggle.focus();
      }
    });
  }
  document.querySelector("#stage").addEventListener("click", handleStageClick);
  document.querySelectorAll("[data-avatar-color]").forEach(function(option) {
    option.addEventListener("click", function() {
      state.avatarColor = Number(option.dataset.avatarColor);
      applyProfileColor();
      saveState();
    });
  });
  const avatarDialog = document.querySelector("#avatar-dialog");
  const avatarDialogForm = avatarDialog.querySelector(".avatar-dialog-card");
  const avatarDialogClose = avatarDialog.querySelector(".avatar-dialog-close");
  const avatarDialogConfirm = avatarDialog.querySelector(".avatar-confirm");

  function closeAvatarDialog() {
    if (avatarDialog.open) avatarDialog.close();
  }

  const profileAvatarTrigger = document.querySelector(".profile-avatar-trigger");
  profileAvatarTrigger.addEventListener("click", function() {
    applyProfileColor();
    if (avatarDialog && !avatarDialog.open) avatarDialog.showModal();
  });

  avatarDialogForm.addEventListener("submit", function(event) {
    event.preventDefault();
    closeAvatarDialog();
  });
  avatarDialogClose.addEventListener("click", function(event) {
    event.preventDefault();
    closeAvatarDialog();
  });
  avatarDialogConfirm.addEventListener("click", function(event) {
    event.preventDefault();
    closeAvatarDialog();
  });
  document.querySelector("#refresh-button").addEventListener("click", function() {
    advanceDay(1);
  });
  document.querySelector("#exit-button").addEventListener("click", showLogin);
  document.querySelector("#mobile-exit").addEventListener("click", showLogin);
  document.querySelector("#about-button").addEventListener("click", function() {
    document.querySelector("#about-panel").hidden = false;
  });
  document.querySelector("#about-close").addEventListener("click", function() {
    document.querySelector("#about-panel").hidden = true;
    document.querySelector("#about-button").focus();
  });
  document.querySelector("#restart-button").addEventListener("click", function() {
    state.name = "mothlamp";
    state.theme = {};
    state.avatarColor = 1;
    state.avatarPhoto = "";
    document.querySelector("#username").value = state.name;
    applyTheme();
    resetJourney();
    applyProfileColor();
    showLogin();
  });

  if (state.name) document.querySelector("#username").value = state.name;
  document.querySelector("#language-select").value = state.language;
  translatePage();
  applyProfileColor();

  const loginScreen = document.querySelector("#login");
  const appScreen = document.querySelector("#app");
  const endingScreen = document.querySelector("#ending-screen");

  if (state.finished) {
    loginScreen.hidden = true;
    appScreen.hidden = true;
    showEndingScreen();
  } else {
    loginScreen.hidden = false;
    appScreen.hidden = true;
    endingScreen.hidden = true;
    endingScreen.classList.remove("is-visible");
    endingScreen.setAttribute("aria-hidden", "true");
  }

  window.setInterval(function() {
    if (!appScreen.hidden) updateClock();
  }, 1000);
})();
