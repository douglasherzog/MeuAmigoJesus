// PHASES - Definições de todas as fases do jogo Meu Amigo Jesus
// 28 fases cobrindo toda a vida de Jesus, da Anunciação a Pentecostes

const FASES = [
    {
        id: 'anunciacao', numero: 1, emoji: '👼', titulo: 'A ANUNCIAÇÃO',
        historia: 'O anjo Gabriel visitou Maria. Ele disse: "Não tenha medo! Você vai ser a mãe de Jesus!"',
        fala: 'Antes de eu nascer, Deus mandou um anjo falar com a minha mãe, Maria. Ela confiou em Deus. E disse: "Sim, eu quero!"',
        instrucao: 'Toque nos brilhos para levar o anjo até Maria!',
        cenario: 'anunciacao', interacao: 'sequencia',
        dados: { sequencia: ['brilho1', 'brilho2', 'brilho3'], seguidor: 'anjo-gabriel' },
        medalha: 'anunciacao',
        versiculo: 'Lucas 1:38 - "Eu sou a serva do Senhor!"',
        licao: 'Maria confiou em Deus. Eu também posso confiar!',
        oracao: 'Querido Deus, eu confio em você. Amém.',
        som: 'Alegria no céu!',
        revisao: [{"pergunta": "Quem visitou Maria?", "opcoes": [{"img": "anjo-gabriel", "texto": "O anjo"}, {"img": "pastor2", "texto": "Um pastor"}, {"img": "jumento", "texto": "Um jumentinho"}]}, {"pergunta": "O que Maria fez?", "opcoes": [{"img": "mary-kneeling", "texto": "Confiou em Deus"}, {"img": "cena-ferido", "texto": "Dormiu"}, {"img": "blind-man", "texto": "Foi embora"}]}],
        imagens: { fundo: 'assets/backgrounds/anunciacao-bg.webp', fundoHistoria: null, mapa: {
            'mary-kneeling': {src:'assets/personagens/mary-kneeling.svg',width:"120px",height:"120px",bottom:"4%",left:"6%",titulo:"Maria"},
            'anjo-gabriel': {src:'assets/personagens/anjo-gabriel.svg',width:"130px",height:"130px",top:"6%",right:"4%",titulo:"Anjo Gabriel"},
            'brilho1': {src:'assets/personagens/brilho1.svg',width:"70px",height:"70px",top:"14%",left:"56%",titulo:"Brilho 1"},
            'brilho2': {src:'assets/personagens/brilho2.svg',width:"70px",height:"70px",top:"36%",left:"40%",titulo:"Brilho 2"},
            'brilho3': {src:'assets/personagens/brilho3.svg',width:"70px",height:"70px",top:"30%",left:"20%",titulo:"Brilho 3"},
            'lily-flower': {src:'assets/personagens/lily-flower.svg',width:"70px",height:"70px",bottom:"4%",left:"46%",titulo:"Flor de lírio"}
        } }
    },
    {
        id: 'nascimento', numero: 2, emoji: '⭐', titulo: 'JESUS NASCE',
        historia: 'Jesus nasceu em Belém. Ele dormiu numa manjedoura, a caminha dos animais. Uma estrela brilhou no céu!',
        fala: 'Eu nasci num lugar bem simples. Mas lá tinha muito amor! O amor é o maior tesouro, meu amigo.',
        instrucao: 'Leve a estrela até o menino Jesus!',
        cenario: 'nascimento', interacao: 'arrastar',
        dados: { alvos: ['star-bethlehem'], destino: 'baby-jesus' },
        medalha: 'amigo_jesus',
        versiculo: 'Lucas 2:7 - "Ela o enrolou em panos e o colocou numa manjedoura."',
        licao: 'Jesus nasceu bem simples. O amor é o maior tesouro!',
        oracao: 'Obrigado, Jesus, por nascer por mim. Amém.',
        som: 'Brilha, brilha, estrelinha!',
        revisao: [{"pergunta": "Onde Jesus dormiu?", "opcoes": [{"img": "baby-jesus", "texto": "Na manjedoura"}, {"img": "boat", "texto": "No barco"}, {"img": "tree", "texto": "Na árvore"}]}, {"pergunta": "O que brilhou no céu?", "opcoes": [{"img": "star-bethlehem", "texto": "Uma estrela"}, {"img": "fogo1", "texto": "Um fogo"}, {"img": "dove", "texto": "Uma pomba"}]}],
        imagens: { fundo: 'assets/backgrounds/nascimento-bg.webp', fundoHistoria: null, mapa: {
            'star-bethlehem': {src:'assets/personagens/star-bethlehem.svg',width:"100px",height:"100px",top:"6%",left:"6%",titulo:"Estrela de Belém"},
            'angel': {src:'assets/personagens/angel.svg',width:"110px",height:"110px",top:"6%",right:"24%",titulo:"Anjo"},
            'baby-jesus': {src:'assets/personagens/baby-manger.svg',width:"110px",height:"110px",bottom:"4%",left:"40%",titulo:"Menino Jesus"},
            'mary-jose': {src:'assets/personagens/mary-jose.svg',width:"150px",height:"150px",bottom:"2%",right:"4%",titulo:"Maria e José"}
        } }
    },
    {
        id: 'pastores', numero: 3, emoji: '🐑', titulo: 'OS PASTORES',
        historia: 'Os anjos cantaram para os pastores: "Nasceu o Salvador!" E os pastores correram para ver Jesus.',
        fala: 'Os pastores cuidavam das ovelhas. Eles foram os primeiros a me visitar! Deus ama as pessoas simples.',
        instrucao: 'Encontre os 3 pastores!',
        cenario: 'pastores', interacao: 'encontrar',
        dados: { alvos: ['pastor1', 'pastor2', 'pastor3'], total: 3 },
        medalha: 'pastores',
        versiculo: 'Lucas 2:16 - "Foram apressadamente e encontraram Maria, José e o menino."',
        licao: 'Deus ama todo mundo!',
        oracao: 'Papai do Céu, me dá um coração simples. Amém.',
        som: 'Glória a Deus!',
        revisao: [{"pergunta": "Quem foi visitar o bebê Jesus?", "opcoes": [{"img": "pastor1", "texto": "Os pastores"}, {"img": "cena-sacerdote", "texto": "Um sacerdote"}, {"img": "p2", "texto": "Um pescador"}]}, {"pergunta": "Quem cantou para os pastores?", "opcoes": [{"img": "angel", "texto": "Os anjos"}, {"img": "disciples-scared", "texto": "Os pescadores"}, {"img": "teachers", "texto": "Os mestres"}]}],
        imagens: { fundo: 'assets/backgrounds/pastores-bg.webp', fundoHistoria: null, mapa: {
            'pastor1': {src:'assets/personagens/pastor1.svg',width:"100px",height:"100px",top:"35%",left:"15%",titulo:"Pastor 1"},
            'pastor2': {src:'assets/personagens/pastor2.svg',width:"100px",height:"100px",top:"40%",right:"20%",titulo:"Pastor 2"},
            'pastor3': {src:'assets/personagens/pastor3.svg',width:"100px",height:"100px",top:"30%",left:"50%",titulo:"Pastor 3"},
            'ovelha1': {src:'assets/personagens/ovelha.svg',width:"70px",height:"70px",bottom:"3%",left:"6%",titulo:"Ovelha"},
            'ovelha2': {src:'assets/personagens/ovelha.svg',width:"60px",height:"60px",bottom:"6%",left:"38%",titulo:"Ovelha"},
            'ovelha3': {src:'assets/personagens/ovelha.svg',width:"70px",height:"70px",bottom:"2%",right:"8%",titulo:"Ovelha"}
        } }
    },
    {
        id: 'reismagos', numero: 4, emoji: '👑', titulo: 'OS REIS MAGOS',
        historia: 'Os reis magos seguiram uma estrela, por muitos dias. Eles trouxeram presentes para Jesus.',
        fala: 'Os reis magos me trouxeram presentes. Sabe qual é o presente que eu mais gosto? O seu coração!',
        instrucao: 'Toque nas estrelas para guiar os reis magos!',
        cenario: 'reismagos', interacao: 'sequencia',
        dados: { sequencia: ['estrela1', 'estrela2', 'estrela3', 'estrela4'], seguidor: 'reis-magos', soX: true },
        medalha: 'reismagos',
        versiculo: 'Mateus 2:11 - "Abriram seus tesouros e lhe ofereceram presentes."',
        licao: 'O melhor presente para Jesus é o meu coração!',
        oracao: 'Jesus, eu dou o meu coração para você. Amém.',
        som: 'Vamos seguir a estrela!',
        revisao: [{"pergunta": "O que os reis magos seguiram?", "opcoes": [{"img": "big-star", "texto": "Uma estrela"}, {"img": "dove", "texto": "Uma pomba"}, {"img": "boat", "texto": "Um barco"}]}, {"pergunta": "Qual é o melhor presente para Jesus?", "opcoes": [{"img": "love-heart", "texto": "O meu coração"}, {"img": "stone", "texto": "Uma pedra"}, {"img": "mud", "texto": "Barro"}]}],
        imagens: { fundo: 'assets/backgrounds/reismagos-bg.webp', fundoHistoria: null, mapa: {
            'reis-magos': {src:'assets/personagens/reis-magos.svg',width:"140px",height:"140px",bottom:"2%",left:"1%",titulo:"Reis magos"},
            'estrela1': {src:'assets/personagens/estrela1.svg',width:"70px",height:"70px",top:"10%",left:"18%",titulo:"Estrela 1"},
            'estrela2': {src:'assets/personagens/estrela2.svg',width:"70px",height:"70px",top:"22%",left:"38%",titulo:"Estrela 2"},
            'estrela3': {src:'assets/personagens/estrela3.svg',width:"70px",height:"70px",top:"10%",left:"56%",titulo:"Estrela 3"},
            'estrela4': {src:'assets/personagens/estrela4.svg',width:"70px",height:"70px",top:"22%",left:"72%",titulo:"Estrela 4"},
            'baby-manger': {src:'assets/personagens/baby-manger.svg',width:"100px",height:"100px",bottom:"3%",right:"2%",titulo:"Menino Jesus"}
        } }
    },
    {
        id: 'templosimeao', numero: 5, emoji: '🏛️', titulo: 'SIMEÃO NO TEMPLO',
        historia: 'Maria e José levaram o bebê Jesus ao templo. O velhinho Simeão pegou Jesus no colo e ficou muito feliz!',
        fala: 'Simeão esperou a vida toda para me ver. Quando me pegou no colo, ele chorou de alegria! Vale a pena esperar em Deus.',
        instrucao: 'Leve o bebê Jesus até o colo de Simeão!',
        cenario: 'templo', interacao: 'arrastar',
        dados: { alvos: ['baby-in-arms'], destino: 'simeao-old' },
        medalha: 'simeao',
        versiculo: 'Lucas 2:30 - "Meus olhos viram a tua salvação!"',
        licao: 'Vale a pena esperar em Deus!',
        oracao: 'Deus, me ensina a esperar com paciência. Amém.',
        som: 'Eu vi o Salvador!',
        revisao: [{"pergunta": "Quem pegou o bebê Jesus no colo?", "opcoes": [{"img": "simeao-old", "texto": "Simeão"}, {"img": "zaqueu", "texto": "Zaqueu"}, {"img": "farmer", "texto": "O semeador"}]}, {"pergunta": "Como Simeão ficou?", "opcoes": [{"img": "c1", "texto": "Muito feliz"}, {"img": "cena-ferido", "texto": "Com sono"}, {"img": "disciples-scared", "texto": "Com medo"}]}],
        imagens: { fundo: 'assets/backgrounds/templosimeao-bg.webp', fundoHistoria: null, mapa: {
            'mary-jose-temple': {src:'assets/personagens/mary-jose-temple.svg',width:"150px",height:"150px",bottom:"2%",left:"2%",titulo:"Maria e José"},
            'baby-in-arms': {src:'assets/personagens/baby-in-arms.svg',width:"90px",height:"90px",bottom:"18%",left:"6%",titulo:"Bebê Jesus"},
            'simeao-old': {src:'assets/personagens/simeao-old.svg',width:"140px",height:"140px",bottom:"2%",right:"6%",titulo:"Simeão"}
        } }
    },
    {
        id: 'templo12', numero: 6, emoji: '📖', titulo: 'JESUS AOS 12 ANOS',
        historia: 'Quando tinha 12 anos, Jesus ficou no templo conversando com os mestres. Todos ficaram admirados!',
        fala: 'Eu gostava muito de aprender sobre o meu Pai, Deus. Você também pode aprender sobre Ele!',
        instrucao: 'Maria e José procuram Jesus. Encontre Jesus!',
        cenario: 'templo12', interacao: 'encontrar',
        dados: { alvos: ['jesus-boy'], total: 1 },
        medalha: 'sabedoria',
        versiculo: 'Lucas 2:49 - "Não sabiam que eu devia estar na casa de meu Pai?"',
        licao: 'Aprender sobre Deus é muito bom!',
        oracao: 'Jesus, eu quero aprender sobre você. Amém.',
        som: 'Eu amo aprender!',
        revisao: [{"pergunta": "Com quem Jesus conversou no templo?", "opcoes": [{"img": "teachers", "texto": "Com os mestres"}, {"img": "pastor1", "texto": "Com os pastores"}, {"img": "p1", "texto": "Com os pescadores"}]}, {"pergunta": "O que Jesus gostava de aprender?", "opcoes": [{"img": "scroll", "texto": "Sobre Deus"}, {"img": "boat", "texto": "A pescar"}, {"img": "basket", "texto": "A cozinhar"}]}],
        imagens: { fundo: 'assets/backgrounds/templo12-bg.webp', fundoHistoria: null, mapa: {
            'mary-jose-temple': {src:'assets/personagens/mary-jose-temple.svg',width:"140px",height:"140px",bottom:"2%",left:"2%",titulo:"Maria e José"},
            'teachers': {src:'assets/personagens/teachers.svg',width:"140px",height:"140px",bottom:"2%",left:"38%",titulo:"Mestres"},
            'scroll': {src:'assets/personagens/scroll.svg',width:"60px",height:"60px",bottom:"4%",left:"30%",titulo:"Pergaminho"},
            'jesus-boy': {src:'assets/personagens/jesus-boy.svg',width:"110px",height:"110px",bottom:"6%",right:"6%",titulo:"Menino Jesus"}
        } }
    },
    {
        id: 'batismo', numero: 7, emoji: '💧', titulo: 'O BATISMO',
        historia: 'João batizou Jesus no rio. Uma pomba desceu do céu. E Deus disse: "Este é o meu Filho amado!"',
        fala: 'João me batizou no rio Jordão. O Espírito Santo veio como uma pomba. E o meu Pai disse que me ama!',
        instrucao: 'Leve a pomba até Jesus!',
        cenario: 'batismo', interacao: 'arrastar',
        dados: { alvos: ['dove'], destino: 'jesus-river' },
        medalha: 'batismo',
        versiculo: 'Mateus 3:17 - "Este é o meu Filho amado em quem me alegro!"',
        licao: 'Deus ama Jesus. E Deus ama você também!',
        oracao: 'Papai do Céu, obrigado porque você me ama. Amém.',
        som: 'Este é o meu Filho amado!',
        revisao: [{"pergunta": "Onde Jesus foi batizado?", "opcoes": [{"img": "jesus-river", "texto": "No rio"}, {"img": "tree", "texto": "Na árvore"}, {"img": "stable", "texto": "No estábulo"}]}, {"pergunta": "Que bichinho desceu do céu?", "opcoes": [{"img": "dove", "texto": "A pomba"}, {"img": "fruto6", "texto": "Uma banana"}, {"img": "jumento", "texto": "O jumentinho"}]}],
        imagens: { fundo: 'assets/backgrounds/batismo-bg.webp', fundoHistoria: null, mapa: {
            'dove': {src:'assets/personagens/dove.svg',width:"90px",height:"90px",top:"4%",left:"8%",titulo:"Pomba"},
            'jesus-river': {src:'assets/personagens/jesus-river.svg',width:"140px",height:"140px",bottom:"2%",left:"40%",titulo:"Jesus no rio"},
            'joao-batista': {src:'assets/personagens/joao-batista.svg',width:"130px",height:"130px",bottom:"2%",right:"6%",titulo:"João Batista"}
        } }
    },
    {
        id: 'deserto', numero: 8, emoji: '🪨', titulo: 'A TENTAÇÃO',
        historia: 'Jesus ficou muitos dias no deserto, sem comer. Ele teve fome. Mas escolheu obedecer a Deus.',
        fala: 'No deserto, eu tive muita fome. Mas eu escolhi a Palavra de Deus. Ela alimenta o coração!',
        instrucao: 'O que Jesus escolheu: o pão ou a Palavra de Deus?',
        cenario: 'deserto', interacao: 'escolher',
        dados: { certo: 'bible', errados: ['food-temptation'], dica: 'Jesus escolheu a Palavra de Deus! Tente de novo!' },
        medalha: 'obediente',
        versiculo: 'Mateus 4:4 - "Não só de pão viverá o homem, mas de toda palavra de Deus."',
        licao: 'Eu escolho obedecer a Deus!',
        oracao: 'Deus, me ajuda a escolher o que é certo. Amém.',
        som: 'Eu escolho Deus!',
        revisao: [{"pergunta": "O que Jesus escolheu?", "opcoes": [{"img": "bible", "texto": "A Palavra de Deus"}, {"img": "food-temptation", "texto": "O pão"}, {"img": "basket", "texto": "O cesto"}]}, {"pergunta": "Onde Jesus ficou com fome?", "opcoes": [{"img": "jesus-in-desert", "texto": "No deserto"}, {"img": "boat", "texto": "No barco"}, {"img": "wedding-table", "texto": "Na festa"}]}],
        imagens: { fundo: 'assets/backgrounds/deserto-bg.webp', fundoHistoria: null, mapa: {
            'jesus-in-desert': {src:'assets/personagens/jesus-in-desert.svg',width:"140px",height:"140px",bottom:"2%",left:"40%",titulo:"Jesus no deserto"},
            'food-temptation': {src:'assets/personagens/food-temptation.svg',width:"100px",height:"100px",top:"18%",left:"8%",titulo:"Pão"},
            'bible': {src:'assets/personagens/bible.svg',width:"110px",height:"110px",top:"14%",right:"8%",titulo:"Palavra de Deus"}
        } }
    },
    {
        id: 'discipulos', numero: 9, emoji: '🎣', titulo: 'PESCADORES DE HOMENS',
        historia: 'Jesus chamou quatro pescadores: Pedro, André, Tiago e João. Ele disse: "Venham comigo!"',
        fala: 'Eu chamei os pescadores, e eles vieram comigo! Eu chamo você também. Você é meu amigo!',
        instrucao: 'Toque nos pescadores para eles seguirem Jesus!',
        cenario: 'pescadores', interacao: 'clicar-multi',
        dados: { alvos: ['p1', 'p2', 'p3', 'p4'], juntarEm: 'jesus-chama' },
        medalha: 'discipulo',
        versiculo: 'Mateus 4:19 - "Sigam-me, e eu os farei pescadores de homens."',
        licao: 'Jesus me chama para ser amigo dele!',
        oracao: 'Jesus, eu quero seguir você. Amém.',
        som: 'Vamos seguir Jesus!',
        revisao: [{"pergunta": "Quem Jesus chamou para seguir com ele?", "opcoes": [{"img": "p1", "texto": "Os pescadores"}, {"img": "cena-sacerdote", "texto": "Os sacerdotes"}, {"img": "pastor2", "texto": "Os pastores"}]}, {"pergunta": "Onde os pescadores trabalhavam?", "opcoes": [{"img": "boat", "texto": "No barco"}, {"img": "tree", "texto": "Na árvore"}, {"img": "stable", "texto": "No estábulo"}]}],
        imagens: { fundo: 'assets/backgrounds/discipulos-bg.webp', fundoHistoria: null, mapa: {
            'jesus-chama': {src:'assets/personagens/jesus-chama.svg',width:"130px",height:"130px",bottom:"2%",left:"3%",titulo:"Jesus"},
            'p1': {src:'assets/personagens/p1.svg',width:"100px",height:"100px",bottom:"4%",left:"36%",titulo:"Pedro"},
            'p2': {src:'assets/personagens/p2.svg',width:"100px",height:"100px",bottom:"40%",left:"52%",titulo:"André"},
            'p3': {src:'assets/personagens/p3.svg',width:"100px",height:"100px",bottom:"4%",left:"66%",titulo:"Tiago"},
            'p4': {src:'assets/personagens/p4.svg',width:"100px",height:"100px",bottom:"40%",right:"3%",titulo:"João"}
        } }
    },
    {
        id: 'cana', numero: 10, emoji: '💧', titulo: 'BODAS DE CANÁ',
        historia: 'Numa festa de casamento, acabou o vinho. Jesus pediu água nas jarras. E a água virou vinho!',
        fala: 'A minha mãe Maria me pediu ajuda. E eu fiz o meu primeiro milagre! Deus cuida até das coisas pequenas.',
        instrucao: 'Leve as jarras até Jesus!',
        cenario: 'cana', interacao: 'arrastar',
        dados: { alvos: ['jarra1', 'jarra2', 'jarra3'], destino: 'jesus-cana', virar: { jarra1: 'jarra-vinho', jarra2: 'jarra-vinho', jarra3: 'jarra-vinho' } },
        medalha: 'milagre_cana',
        versiculo: 'João 2:11 - "Revelou assim sua glória, e os discípulos creram nele."',
        licao: 'Jesus cuida de tudo, até das coisas pequenas!',
        oracao: 'Jesus, obrigado porque você cuida de mim. Amém.',
        som: 'Jesus faz milagres!',
        revisao: [{"pergunta": "O que tinha nas jarras?", "opcoes": [{"img": "jarra1", "texto": "Água"}, {"img": "basket", "texto": "Pão"}, {"img": "fruto1", "texto": "Maçã"}]}, {"pergunta": "A água virou o quê?", "opcoes": [{"img": "last-wine", "texto": "Vinho"}, {"img": "stone", "texto": "Pedra"}, {"img": "mud", "texto": "Barro"}]}],
        imagens: { fundo: 'assets/backgrounds/cana-bg.webp', fundoHistoria: null, mapa: {
            'jarra1': {src:'assets/personagens/jarra1.svg',width:"80px",height:"100px",top:"25%",left:"20%",titulo:"Jarra 1"},
            'jarra2': {src:'assets/personagens/jarra2.svg',width:"80px",height:"100px",top:"30%",left:"35%",titulo:"Jarra 2"},
            'jarra3': {src:'assets/personagens/jarra3.svg',width:"80px",height:"100px",top:"25%",left:"50%",titulo:"Jarra 3"},
            'jesus-cana': {src:'assets/personagens/jesus-cana.svg',width:"120px",height:"120px",bottom:"15%",right:"15%",titulo:"Jesus em Caná"}
        } }
    },
    {
        id: 'bemaventurancas', numero: 11, emoji: '😊', titulo: 'AS BEM-AVENTURANÇAS',
        historia: 'Jesus subiu num monte e ensinou o povo. Ele disse: "Felizes os humildes! Felizes os que fazem a paz!"',
        fala: 'Eu ensinei o povo no monte. Feliz é quem ama a Deus e ama as pessoas. Feliz é quem faz a paz!',
        instrucao: 'Toque nas crianças tristes para levar alegria!',
        cenario: 'monte', interacao: 'clicar-multi',
        dados: { alvos: ['c1', 'c2', 'c3'], virar: { c1: 'c1', c2: 'c2', c3: 'c3' } },
        medalha: 'abençoada',
        versiculo: 'Mateus 5:3 - "Felizes os humildes em espírito, porque deles é o Reino dos céus."',
        licao: 'Quem ama a Deus e ama as pessoas é feliz!',
        oracao: 'Jesus, me dá um coração bondoso. Amém.',
        som: 'Eu sou feliz com Jesus!',
        revisao: [{"pergunta": "Onde Jesus ensinou o povo?", "opcoes": [{"img": "jesus-on-mountain", "texto": "No monte"}, {"img": "boat", "texto": "No barco"}, {"img": "tree", "texto": "Na árvore"}]}, {"pergunta": "Quem é feliz?", "opcoes": [{"img": "c2", "texto": "Quem ama as pessoas"}, {"img": "disciples-scared", "texto": "Quem tem medo"}, {"img": "cena-sacerdote", "texto": "Quem não ajuda"}]}],
        imagens: { fundo: 'assets/backgrounds/bemaventurancas-bg.webp', fundoHistoria: null, mapa: {
            'jesus-on-mountain': {src:'assets/personagens/jesus-on-mountain.svg',width:"140px",height:"140px",bottom:"2%",left:"40%",titulo:"Jesus no monte"},
            'c1': {src:'assets/personagens/c1-triste.svg',width:"100px",height:"100px",bottom:"4%",left:"6%",titulo:"Criança"},
            'c2': {src:'assets/personagens/c2-triste.svg',width:"100px",height:"100px",bottom:"36%",left:"22%",titulo:"Criança"},
            'c3': {src:'assets/personagens/c3-triste.svg',width:"100px",height:"100px",bottom:"4%",right:"8%",titulo:"Criança"}
        } }
    },
    {
        id: 'curaciego', numero: 12, emoji: '👁️', titulo: 'JESUS CURA O CEGO',
        historia: 'Um homem não conseguia enxergar. Jesus passou lama nos olhos dele. E ele começou a ver!',
        fala: 'Aquele homem nunca tinha visto nada. Eu curei os olhos dele com muito amor! Que alegria!',
        instrucao: 'Toque 3 vezes no homem para Jesus curar!',
        cenario: 'curaciego', interacao: 'repetir',
        dados: { alvo: 'blind-man', vezes: 3, virar: { 'blind-man': 'blind-man-curado' } },
        medalha: 'milagre',
        versiculo: 'João 9:11 - "Fui, lavei-me e agora vejo!"',
        licao: 'Jesus cuida de quem está doente!',
        oracao: 'Jesus, cuida de quem está doentinho. Amém.',
        som: 'Agora eu vejo!',
        revisao: [{"pergunta": "O que o homem não conseguia fazer?", "opcoes": [{"img": "blind-man", "texto": "Enxergar"}, {"img": "cena-ferido", "texto": "Dormir"}, {"img": "p1", "texto": "Pescar"}]}, {"pergunta": "O que Jesus passou nos olhos dele?", "opcoes": [{"img": "mud", "texto": "Lama"}, {"img": "jarra1", "texto": "Água"}, {"img": "fruto5", "texto": "Morango"}]}],
        imagens: { fundo: 'assets/backgrounds/curaciego-bg.webp', fundoHistoria: null, mapa: {
            'jesus-healer': {src:'assets/personagens/jesus-healer.svg',width:"140px",height:"140px",bottom:"2%",left:"10%",titulo:"Jesus"},
            'blind-man': {src:'assets/personagens/blind-man.svg',width:"140px",height:"140px",bottom:"2%",left:"50%",titulo:"Homem cego"},
            'mud': {src:'assets/personagens/mud.svg',width:"60px",height:"60px",bottom:"4%",left:"36%",titulo:"Lama"},
            'healed-eyes': {src:'assets/personagens/healed-eyes.svg',width:"90px",height:"90px",top:"6%",right:"8%",titulo:"Olhos curados",depois:true}
        } }
    },
    {
        id: 'paes', numero: 13, emoji: '🍞', titulo: 'MULTIPLICAÇÃO DOS PÃES',
        historia: 'Muita gente estava com fome. Um menino tinha 5 pães e 2 peixinhos. Jesus repartiu, e deu para todo mundo!',
        fala: 'Eu agradeci a Deus pelos pães e pelos peixes. Todo mundo comeu, e ainda sobrou! Quando a gente reparte, Deus multiplica.',
        instrucao: 'Toque no cesto para repartir a comida!',
        cenario: 'paes', interacao: 'repetir',
        dados: { alvo: 'basket', vezes: 5, contar: true, efeito: 'voar', voarImg: 'pao-peixe', voarPara: ['multidao1', 'multidao2'] },
        medalha: 'compaixao',
        versiculo: 'João 6:11 - "Então Jesus tomou os pães e os distribuiu."',
        licao: 'Quando eu reparto, Deus multiplica!',
        oracao: 'Deus, me ensina a repartir. Amém.',
        som: 'Obrigado, Jesus!',
        revisao: [{"pergunta": "O que Jesus repartiu?", "opcoes": [{"img": "food-items", "texto": "Pães e peixes"}, {"img": "fruto3", "texto": "Laranjas"}, {"img": "fruto2", "texto": "Uvas"}]}, {"pergunta": "Quantos pães o menino tinha?", "opcoes": [{"img": "basket", "texto": "Cinco"}, {"img": "last-bread", "texto": "Um"}, {"img": "food-items", "texto": "Cem"}]}],
        imagens: { fundo: 'assets/backgrounds/paes-bg.webp', fundoHistoria: null, mapa: {
            'jesus-bread': {src:'assets/personagens/jesus-bread.svg',width:"130px",height:"130px",bottom:"2%",left:"2%",titulo:"Jesus"},
            'basket': {src:'assets/personagens/basket.svg',width:"110px",height:"110px",bottom:"4%",left:"30%",titulo:"Cesto"},
            'multidao1': {src:'assets/personagens/multidao.svg',width:"150px",height:"150px",bottom:"2%",left:"52%",titulo:"Povo"},
            'multidao2': {src:'assets/personagens/multidao.svg',width:"130px",height:"130px",top:"8%",right:"4%",titulo:"Povo"}
        } }
    },
    {
        id: 'aguas', numero: 14, emoji: '🌊', titulo: 'JESUS ANDA SOBRE A ÁGUA',
        historia: 'Os amigos de Jesus estavam no barco, com medo da tempestade. Jesus veio andando sobre a água!',
        fala: 'Eu disse aos meus amigos: "Coragem! Sou eu. Não tenham medo!" Quando eu estou junto, não precisa ter medo.',
        instrucao: 'Toque nas ondas para acalmar o mar!',
        cenario: 'aguas', interacao: 'clicar-multi',
        dados: { alvos: ['onda1', 'onda2', 'onda3', 'onda4'], virar: { onda1: 'onda-calma', onda2: 'onda-calma', onda3: 'onda-calma', onda4: 'onda-calma' } },
        medalha: 'fe',
        versiculo: 'Mateus 14:27 - "Tenham coragem! Sou eu. Não tenham medo!"',
        licao: 'Com Jesus, eu não preciso ter medo!',
        oracao: 'Jesus, quando eu tiver medo, fica comigo. Amém.',
        som: 'Coragem! Jesus está aqui!',
        revisao: [{"pergunta": "Onde Jesus andou?", "opcoes": [{"img": "jesus-walking", "texto": "Sobre a água"}, {"img": "tree", "texto": "Na árvore"}, {"img": "stable", "texto": "No estábulo"}]}, {"pergunta": "O que Jesus disse aos amigos?", "opcoes": [{"img": "jesus-healer", "texto": "Não tenham medo!"}, {"img": "disciples-scared", "texto": "Corram!"}, {"img": "cena-ferido", "texto": "Vão dormir!"}]}],
        imagens: { fundo: 'assets/backgrounds/aguas-bg.webp', fundoHistoria: null, mapa: {
            'boat-storm': {src:'assets/personagens/boat-storm.svg',width:"150px",height:"150px",top:"6%",left:"6%",titulo:"Barco"},
            'jesus-walking': {src:'assets/personagens/jesus-walking.svg',width:"130px",height:"130px",bottom:"6%",left:"40%",titulo:"Jesus"},
            'onda1': {src:'assets/personagens/onda.svg',width:"90px",height:"90px",bottom:"2%",left:"2%",titulo:"Onda"},
            'onda2': {src:'assets/personagens/onda.svg',width:"90px",height:"90px",bottom:"30%",left:"24%",titulo:"Onda"},
            'onda3': {src:'assets/personagens/onda.svg',width:"90px",height:"90px",bottom:"2%",right:"18%",titulo:"Onda"},
            'onda4': {src:'assets/personagens/onda.svg',width:"90px",height:"90px",top:"12%",right:"4%",titulo:"Onda"}
        } }
    },
    {
        id: 'semeador', numero: 15, emoji: '🌱', titulo: 'A PARÁBOLA DO SEMEADOR',
        historia: 'Jesus contou uma história. Um homem plantou sementes. As que caíram na terra boa cresceram muito!',
        fala: 'A Palavra de Deus é como uma semente. Quando a gente escuta e obedece, ela cresce no coração!',
        instrucao: 'Leve as sementes para a terra boa!',
        cenario: 'semeador', interacao: 'arrastar',
        dados: { alvos: ['semente1', 'semente2', 'semente3'], destino: 'boa-terra', virar: { semente1: 'broto', semente2: 'broto', semente3: 'broto' } },
        medalha: 'semeador',
        versiculo: 'Mateus 13:23 - "A semente em boa terra são os que ouvem e compreendem."',
        licao: 'Eu escuto a Palavra de Deus, e ela cresce em mim!',
        oracao: 'Jesus, faz a sua Palavra crescer no meu coração. Amém.',
        som: 'A semente cresceu!',
        revisao: [{"pergunta": "O que o homem plantou?", "opcoes": [{"img": "semente1", "texto": "Sementes"}, {"img": "stone", "texto": "Pedras"}, {"img": "jarra2", "texto": "Jarras"}]}, {"pergunta": "Onde a semente cresceu?", "opcoes": [{"img": "boa-terra", "texto": "Na terra boa"}, {"img": "stone", "texto": "Na pedra"}, {"img": "boat", "texto": "No barco"}]}],
        imagens: { fundo: 'assets/backgrounds/semeador-bg.webp', fundoHistoria: null, mapa: {
            'semente1': {src:'assets/personagens/semente1.svg',width:"70px",height:"70px",top:"8%",left:"8%",titulo:"Semente 1"},
            'semente2': {src:'assets/personagens/semente2.svg',width:"70px",height:"70px",top:"8%",left:"36%",titulo:"Semente 2"},
            'semente3': {src:'assets/personagens/semente3.svg',width:"70px",height:"70px",top:"8%",left:"64%",titulo:"Semente 3"},
            'boa-terra': {src:'assets/personagens/boa-terra.svg',width:"120px",height:"120px",bottom:"4%",left:"36%",titulo:"Boa terra"},
            'farmer': {src:'assets/personagens/farmer.svg',width:"130px",height:"130px",bottom:"4%",right:"4%",titulo:"Semeador"}
        } }
    },
    {
        id: 'zaqueu', numero: 16, emoji: '🌳', titulo: 'ZAQUEU NA ÁRVORE',
        historia: 'Zaqueu era baixinho. Ele subiu numa árvore para ver Jesus. Jesus disse: "Zaqueu, hoje eu vou na sua casa!"',
        fala: 'Zaqueu tinha feito coisas erradas. Mas eu fui na casa dele, e ele mudou! Eu sempre dou uma nova chance.',
        instrucao: 'Toque no Zaqueu para ele descer da árvore!',
        cenario: 'zaqueu', interacao: 'repetir',
        dados: { alvo: 'zaqueu', vezes: 3, aproximarDe: 'jesus-looks-up' },
        medalha: 'amigo',
        versiculo: 'Lucas 19:5 - "Zaqueu, desce depressa. Hoje vou ficar na sua casa!"',
        licao: 'Jesus sempre me dá uma nova chance!',
        oracao: 'Jesus, vem morar no meu coração. Amém.',
        som: 'Jesus vem na minha casa!',
        revisao: [{"pergunta": "Onde Zaqueu subiu?", "opcoes": [{"img": "tree", "texto": "Na árvore"}, {"img": "boat", "texto": "No barco"}, {"img": "jumento", "texto": "No jumentinho"}]}, {"pergunta": "Jesus foi na casa de quem?", "opcoes": [{"img": "zaqueu", "texto": "Do Zaqueu"}, {"img": "simeao-old", "texto": "Do Simeão"}, {"img": "farmer", "texto": "Do semeador"}]}],
        imagens: { fundo: 'assets/backgrounds/zaqueu-bg.webp', fundoHistoria: null, mapa: {
            'jesus-looks-up': {src:'assets/personagens/jesus-looks-up.svg',width:"140px",height:"140px",bottom:"2%",left:"8%",titulo:"Jesus"},
            'zaqueu': {src:'assets/personagens/zaqueu.svg',width:"100px",height:"100px",top:"6%",right:"24%",titulo:"Zaqueu"}
        } }
    },
    {
        id: 'bomsamaritano', numero: 17, emoji: '❤️', titulo: 'O BOM SAMARITANO',
        historia: 'Jesus contou uma história. Um homem se machucou na estrada. Um homem bom parou e cuidou dele.',
        fala: 'Muita gente passou e não ajudou. Mas o samaritano parou e cuidou do homem. Faça como ele: ajude quem precisa!',
        instrucao: 'Toque na água, no curativo e no jumentinho para ajudar o homem!',
        cenario: 'bomsamaritano', interacao: 'clicar-multi',
        dados: { alvos: ['agua-odre', 'curativo', 'jumento'], juntarEm: 'cena-ferido', virarNoFim: { 'cena-ferido': 'ferido-curado' } },
        medalha: 'samaritano',
        versiculo: 'Lucas 10:37 - "Vai e faz o mesmo."',
        licao: 'Eu posso ajudar quem precisa!',
        oracao: 'Deus, me ajuda a ajudar as pessoas. Amém.',
        som: 'Eu vou ajudar!',
        revisao: [{"pergunta": "Quem parou para ajudar?", "opcoes": [{"img": "cena-samaritano", "texto": "O samaritano"}, {"img": "cena-sacerdote", "texto": "O sacerdote"}, {"img": "pastor2", "texto": "Ninguém"}]}, {"pergunta": "O que eu posso fazer?", "opcoes": [{"img": "cena-cuidado", "texto": "Ajudar quem precisa"}, {"img": "cena-sacerdote", "texto": "Passar longe"}, {"img": "cena-ferido", "texto": "Dormir"}]}],
        imagens: { fundo: 'assets/backgrounds/bomsamaritano-bg.webp', fundoHistoria: null, mapa: {
            'cena-ferido': {src:'assets/personagens/cena-ferido.svg',width:"120px",height:"120px",bottom:"2%",left:"6%",titulo:"Homem machucado"},
            'cena-samaritano': {src:'assets/personagens/cena-samaritano.svg',width:"130px",height:"130px",bottom:"2%",left:"30%",titulo:"Bom samaritano"},
            'agua-odre': {src:'assets/personagens/agua-odre.svg',width:"80px",height:"80px",top:"10%",left:"52%",titulo:"Água"},
            'curativo': {src:'assets/personagens/curativo.svg',width:"80px",height:"80px",top:"8%",right:"6%",titulo:"Curativo"},
            'jumento': {src:'assets/personagens/jumento.svg',width:"110px",height:"110px",bottom:"2%",right:"4%",titulo:"Jumentinho"}
        } }
    },
    {
        id: 'jerusalem', numero: 18, emoji: '🌿', titulo: 'ENTRADA EM JERUSALÉM',
        historia: 'Jesus entrou em Jerusalém montado num jumentinho. O povo balançava ramos e cantava: "Hosana!"',
        fala: 'O povo me recebeu com muita alegria! Eles cantavam: "Hosana! Bendito o que vem em nome do Senhor!"',
        instrucao: 'Toque nos ramos para dizer Hosana!',
        cenario: 'jerusalem', interacao: 'clicar-multi',
        dados: { alvos: ['palm1', 'palm2', 'palm3', 'palm4'], seguidor: 'jesus-on-donkey', soX: true },
        medalha: 'hosana',
        versiculo: 'Mateus 21:9 - "Hosana ao Filho de Davi! Bendito o que vem em nome do Senhor!"',
        licao: 'Eu recebo Jesus com alegria!',
        oracao: 'Jesus, você é o meu Rei. Hosana! Amém.',
        som: 'Hosana! Hosana!',
        revisao: [{"pergunta": "Em que bichinho Jesus entrou na cidade?", "opcoes": [{"img": "jesus-on-donkey", "texto": "No jumentinho"}, {"img": "boat", "texto": "No barco"}, {"img": "dove", "texto": "Na pomba"}]}, {"pergunta": "O que o povo balançava?", "opcoes": [{"img": "palm1", "texto": "Ramos"}, {"img": "fogo1", "texto": "Fogo"}, {"img": "jarra1", "texto": "Jarras"}]}],
        imagens: { fundo: 'assets/backgrounds/jerusalem-bg.webp', fundoHistoria: null, mapa: {
            'jesus-on-donkey': {src:'assets/personagens/jesus-on-donkey.svg',width:"150px",height:"150px",bottom:"2%",left:"1%",titulo:"Jesus no jumentinho"},
            'palm1': {src:'assets/personagens/palm1.svg',width:"80px",height:"80px",top:"8%",left:"22%",titulo:"Ramo"},
            'palm2': {src:'assets/personagens/palm2.svg',width:"80px",height:"80px",top:"20%",left:"42%",titulo:"Ramo"},
            'palm3': {src:'assets/personagens/palm3.svg',width:"80px",height:"80px",top:"8%",left:"62%",titulo:"Ramo"},
            'palm4': {src:'assets/personagens/palm4.svg',width:"80px",height:"80px",top:"20%",right:"4%",titulo:"Ramo"},
            'multidao': {src:'assets/personagens/multidao.svg',width:"140px",height:"140px",bottom:"2%",right:"2%",titulo:"Povo"}
        } }
    },
    {
        id: 'ceia', numero: 19, emoji: '🍞', titulo: 'A ÚLTIMA CEIA',
        historia: 'Jesus jantou com os seus amigos. Ele repartiu o pão e o cálice. E disse: "Façam isso para lembrar de mim."',
        fala: 'Eu reparti o pão com os meus amigos. Quero que você sempre lembre que eu te amo!',
        instrucao: 'Toque no pão para Jesus repartir com os amigos!',
        cenario: 'ceia', interacao: 'repetir',
        dados: { alvo: 'last-bread', vezes: 4, efeito: 'voar', voarImg: 'last-bread', voarPara: ['amigo-a', 'amigo-b', 'amigo-c', 'amigo-d'] },
        medalha: 'ceia',
        versiculo: 'Lucas 22:19 - "Façam isto em memória de mim."',
        licao: 'Eu sempre lembro do amor de Jesus!',
        oracao: 'Jesus, eu quero lembrar sempre de você. Amém.',
        som: 'Eu lembro de você, Jesus!',
        revisao: [{"pergunta": "O que Jesus repartiu com os amigos?", "opcoes": [{"img": "last-bread", "texto": "O pão"}, {"img": "fruto6", "texto": "A banana"}, {"img": "stone", "texto": "A pedra"}]}, {"pergunta": "Por que Jesus repartiu o pão?", "opcoes": [{"img": "love-heart", "texto": "Para lembrar dele"}, {"img": "food-temptation", "texto": "Para guardar"}, {"img": "basket", "texto": "Para vender"}]}],
        imagens: { fundo: 'assets/backgrounds/ceia-bg.webp', fundoHistoria: null, mapa: {
            'jesus-at-table': {src:'assets/personagens/jesus-at-table.svg',width:"140px",height:"140px",bottom:"4%",left:"40%",titulo:"Jesus"},
            'last-bread': {src:'assets/personagens/last-bread.svg',width:"90px",height:"90px",bottom:"30%",left:"24%",titulo:"Pão"},
            'last-wine': {src:'assets/personagens/last-wine.svg',width:"70px",height:"70px",bottom:"6%",left:"30%",titulo:"Cálice"},
            'amigo-a': {src:'assets/personagens/p1.svg',width:"100px",height:"100px",bottom:"2%",left:"2%",titulo:"Amigo"},
            'amigo-b': {src:'assets/personagens/p2.svg',width:"100px",height:"100px",bottom:"2%",left:"16%",titulo:"Amigo"},
            'amigo-c': {src:'assets/personagens/p3.svg',width:"100px",height:"100px",bottom:"2%",right:"16%",titulo:"Amigo"},
            'amigo-d': {src:'assets/personagens/p4.svg',width:"100px",height:"100px",bottom:"2%",right:"2%",titulo:"Amigo"}
        } }
    },
    {
        id: 'getsemani', numero: 20, emoji: '🌙', titulo: 'JESUS NO GETSÊMANI',
        historia: 'Num jardim, Jesus orou ao Pai. Ele estava triste, mas confiou em Deus.',
        fala: 'Eu estava triste, e conversei com o meu Pai. Ele me deu força. Quando você estiver triste, pode orar também!',
        instrucao: 'Toque nas estrelinhas para orar com Jesus!',
        cenario: 'getsemani', interacao: 'clicar-multi',
        dados: { alvos: ['luz1', 'luz2', 'luz3', 'luz4'], virar: { luz1: 'love-heart', luz2: 'love-heart', luz3: 'love-heart', luz4: 'love-heart' } },
        medalha: 'oracao',
        versiculo: 'Lucas 22:42 - "Não seja como eu quero, mas como Tu queres."',
        licao: 'Quando estou triste, eu posso orar!',
        oracao: 'Papai do Céu, quando eu ficar triste, fica comigo. Amém.',
        som: 'Eu confio no Pai!',
        revisao: [{"pergunta": "O que Jesus fez no jardim?", "opcoes": [{"img": "jesus-praying", "texto": "Orou ao Pai"}, {"img": "cena-ferido", "texto": "Dormiu"}, {"img": "p1", "texto": "Pescou"}]}, {"pergunta": "Quando estou triste, eu posso…", "opcoes": [{"img": "child-prays", "texto": "Orar"}, {"img": "disciples-scared", "texto": "Fugir"}, {"img": "cena-sacerdote", "texto": "Brigar"}]}],
        imagens: { fundo: 'assets/backgrounds/getsemani-bg.webp', fundoHistoria: null, mapa: {
            'jesus-praying': {src:'assets/personagens/jesus-praying.svg',width:"140px",height:"140px",bottom:"2%",left:"40%",titulo:"Jesus orando"},
            'luz1': {src:'assets/personagens/brilho1.svg',width:"70px",height:"70px",top:"8%",left:"8%",titulo:"Estrelinha"},
            'luz2': {src:'assets/personagens/brilho2.svg',width:"70px",height:"70px",top:"40%",left:"20%",titulo:"Estrelinha"},
            'luz3': {src:'assets/personagens/brilho3.svg',width:"70px",height:"70px",top:"8%",right:"18%",titulo:"Estrelinha"},
            'luz4': {src:'assets/personagens/brilho1.svg',width:"70px",height:"70px",top:"40%",right:"6%",titulo:"Estrelinha"}
        } }
    },
    {
        id: 'cruz', numero: 21, emoji: '✝️', titulo: 'O AMOR MAIOR',
        historia: 'Jesus deu a vida na cruz, por amor a nós. Ele perdoou todo mundo. Esse é o maior amor de todos!',
        fala: 'Eu dei a minha vida porque amo você. E eu perdoei todo mundo. O meu amor é maior que tudo!',
        instrucao: 'Toque nos corações para sentir o amor de Jesus!',
        cenario: 'cruz', interacao: 'clicar-multi',
        dados: { alvos: ['amor1', 'amor2', 'amor3'], juntarEm: 'cross-gentle', juntarCentro: true, virarNoFim: { 'cross-gentle': 'cruz-luz' } },
        medalha: 'amor_maior',
        versiculo: 'João 15:13 - "Ninguém tem maior amor do que dar a vida pelos amigos."',
        licao: 'Jesus me ama muito, muito!',
        oracao: 'Jesus, obrigado por me amar tanto. Eu também te amo. Amém.',
        som: 'Jesus me ama!',
        revisao: [{"pergunta": "Por que Jesus deu a vida?", "opcoes": [{"img": "love-heart", "texto": "Por amor"}, {"img": "stone", "texto": "Por raiva"}, {"img": "basket", "texto": "Por dinheiro"}]}, {"pergunta": "Quem Jesus perdoou?", "opcoes": [{"img": "c1", "texto": "Todo mundo"}, {"img": "cena-sacerdote", "texto": "Ninguém"}, {"img": "zaqueu", "texto": "Só um"}]}],
        imagens: { fundo: 'assets/backgrounds/cruz-bg.webp', fundoHistoria: null, mapa: {
            'cross-gentle': {src:'assets/personagens/cross-gentle.svg',width:"170px",height:"170px",bottom:"2%",left:"38%",titulo:"Cruz"},
            'child-prays': {src:'assets/personagens/child-prays.svg',width:"100px",height:"100px",bottom:"2%",left:"6%",titulo:"Criança orando"},
            'amor1': {src:'assets/personagens/love-heart.svg',width:"70px",height:"70px",top:"10%",left:"14%",titulo:"Coração"},
            'amor2': {src:'assets/personagens/love-heart.svg',width:"70px",height:"70px",top:"10%",right:"14%",titulo:"Coração"},
            'amor3': {src:'assets/personagens/love-heart.svg',width:"70px",height:"70px",bottom:"10%",right:"6%",titulo:"Coração"}
        } }
    },
    {
        id: 'ressurreicao', numero: 22, emoji: '🌅', titulo: 'JESUS RESSUSCITOU',
        historia: 'Três dias depois, a pedra do túmulo saiu do lugar. O túmulo estava vazio. Jesus está vivo!',
        fala: 'Eu estou vivo! Eu venci a morte! E eu vivo para sempre. Aleluia!',
        instrucao: 'Toque na pedra!',
        cenario: 'ressurreicao', interacao: 'clicar',
        dados: { alvo: 'stone', emoji: '🪨' },
        medalha: 'ressurreicao',
        versiculo: 'Mateus 28:6 - "Ele não está aqui! Ressuscitou, como tinha dito!"',
        licao: 'Jesus está vivo para sempre!',
        oracao: 'Jesus, que alegria! Você está vivo! Aleluia! Amém.',
        som: 'Jesus vive! Aleluia!',
        revisao: [{"pergunta": "Jesus está vivo?", "opcoes": [{"img": "jesus-risen", "texto": "Sim, Jesus vive!"}, {"img": "stone", "texto": "Não"}]}, {"pergunta": "O que saiu da frente do túmulo?", "opcoes": [{"img": "stone", "texto": "A pedra"}, {"img": "tree", "texto": "A árvore"}, {"img": "boat", "texto": "O barco"}]}],
        imagens: { fundo: 'assets/backgrounds/ressurreicao-bg.webp', fundoHistoria: null, mapa: {
            'stone': {src:'assets/personagens/stone.svg',width:"100px",height:"90px",bottom:"15%",left:"40%",titulo:"Pedra da tumba"},
            'jesus-risen': {src:'assets/personagens/jesus-risen.svg',width:"130px",height:"130px",top:"30%",right:"20%",titulo:"Jesus ressuscitado",depois:true}
        } }
    },
    {
        id: 'ascensao', numero: 23, emoji: '☁️', titulo: 'A ASCENSÃO AO CÉU',
        historia: 'Jesus subiu para o céu, e os seus amigos olharam. Ele prometeu: "Eu estou com vocês todos os dias!"',
        fala: 'Eu subi para o céu. Mas eu estou com você todos os dias! Conte para todo mundo que eu te amo.',
        instrucao: 'Toque em Jesus!',
        cenario: 'ascensao', interacao: 'clicar',
        dados: { alvo: 'jesus-ascend', emoji: '🙏' },
        medalha: 'ascensao',
        versiculo: 'Mateus 28:20 - "Eu estarei com vocês todos os dias, até o fim dos tempos!"',
        licao: 'Jesus está sempre comigo!',
        oracao: 'Jesus, obrigado porque você está sempre comigo. Amém.',
        som: 'Jesus está sempre comigo!',
        revisao: [{"pergunta": "Para onde Jesus subiu?", "opcoes": [{"img": "jesus-ascend", "texto": "Para o céu"}, {"img": "tree", "texto": "Para a árvore"}, {"img": "boat", "texto": "Para o barco"}]}, {"pergunta": "Jesus está com a gente quando?", "opcoes": [{"img": "jesus-guia", "texto": "Todos os dias"}, {"img": "stone", "texto": "Nunca"}, {"img": "cena-ferido", "texto": "Só de noite"}]}],
        imagens: { fundo: 'assets/backgrounds/ascensao-bg.webp', fundoHistoria: null, mapa: {
            'jesus-ascend': {src:'assets/personagens/jesus-ascend.svg',width:"130px",height:"130px",top:"4%",left:"50%",titulo:"Jesus ascende"},
            'disciples-watching': {src:'assets/personagens/disciples-watching.svg',width:"200px",height:"120px",bottom:"0%",left:"6%",titulo:"Discípulos"}
        } }
    },
    {
        id: 'promessa', numero: 24, emoji: '🕊️', titulo: 'A PROMESSA DO CONSOLADOR',
        historia: 'Jesus prometeu aos seus amigos: "Não fiquem tristes! Eu vou mandar o Espírito Santo para ficar com vocês."',
        fala: 'Eu prometi mandar o Espírito Santo. Ele é o Consolador, um amigo que mora no coração. Você nunca fica sozinho!',
        instrucao: 'Toque em Jesus!',
        cenario: 'promessa', interacao: 'clicar',
        dados: { alvo: 'jesus-promessa', emoji: '🕊️' },
        medalha: 'promessa',
        versiculo: 'João 14:16 - "Eu pedirei ao Pai, e Ele dará a vocês outro Consolador, para estar com vocês para sempre."',
        licao: 'Jesus cumpre o que promete!',
        oracao: 'Jesus, obrigado pelo Espírito Santo. Amém.',
        som: 'Jesus cumpre as promessas!',
        revisao: [{"pergunta": "Quem Jesus prometeu mandar?", "opcoes": [{"img": "dove", "texto": "O Espírito Santo"}, {"img": "jumento", "texto": "Um jumentinho"}, {"img": "pastor1", "texto": "Um pastor"}]}, {"pergunta": "Jesus cumpre o que promete?", "opcoes": [{"img": "jesus-promessa", "texto": "Sim, sempre!"}, {"img": "stone", "texto": "Não"}]}],
        imagens: { fundo: 'assets/backgrounds/promessa-bg.webp', fundoHistoria: null, mapa: {
            'jesus-promessa': {src:'assets/personagens/jesus-promessa.svg',width:"130px",height:"130px",top:"40%",left:"50%",titulo:"Jesus"}
        } }
    },
    {
        id: 'espera', numero: 25, emoji: '🙏', titulo: 'ESPERANDO EM ORAÇÃO',
        historia: 'Os amigos de Jesus ficaram juntinhos, orando e esperando o Espírito Santo.',
        fala: 'Os meus amigos oravam juntos, todos os dias. Eles sabiam que eu cumpro as minhas promessas!',
        instrucao: 'Toque nos amigos que estão orando!',
        cenario: 'espera', interacao: 'clicar-multi',
        dados: { alvos: ['amigo1', 'amigo2', 'amigo3', 'amigo4'], emoji: '🙏' },
        medalha: 'espera',
        versiculo: 'Atos 1:14 - "Todos eles se reuniam sempre em oração, junto com as mulheres."',
        licao: 'É bom orar junto com os amigos!',
        oracao: 'Querido Deus, eu gosto de orar com você. Amém.',
        som: 'Vamos orar juntos!',
        revisao: [{"pergunta": "O que os amigos de Jesus faziam juntos?", "opcoes": [{"img": "amigo1", "texto": "Oravam"}, {"img": "cena-ferido", "texto": "Dormiam"}, {"img": "disciples-scared", "texto": "Brigavam"}]}, {"pergunta": "É bom orar com quem?", "opcoes": [{"img": "amigo2", "texto": "Com os amigos"}, {"img": "stone", "texto": "Com a pedra"}, {"img": "boat", "texto": "Com o barco"}]}],
        imagens: { fundo: 'assets/backgrounds/espera-bg.webp', fundoHistoria: null, mapa: {
            'amigo1': {src:'assets/personagens/amigo1.svg',width:"90px",height:"90px",bottom:"15%",left:"15%",titulo:"Amigo orando 1"},
            'amigo2': {src:'assets/personagens/amigo2.svg',width:"90px",height:"90px",bottom:"20%",left:"35%",titulo:"Amigo orando 2"},
            'amigo3': {src:'assets/personagens/amigo3.svg',width:"90px",height:"90px",bottom:"20%",right:"35%",titulo:"Amigo orando 3"},
            'amigo4': {src:'assets/personagens/amigo4.svg',width:"90px",height:"90px",bottom:"15%",right:"15%",titulo:"Amigo orando 4"}
        } }
    },
    {
        id: 'pentecostes', numero: 26, emoji: '🔥', titulo: 'PENTECOSTES - O ESPÍRITO DESCE!',
        historia: 'Veio um barulho do céu, como um vento forte. Apareceram chamas de fogo. E todos ficaram cheios do Espírito Santo!',
        fala: 'O Espírito Santo chegou, como vento e fogo! Todos ficaram muito felizes, e contaram as maravilhas de Deus!',
        instrucao: 'Toque nas chamas de fogo!',
        cenario: 'pentecostes', interacao: 'clicar-multi',
        dados: { alvos: ['fogo1', 'fogo2', 'fogo3', 'fogo4', 'fogo5'], emoji: '🔥' },
        medalha: 'pentecostes',
        versiculo: 'Atos 2:4 - "Todos ficaram cheios do Espírito Santo e começaram a falar."',
        licao: 'O Espírito Santo enche o coração de alegria!',
        oracao: 'Espírito Santo, enche o meu coração. Amém.',
        som: 'O Espírito Santo chegou!',
        revisao: [{"pergunta": "O que apareceu sobre os amigos de Jesus?", "opcoes": [{"img": "fogo1", "texto": "Chamas de fogo"}, {"img": "fruto2", "texto": "Uvas"}, {"img": "star-bethlehem", "texto": "Estrelas"}]}, {"pergunta": "Quem chegou no Pentecostes?", "opcoes": [{"img": "dove", "texto": "O Espírito Santo"}, {"img": "jumento", "texto": "Um jumentinho"}, {"img": "pastor2", "texto": "Um pastor"}]}],
        imagens: { fundo: 'assets/backgrounds/pentecostes-bg.webp', fundoHistoria: null, mapa: {
            'fogo1': {src:'assets/personagens/fogo1.svg',width:"70px",height:"80px",top:"8%",left:"4%",titulo:"Fogo 1"},
            'fogo2': {src:'assets/personagens/fogo2.svg',width:"70px",height:"80px",top:"48%",left:"22%",titulo:"Fogo 2"},
            'fogo3': {src:'assets/personagens/fogo3.svg',width:"70px",height:"80px",top:"8%",left:"41%",titulo:"Fogo 3"},
            'fogo4': {src:'assets/personagens/fogo4.svg',width:"70px",height:"80px",top:"48%",right:"22%",titulo:"Fogo 4"},
            'fogo5': {src:'assets/personagens/fogo5.svg',width:"70px",height:"80px",top:"8%",right:"4%",titulo:"Fogo 5"}
        } }
    },
    {
        id: 'consolador', numero: 27, emoji: '💜', titulo: 'O CONSOLADOR NO CORAÇÃO',
        historia: 'O Espírito Santo mora no nosso coração. Ele ensina, ajuda e consola quando a gente está triste.',
        fala: 'O Espírito Santo mora no seu coração! Quando você estiver triste, Ele consola você. Você pode falar com Ele sempre!',
        instrucao: 'Toque no coração!',
        cenario: 'consolador', interacao: 'clicar',
        dados: { alvo: 'coracao-consolador', emoji: '💜' },
        medalha: 'consolador',
        versiculo: 'João 14:26 - "O Consolador, o Espírito Santo, ensinará a vocês todas as coisas."',
        licao: 'O Espírito Santo mora no meu coração!',
        oracao: 'Espírito Santo, obrigado por morar no meu coração. Amém.',
        som: 'Ele mora em mim!',
        revisao: [{"pergunta": "Onde o Espírito Santo mora?", "opcoes": [{"img": "coracao-consolador", "texto": "No meu coração"}, {"img": "boat", "texto": "No barco"}, {"img": "tree", "texto": "Na árvore"}]}, {"pergunta": "Quando estou triste, quem me consola?", "opcoes": [{"img": "dove", "texto": "O Espírito Santo"}, {"img": "stone", "texto": "A pedra"}, {"img": "jarra1", "texto": "A jarra"}]}],
        imagens: { fundo: 'assets/backgrounds/consolador-bg.webp', fundoHistoria: null, mapa: {
            'coracao-consolador': {src:'assets/personagens/coracao-consolador.svg',width:"160px",height:"160px",top:"30%",left:"50%",titulo:"Coração com o Consolador"}
        } }
    },
    {
        id: 'frutos', numero: 28, emoji: '🌳', titulo: 'OS FRUTOS DO ESPÍRITO',
        historia: 'Quando o Espírito Santo mora em nós, crescem frutos bonitos: amor, alegria, paz e bondade!',
        fala: 'Uma árvore boa dá frutos bons. E o Espírito Santo faz crescer em você amor, alegria, paz e bondade!',
        instrucao: 'Toque nos frutos!',
        cenario: 'frutos', interacao: 'clicar-multi',
        dados: { alvos: ['fruto1', 'fruto2', 'fruto3', 'fruto4', 'fruto5', 'fruto6'], emoji: '🌳' },
        medalha: 'frutos',
        versiculo: 'Gálatas 5:22 - "O fruto do Espírito é amor, alegria, paz, paciência, bondade, fidelidade."',
        licao: 'O Espírito Santo faz crescer amor e alegria em mim!',
        oracao: 'Espírito Santo, faz crescer em mim amor, alegria e paz. Amém.',
        som: 'Que frutos bonitos!',
        revisao: [{"pergunta": "Qual destes é um fruto do Espírito?", "opcoes": [{"img": "love-heart", "texto": "Amor"}, {"img": "stone", "texto": "Briga"}, {"img": "mud", "texto": "Preguiça"}]}, {"pergunta": "O Espírito Santo faz crescer em mim…", "opcoes": [{"img": "fruto1", "texto": "Alegria"}, {"img": "disciples-scared", "texto": "Medo"}, {"img": "cena-ferido", "texto": "Tristeza"}]}],
        imagens: { fundo: 'assets/backgrounds/frutos-bg.webp', fundoHistoria: null, mapa: {
            'fruto1': {src:'assets/personagens/fruto1.svg',width:"70px",height:"70px",top:"18%",left:"6%",titulo:"Fruto 1"},
            'fruto2': {src:'assets/personagens/fruto2.svg',width:"70px",height:"70px",top:"46%",left:"22%",titulo:"Fruto 2"},
            'fruto3': {src:'assets/personagens/fruto3.svg',width:"70px",height:"70px",top:"18%",left:"38%",titulo:"Fruto 3"},
            'fruto4': {src:'assets/personagens/fruto4.svg',width:"70px",height:"70px",top:"46%",left:"54%",titulo:"Fruto 4"},
            'fruto5': {src:'assets/personagens/fruto5.svg',width:"70px",height:"70px",top:"18%",left:"70%",titulo:"Fruto 5"},
            'fruto6': {src:'assets/personagens/fruto6.svg',width:"70px",height:"70px",top:"46%",right:"4%",titulo:"Fruto 6"}
        } }
    }
];

const MEDALHAS = [
    { id: 'anunciacao', nome: 'ANUNCIAÇÃO', emoji: '👼' },
    { id: 'amigo_jesus', nome: 'AMIGO JESUS', emoji: '⭐' },
    { id: 'pastores', nome: 'PASTOR', emoji: '🐑' },
    { id: 'reismagos', nome: 'REI MAGO', emoji: '👑' },
    { id: 'simeao', nome: 'SIMEÃO', emoji: '🏛️' },
    { id: 'sabedoria', nome: 'SABEDORIA', emoji: '📖' },
    { id: 'batismo', nome: 'BATIZADO', emoji: '💧' },
    { id: 'obediente', nome: 'OBEDIENTE', emoji: '🪨' },
    { id: 'discipulo', nome: 'DISCÍPULO', emoji: '🎣' },
    { id: 'milagre_cana', nome: 'MILAGRE', emoji: '🍷' },
    { id: 'abençoada', nome: 'ABENÇOADA', emoji: '😊' },
    { id: 'milagre', nome: 'VISÃO', emoji: '👁️' },
    { id: 'compaixao', nome: 'COMPAIXÃO', emoji: '🍞' },
    { id: 'fe', nome: 'FÉ', emoji: '🌊' },
    { id: 'semeador', nome: 'SEMEADOR', emoji: '🌱' },
    { id: 'amigo', nome: 'AMIGO', emoji: '🌳' },
    { id: 'samaritano', nome: 'BOM SAMARITANO', emoji: '❤️' },
    { id: 'hosana', nome: 'HOSANA', emoji: '🌿' },
    { id: 'ceia', nome: 'CEIA', emoji: '🍞' },
    { id: 'oracao', nome: 'ORAÇÃO', emoji: '🌙' },
    { id: 'amor_maior', nome: 'AMOR MAIOR', emoji: '💜' },
    { id: 'ressurreicao', nome: 'RESSURREIÇÃO', emoji: '🌅' },
    { id: 'ascensao', nome: 'ASCENSÃO', emoji: '☁️' },
    { id: 'promessa', nome: 'PROMESSA', emoji: '🕊️' },
    { id: 'espera', nome: 'ORAÇÃO', emoji: '🙏' },
    { id: 'pentecostes', nome: 'PENTECOSTES', emoji: '🔥' },
    { id: 'consolador', nome: 'CONSOLADOR', emoji: '💜' },
    { id: 'frutos', nome: 'FRUTOS DO ESPÍRITO', emoji: '🌳' },
];
