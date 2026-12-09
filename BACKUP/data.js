const portraits = {
  chief: 'Chief',
  river: 'River',
  joan: 'Joan',
  hayden: 'Hayden'
};

const stages = [
  {
    name: 'Chief', focus: 'Personalidade e tomada de decisão', avatar: 'C', type: 'chief',
    questions: [
      ['Seja direto. Quando tudo muda, eu quero saber quem você continua sendo.', 'Quando a sala fica em silêncio e o problema cresce, qual é o seu primeiro movimento?', ['Organizo as evidências antes de agir.', 'Assumo a coordenação e defino uma rota.', 'Escuto quem será mais afetado primeiro.']],
      ['Ninguém toma decisões perfeitas. O que importa é o que você faz com o erro.', 'Uma escolha sua não funciona. Como você reage?', ['Volto às premissas e tento de novo.', 'Assumo a responsabilidade e reorganizo o time.', 'Protejo as pessoas antes de revisar o plano.']],
      ['Coragem não é ausência de medo. É saber qual medo merece sua atenção.', 'Qual risco você aceita correr?', ['O risco calculado de testar uma hipótese.', 'O risco de liderar quando ninguém quer decidir.', 'O risco de defender alguém vulnerável.']],
      ['Toda equipe revela alguém quando a pressão sobe. Talvez revele você.', 'Em um grupo, qual papel você assume naturalmente?', ['A pessoa que analisa e encontra a causa.', 'A pessoa que mantém todos juntos.', 'A pessoa que estabelece prioridades.']],
      ['Última pergunta. Depois dela, a sala muda de corredor.', 'O que guia sua decisão quando não há tempo para consultar ninguém?', ['A lógica do que pode ser verificado.', 'O impacto que a escolha terá nas vidas.', 'A visão do que precisa existir depois.']]
    ]
  },
  {
    name: 'River', focus: 'Rotina, interesses e preferências', avatar: 'R', type: 'river',
    questions: [
      ['Eu não quero seu currículo. Quero saber para onde sua atenção escapa quando ninguém manda.', 'Como é uma rotina que faz você perder a noção do tempo?', ['Resolver um problema difícil por partes.', 'Circular, conversar e observar pessoas.', 'Criar algo visual, sonoro ou manual.']],
      ['Preferências são pistas. As mais honestas aparecem nas pequenas escolhas.', 'Qual ambiente você escolheria para passar uma tarde inteira?', ['Uma biblioteca, laboratório ou oficina.', 'Um parque, cozinha ou lugar com vida acontecendo.', 'Um estúdio, palco ou rua cheia de referências.']],
      ['Curiosidade não é um traço. É um hábito repetido.', 'O que você costuma fazer quando encontra algo que não entende?', ['Pesquisar até encontrar a estrutura.', 'Perguntar a alguém que vive aquilo.', 'Experimentar e descobrir fazendo.']],
      ['Uma escolha confortável também conta uma história. Qual você repete?', 'Quando tem tempo livre, o que você prefere acompanhar?', ['Documentários, enigmas e explicações.', 'Pessoas, culturas e relatos reais.', 'Arte, ficção e ideias que ainda não existem.']],
      ['A última coordenada é simples: o que faz você voltar amanhã?', 'O que mais sustenta seu interesse em um projeto?', ['A chance de entender algo novo.', 'A sensação de fazer diferença para alguém.', 'A liberdade de construir uma forma própria.']]
    ]
  },
  {
    name: 'Joan + Hayden', focus: 'Escolaridade e habilidades', avatar: 'J', type: 'joan',
    questions: [
      ['Eu aprendi em quartéis que habilidade não é patente. É aquilo que você consegue repetir quando importa.', 'Em que tipo de aprendizado você costuma se destacar?', ['Conteúdos com lógica, números ou sistemas.', 'Conteúdos que pedem disciplina e prática constante.', 'Conteúdos ligados ao corpo, à natureza ou à vida.']],
      ['Eu quero saber uma coisa: quando você aprende uma coisa nova, você mostra pra alguém?', 'Como você prefere demonstrar que aprendeu?', ['Explicando como funciona.', 'Fazendo junto com outra pessoa.', 'Criando uma coisa que antes não existia.']],
      ['O corpo também guarda conhecimento. O meu aprendeu a continuar mesmo cansado.', 'Qual habilidade prática você gostaria de fortalecer?', ['Analisar ferramentas, dados ou processos.', 'Cuidar de alguém ou de um ambiente.', 'Comunicar uma ideia com presença e clareza.']],
      ['Se a escola fosse uma aventura, qual parte você ia querer fazer?', 'Em um trabalho em grupo, qual tarefa combina mais com você?', ['Descobrir as regras e montar o plano.', 'Cuidar para que todo mundo participe.', 'Inventar a apresentação e a história.']],
      ['Terminamos. Leve esta resposta: conhecimento só vale quando encontra uma forma de servir.', 'Qual resultado faria você sentir que usou bem suas habilidades?', ['Resolver algo que parecia impossível.', 'Melhorar a vida de uma pessoa ou comunidade.', 'Criar algo que faça alguém enxergar diferente.']]
    ]
  }
];

const outcomes = [
  ['Ciência e Tecnologia', 'Engenharia de Software', 'Ciência de Dados'],
  ['Sociedade e Cuidado', 'Psicologia', 'Relações Internacionais'],
  ['Vida e Saúde', 'Biomedicina', 'Medicina Veterinária'],
  ['Artes e Comunicação', 'Design de Experiência', 'Produção Audiovisual'],
  ['Negócios e Estratégia', 'Administração', 'Marketing']
];
