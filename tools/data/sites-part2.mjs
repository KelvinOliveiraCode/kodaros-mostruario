// Catalogo Kodaros, parte 2: 50 novos negocios brasileiros reais em estilo obsidian e ouro,
// completando o mostruario com 100 paginas unicas e completas.

export const SITES_PART_2 = [
  {
    slug: "mar-aberto",
    brand: "Mar Aberto",
    mono: "MA",
    niche: "Restaurante de frutos do mar",
    cat: "Alimentação",
    arch: "H",
    tagline: "Peixe fresco da costa com preparo direto na brasa",
    blurb: "Cardápio diário definido pela pesca da manhã, ostras abertas na hora e vinhos brancos gelados.",
    price: "Pratos a partir de R$ 74",
    city: "Lagoa da Conceição, Florianópolis",
    address: "Avenida das Rendeiras, 820",
    hours: "Terça a domingo, 12h às 22h30",
    phone: "(48) 3232 4190",
    lead: "Chef Davi Bittencourt",
    role: "Cozinha costeira",
    cta: "Reservar mesa",
    facts: [["Pesca", "Chegada às 8h"], ["Fogo", "Brasa de lenha"], ["Deck", "Vista da lagoa"]],
    items: [
      { group: "Brasa", title: "Robalo inteiro na grelha", price: "R$ 168", detail: "Serve 2", desc: "Acompanha batata ao murro, manteiga de alcaparras e limão cravo." },
      { group: "Brasa", title: "Polvo grelhado", price: "R$ 98", detail: "Individual", desc: "Purê rústico de mandioca, tomate assado e azeite de páprica." },
      { group: "Crus", title: "Ostras frescas", price: "R$ 48", detail: "6 unidades", desc: "Cultivo local de Florianópolis servidas com mignonette de maçã verde." },
      { group: "Crus", title: "Crudo de anchova", price: "R$ 54", detail: "Entrada", desc: "Lâminas finas marinadas no cítrico com azeite extravirgem e ervas." },
      { group: "Panelas", title: "Arroz de camarão", price: "R$ 86", detail: "Individual", desc: "Caldo concentrado de cascas, ervilha torta e coentro fresco." },
      { group: "Vinhos", title: "Taça de vinho branco", price: "R$ 34", detail: "150 ml", desc: "Rótulos minerais da Serra Catarinense e do norte de Portugal." }
    ],
    schedule: [
      ["Terça a sexta", "12h às 15h30", "Almoço leve no salão"],
      ["Terça a sábado", "19h às 22h30", "Jantar na brasa"],
      ["Sábado e domingo", "12h às 17h", "Peixe inteiro para dividir"],
      ["Segunda", "Fechado", "Manutenção da grelha"]
    ],
    team: [
      ["Davi Bittencourt", "Chef", "Trabalha com pescadores artesanais da Costa da Lagoa há dez anos."],
      ["Clara Neves", "Salão", "Cuida da carta de vinhos brancos, espumantes e reservas."]
    ],
    quotes: [
      ["O robalo chegou no ponto certo, soltando fácil da espinha e com pele crocante.", "Eduardo e Bia", "Florianópolis"],
      ["Ostras frescas de verdade e atendimento tranquilo sem correria.", "Paulo Mendes", "Curitiba"],
      ["Vale reservar perto do pôr do sol para aproveitar a mesa da varanda.", "Renata Dias", "Porto Alegre"]
    ],
    faq: [
      ["O cardápio muda todo dia?", "O peixe inteiro depende da pesca do dia; os clássicos da brasa ficam sempre disponíveis."],
      ["Tem opção para quem não come frutos do mar?", "Sim, arroz de cogumelos e frango caipira assado na grelha."],
      ["Aceitam reserva na varanda?", "Sim, mediante disponibilidade até as 19h30."],
      ["Posso trazer crianças?", "Temos cadeirões altos e pratos simples de peixe grelhado sem pimenta."]
    ]
  },
  {
    slug: "sabor-do-norte",
    brand: "Sabor do Norte",
    mono: "SN",
    niche: "Cozinha paraense",
    cat: "Alimentação",
    arch: "A",
    tagline: "Cozinha paraense com insumos diretos de Belém",
    blurb: "Tucupi, jambu, maniçoba e peixes de rio preparados por quem cresceu na receita.",
    price: "Pratos a partir de R$ 58",
    city: "Nazaré, Belém",
    address: "Avenida Governador José Malcher, 1120",
    hours: "Terça a domingo, 11h30 às 22h",
    phone: "(91) 3224 8810",
    lead: "Chef Nazaré Pinheiro",
    role: "Pesquisadora e cozinheira",
    cta: "Reservar mesa",
    facts: [["Insumos", "Direto do Ver o Peso"], ["Pratos", "Receita tradicional"], ["Almoço", "Diário"]],
    items: [
      { group: "Tradicionais", title: "Pato no tucupi", price: "R$ 92", detail: "Individual", desc: "Assado lentamente, servido com jambu fresco e arroz branco." },
      { group: "Tradicionais", title: "Maniçoba de sete dias", price: "R$ 68", detail: "Individual", desc: "Cozimento longo de maniva com carnes selecionadas e farinha d'água." },
      { group: "Tradicionais", title: "Tacacá no final da tarde", price: "R$ 32", detail: "Cuia", desc: "Tucupi quente, goma de tapioca, camarão seco e jambu." },
      { group: "Peixes", title: "Filhote grelhado", price: "R$ 84", detail: "Individual", desc: "Posta alta servida com baião cremoso e vinagrete de pimenta de cheiro." },
      { group: "Doces", title: "Sorvete de cupuaçu", price: "R$ 22", detail: "2 bolas", desc: "Feito na casa com polpa fresca e farofa de castanha do Pará." },
      { group: "Empório", title: "Garrafa de tucupi", price: "R$ 26", detail: "1 litro", desc: "Tempero pronto da casa para levar na viagem." }
    ],
    schedule: [
      ["Terça a sexta", "11h30 às 15h", "Almoço paraense"],
      ["Quinta a sábado", "18h às 22h", "Tacacá e jantar"],
      ["Domingo", "11h30 às 16h30", "Maniçoba e pato no tucupi"],
      ["Empório", "Horário da casa", "Farinhas e molhos embalados"]
    ],
    team: [
      ["Nazaré Pinheiro", "Chef", "Mais de vinte anos preservando técnicas de cozinha amazônica."],
      ["Mateus Pinheiro", "Gestão e empório", "Cuida da embalagem a vácuo para quem leva ingredientes para outros estados."]
    ],
    quotes: [
      ["O tucupi tem acidez limpa e não mascara o sabor do pato.", "Carlos Almeida", "Belém"],
      ["Saí com duas garrafas de tucupi e farinha d'água embaladas para viajar.", "Sofia Castro", "São Paulo"],
      ["A maniçoba de domingo é referência na família inteira.", "Marcelo Gomes", "Nazaré"]
    ],
    faq: [
      ["A comida é apimentada?", "Os pratos saem suaves e a pimenta de cheiro ou murupi é servida à parte."],
      ["Posso embarcar com insumos do empório no avião?", "Sim, embalamos potes lacrados dentro do padrão de bagagem."],
      ["Precisa reservar no domingo?", "Recomendamos reservar até sábado à noite para mesas maiores."],
      ["Vocês aceitam pagamento via Pix e cartão?", "Sim, todas as formas convencionais no salão e empório."]
    ]
  },
  {
    slug: "gelato-rua",
    brand: "Gelato Rua",
    mono: "GR",
    niche: "Gelateria artesanal",
    cat: "Alimentação",
    arch: "D",
    tagline: "Gelato batido todo dia com leite e fruta fresca",
    blurb: "Dezesseis sabores rotativos sem pasta artificial, sem corante e açúcar na medida.",
    price: "Copo pequeno R$ 19",
    city: "Batel, Curitiba",
    address: "Rua Gonçalves Dias, 310",
    hours: "Todos os dias, 12h às 22h",
    phone: "(41) 3018 4420",
    lead: "Beatriz Ferraro",
    role: "Gelatiere",
    cta: "Ver sabores do dia",
    facts: [["Vitrine", "16 sabores"], ["Base", "Leite integral local"], ["Potes", "500 g e 1 kg"]],
    items: [
      { group: "No balcão", title: "Copo pequeno", price: "R$ 19", detail: "2 sabores", desc: "Servido na espátula em temperatura exata para manter cremosidade." },
      { group: "No balcão", title: "Copo médio", price: "R$ 26", detail: "3 sabores", desc: "Perfeito para misturar frutas cítricas com chocolate ou castanhas." },
      { group: "No balcão", title: "Casquinha da casa", price: "R$ 24", detail: "2 sabores", desc: "Assada na hora com aroma leve de baunilha natural." },
      { group: "Para levar", title: "Caixa 500 g", price: "R$ 68", detail: "Até 3 sabores", desc: "Embalagem térmica que aguenta até quarenta minutos de trajeto." },
      { group: "Para levar", title: "Caixa 1 kg", price: "R$ 124", detail: "Até 4 sabores", desc: "Ideal para jantar em casa ou reunião de domingo." },
      { group: "Clássicos", title: "Pistache torrado", price: "Semanal", detail: "Sem corante", desc: "Cor natural oliva suave e sabor intenso de castanha." }
    ],
    schedule: [
      ["Segunda a quinta", "12h às 21h", "Produção matinal"],
      ["Sexta e sábado", "12h às 22h30", "Balcão estendido"],
      ["Domingo", "12h às 21h", "Caixas para família"],
      ["Sorbets", "Diários", "Frutas da estação sem leite"]
    ],
    team: [
      ["Beatriz Ferraro", "Produção", "Estudou equilíbrio de açúcares e gorduras em Bolonha e adaptou para frutas do sul."],
      ["Caio Lopes", "Atendimento", "Garante textura fresca em todas as trocas de cuba."]
    ],
    quotes: [
      ["O pistache não é verde neon nem doce demais. Dá gosto de pedir puro.", "Mariana Rocha", "Batel"],
      ["O sorbet de tangerina com gengibre virou parada obrigatória depois do almoço.", "Gustavo Dias", "Água Verde"],
      ["A caixa térmica segurou bem até chegar em casa no outro lado da cidade.", "Fernanda Alves", "Cabral"]
    ],
    faq: [
      ["Existem opções sem lactose?", "Sim, todos os sorbets de fruta e o sabor chocolate amargo 70% usam base de água."],
      ["Qual o sabor que nunca sai da vitrine?", "Fiordilatte, chocolate amargo, pistache e doce de leite uruguaio."],
      ["Vocês fazem eventos?", "Levamos carrinho térmico para casamentos e aniversários a partir de 60 pessoas."],
      ["Aceitam provar antes de escolher?", "Claro, sempre na colherinha reutilizável ou biodegradável."]
    ]
  },
  {
    slug: "olhar-claro",
    brand: "Olhar Claro",
    mono: "OC",
    niche: "Oftalmologia",
    cat: "Saúde",
    arch: "E",
    tagline: "Consulta oftalmológica completa e exames no local",
    blurb: "Refração digital, mapeamento de retina e acompanhamento de glaucoma em um só lugar.",
    price: "Consulta R$ 280",
    city: "Savassi, Belo Horizonte",
    address: "Rua Pernambuco, 1020",
    hours: "Segunda a sexta, 8h às 19h",
    phone: "(31) 3261 7740",
    lead: "Dr. Eduardo Campos",
    role: "Oftalmologista CRM MG",
    cta: "Agendar exame",
    facts: [["Consulta", "40 min completos"], ["Exames", "Feitos na sala"], ["Retorno", "Incluso em 30 dias"]],
    items: [
      { group: "Consultas", title: "Consulta de rotina", price: "R$ 280", detail: "40 min", desc: "Medida de grau, pressão ocular, avaliação de córnea e fundo de olho." },
      { group: "Consultas", title: "Oftalmopediatria", price: "R$ 310", detail: "45 min", desc: "Exame adaptado para crianças em fase escolar sem pressa." },
      { group: "Exames", title: "Mapeamento de retina", price: "R$ 190", detail: "Laudo no dia", desc: "Avaliação detalhada para miopia alta, diabetes ou prevenção." },
      { group: "Exames", title: "Topografia de córnea", price: "R$ 210", detail: "Digital", desc: "Indispensável para lentes de contato ou planejamento cirúrgico." },
      { group: "Lentes", title: "Adaptação de contato", price: "R$ 260", detail: "Teste incluso", desc: "Acompanhamento com lentes de prova antes de encomendar a caixa." },
      { group: "Cirurgia", title: "Avaliação de catarata", price: "R$ 340", detail: "Cálculo de lente", desc: "Orientação direta sobre opções de lentes e recuperação." }
    ],
    schedule: [
      ["Segunda a quinta", "8h às 19h", "Consultas e exames"],
      ["Sexta", "8h às 17h", "Retornos e lentes"],
      ["Dilatação", "Avise se dirigir", "Visão embaça por 3 horas"],
      ["Reembolso", "Nota fiscal", "Emitida na saída"]
    ],
    team: [
      ["Dr. Eduardo Campos", "Retina e clínica", "Quatorze anos em diagnóstico precoce e manejo clínico."],
      ["Dra. Amanda Pires", "Córnea e lentes", "Especialista em adaptação de lentes para ceratocone e uso prolongado."]
    ],
    quotes: [
      ["Consegui fazer a consulta e o mapeamento na mesma manhã sem atravessar a cidade.", "Helena Costa", "Savassi"],
      ["Explicaram a diferença entre fadiga de tela e aumento de grau de forma clara.", "Ricardo Alves", "Funcionários"],
      ["Atraso zero e receita entregue impressa e digital.", "Beatriz Mendes", "Lourdes"]
    ],
    faq: [
      ["Preciso ir com acompanhante?", "Quando houver dilatação da pupila, recomendamos evitar dirigir nas três horas seguintes."],
      ["De quanto em quanto tempo devo checar a vista?", "Em adultos sem sintomas, uma revisão anual ou bienal é suficiente conforme orientação médica."],
      ["Vocês vendem óculos na clínica?", "Não. Fornecemos apenas a receita independente para você escolher qualquer ótica."],
      ["Crianças pequenas podem fazer exame?", "Sim, utilizamos testes lúdicos mesmo antes da alfabetização."]
    ]
  },
  {
    slug: "pele-calma",
    brand: "Pele Calma",
    mono: "PC",
    niche: "Dermatologia clínica",
    cat: "Saúde",
    arch: "B",
    tagline: "Dermatologia clínica sem excesso de procedimentos",
    blurb: "Foco em acne, rosácea, dermatite, queda capilar e checkup anual de pintas.",
    price: "Consulta R$ 350",
    city: "Ipanema, Rio de Janeiro",
    address: "Rua Visconde de Pirajá, 414",
    hours: "Segunda a sexta, 9h às 19h",
    phone: "(21) 2523 8810",
    lead: "Dra. Laura Rezende",
    role: "Dermatologista CRM RJ",
    cta: "Marcar consulta",
    facts: [["Foco", "Saúde da pele"], ["Dermatoscopia", "Inclusa no exame"], ["Rotina", "Poucos produtos"]],
    items: [
      { group: "Clínica", title: "Consulta dermatológica", price: "R$ 350", detail: "45 min", desc: "Avaliação completa, revisão de cosméticos que você já usa e receita enxuta." },
      { group: "Clínica", title: "Checkup de pintas", price: "R$ 380", detail: "Dermatoscopia", desc: "Exame minucioso de sinais com registro para acompanhamento anual." },
      { group: "Clínica", title: "Avaliação capilar", price: "R$ 360", detail: "Tricoscopia", desc: "Diagnóstico de queda, afinamento e descamação do couro cabeludo." },
      { group: "Procedimentos", title: "Biópsia de pele", price: "R$ 490", detail: "Consultório", desc: "Coleta rápida com anestesia local e envio ao laboratório." },
      { group: "Procedimentos", title: "Retirada de lesão benigna", price: "Sob avaliação", detail: "Cirúrgica", desc: "Cistos, pintas incomodando na roupa ou ceratoses." },
      { group: "Retorno", title: "Revisão de 30 dias", price: "Incluso", detail: "Na consulta", desc: "Ajuste de fórmulas caso haja ressecamento ou adaptação inicial." }
    ],
    schedule: [
      ["Segunda a quinta", "9h às 19h", "Consultório Ipanema"],
      ["Sexta", "9h às 16h", "Pequenas cirurgias"],
      ["Telemedicina", "Terça manhã", "Renovação e acompanhamento"],
      ["Receita", "Digital", "Válida em qualquer farmácia"]
    ],
    team: [
      ["Dra. Laura Rezende", "Dermatologia", "Membro titular da SBD com foco em pele sensível e acne adulta."],
      ["Dr. Caio Duarte", "Cirurgia dermatológica", "Atuação em prevenção e diagnóstico precoce de câncer de pele."]
    ],
    quotes: [
      ["Saí usando três produtos básicos que funcionaram melhor do que a gaveta inteira que eu tinha.", "Mariana Dias", "Ipanema"],
      ["Me senti à vontade porque ninguém tentou vender preenchimento sem eu pedir.", "Carolina Silva", "Leblon"],
      ["O checkup anual de pintas é rápido, minucioso e tranquilizador.", "André Rocha", "Lagoa"]
    ],
    faq: [
      ["Devo ir com maquiagem?", "De preferência sem base ou protetor com cor para facilitar o exame das pintas."],
      ["Levo os produtos que já uso em casa?", "Sim, tire foto dos rótulos ou traga os frascos para evitarmos gastos duplicados."],
      ["Vocês atendem crianças?", "Sim, acompanhamos dermatite atópica e outras queixas infantis."],
      ["A clínica faz reembolso de convênio?", "Emitimos recibo e relatório detalhado conforme exigência do seu plano."]
    ]
  },
  {
    slug: "ouvir-bem",
    brand: "Ouvir Bem",
    mono: "OB",
    niche: "Fonoaudiologia",
    cat: "Saúde",
    arch: "A",
    tagline: "Fonoaudiologia clínica para fala, voz e leitura",
    blurb: "Avaliação acolhedora para crianças, adultos com rouquidão e reabilitação pós AVC.",
    price: "Sessão R$ 190",
    city: "Asa Sul, Brasília",
    address: "SQS 308, Bloco B, sala 204",
    hours: "Segunda a sábado, 8h às 19h",
    phone: "(61) 3244 6120",
    lead: "Fga. Teresa Gomes",
    role: "Fonoaudióloga CRFa 5",
    cta: "Agendar avaliação",
    facts: [["Atendimento", "Infantil e adulto"], ["Sessão", "50 minutos"], ["Sala", "Tratada e lúdica"]],
    items: [
      { group: "Infantil", title: "Avaliação de linguagem", price: "R$ 260", detail: "2 sessões", desc: "Observação do brincar, compreensão, trocas na fala e conversa com os pais." },
      { group: "Infantil", title: "Terapia semanal", price: "R$ 190", detail: "50 min", desc: "Metas trimestrais compartilhadas com a família e com a escola." },
      { group: "Voz", title: "Treino para professores", price: "R$ 190", detail: "50 min", desc: "Projeção vocal, respiração e prevenção de cansaço ao fim do dia." },
      { group: "Voz", title: "Oratória e dicção", price: "R$ 220", detail: "50 min", desc: "Ritmo, articulação clara e segurança para falar em reuniões." },
      { group: "Adultos", title: "Reabilitação de deglutição", price: "R$ 210", detail: "Presencial", desc: "Acompanhamento de idosos com engasgos ou recuperação neurológica." },
      { group: "Exames", title: "Audiometria ocupacional", price: "R$ 120", detail: "Cabine acústica", desc: "Exame rápido com laudo entregue na mesma semana." }
    ],
    schedule: [
      ["Segunda a sexta", "8h às 19h", "Consultório Asa Sul"],
      ["Sábado", "8h às 12h", "Atendimento familiar"],
      ["Relatório", "A cada 3 meses", "Enviado aos responsáveis"],
      ["Online", "Adultos e voz", "Sessões remotas seguras"]
    ],
    team: [
      ["Teresa Gomes", "Linguagem infantil", "Onze anos atuando com atraso de fala e leitura."],
      ["Bruno Lima", "Voz profissional", "Atende jornalistas, advogados e cantores populares."]
    ],
    quotes: [
      ["Em seis meses nosso filho passou a conversar com mais calma e ganhou confiança na escola.", "Marcos e Ana", "Asa Sul"],
      ["Parei de terminar as aulas de sexta completamente rouca.", "Prof. Juliana", "Brasília"],
      ["Comunicação clara com a família depois de cada encontro.", "Patrícia Reis", "Lago Sul"]
    ],
    faq: [
      ["Quando procurar fono para criança pequena?", "Se houver poucas palavras após os dois anos ou dificuldade frequente para ser compreendida."],
      ["Os pais participam da sessão?", "Sempre reservamos os dez minutos finais para mostrar exercícios simples para casa."],
      ["Preciso de encaminhamento médico?", "Não é obrigatório, embora trabalhemos em conjunto com pediatras e otorrinos."],
      ["Quantas sessões por semana são ideais?", "A maioria dos casos começa com uma sessão semanal bem acompanhada."]
    ]
  },
  {
    slug: "corpo-ativo-orto",
    brand: "Corpo Ativo",
    mono: "CA",
    niche: "Ortopedia e coluna",
    cat: "Saúde",
    arch: "E",
    tagline: "Ortopedia conservadora antes de pensar em cirurgia",
    blurb: "Consultas de 40 minutos com análise de exames de imagem e plano conjunto com fisioterapia.",
    price: "Consulta R$ 360",
    city: "Moinhos de Vento, Porto Alegre",
    address: "Rua Padre Chagas, 340",
    hours: "Segunda a sexta, 8h às 19h",
    phone: "(51) 3346 9210",
    lead: "Dr. Henrique Weber",
    role: "Ortopedista CRM RS",
    cta: "Marcar consulta",
    facts: [["Conduta", "Baseada em evidência"], ["Exames", "Leitura na tela"], ["Tempo", "40 minutos"]],
    items: [
      { group: "Consultas", title: "Coluna e dor lombar", price: "R$ 360", detail: "40 min", desc: "Exame físico completo e diferenciação entre dor mecânica e radicular." },
      { group: "Consultas", title: "Joelho e quadril", price: "R$ 360", detail: "40 min", desc: "Avaliação de artrose, menisco e lesões ligamentares." },
      { group: "Consultas", title: "Ombro e cotovelo", price: "R$ 360", detail: "40 min", desc: "Tendinites, impacto e recuperação de força em tarefas diárias." },
      { group: "Procedimentos", title: "Infiltração guiada", price: "Sob avaliação", detail: "Consultório", desc: "Realizada com ultrassom para maior precisão e alívio de dor." },
      { group: "Exames", title: "Segunda opinião cirúrgica", price: "R$ 420", detail: "50 min", desc: "Revisão calma de ressonâncias e alternativas não operatórias." },
      { group: "Retorno", title: "Revisão com exames", price: "Incluso", detail: "Em 30 dias", desc: "Definição do cronograma de reabilitação e retorno ao esporte." }
    ],
    schedule: [
      ["Segunda a quinta", "8h às 19h", "Consultas agendadas"],
      ["Sexta", "8h às 17h", "Retornos e infiltrações"],
      ["Urgência leve", "Encaixe", "Entorses e dores agudas"],
      ["Nota fiscal", "Reembolso", "Emitida na recepção"]
    ],
    team: [
      ["Dr. Henrique Weber", "Ortopedista", "Especialista em cirurgia do joelho e manejo conservador de dor."],
      ["Dra. Sofia Muller", "Coluna", "Atua em parceria direta com fisioterapeutas da região."]
    ],
    quotes: [
      ["Me mostraram a ressonância na tela e explicaram por que eu não precisava operar.", "Roberto Silva", "Porto Alegre"],
      ["Saí com um plano claro para voltar a caminhar sem dor no quadril.", "Lúcia Ferreira", "Bela Vista"],
      ["Atendimento pontual, direto e sem pressa.", "André Costa", "Petrópolis"]
    ],
    faq: [
      ["Devo levar exames antigos?", "Sim, traga o CD ou link de acesso às imagens, não apenas o laudo em papel."],
      ["Vocês atendem crianças?", "Focamos em adultos, atletas amadores e idosos."],
      ["A infiltração substitui a fisioterapia?", "Não. Ela ajuda a reduzir a dor para permitir o fortalecimento adequado."],
      ["Preciso de encaminhamento?", "Não, o agendamento é direto."]
    ]
  },
  {
    slug: "sono-sereno",
    brand: "Sono Sereno",
    mono: "SS",
    niche: "Medicina do sono",
    cat: "Saúde",
    arch: "C",
    tagline: "Diagnóstico real para insônia, ronco e fadiga",
    blurb: "Polissonografia domiciliar, avaliação médica do sono e terapia sem dependência de remédio.",
    price: "Consulta R$ 340",
    city: "Graças, Recife",
    address: "Rua Amélia, 480",
    hours: "Segunda a sexta, 8h às 18h",
    phone: "(81) 3427 5109",
    lead: "Dr. Rafael Cavalcanti",
    role: "Médico do sono CRM PE",
    cta: "Avaliar meu sono",
    facts: [["Exame", "Domiciliar portátil"], ["Acompanhamento", "Multidisciplinar"], ["Foco", "Causas reais"]],
    items: [
      { group: "Diagnóstico", title: "Consulta do sono", price: "R$ 340", detail: "50 min", desc: "Revisão de rotina noturna, medicamentos, ronco e cansaço diurno." },
      { group: "Diagnóstico", title: "Polissonografia em casa", price: "R$ 690", detail: "1 noite", desc: "Equipamento portátil retirado na clínica para dormir na sua própria cama." },
      { group: "Tratamento", title: "Terapia para insônia", price: "R$ 240", detail: "Sessão", desc: "Protocolo comportamental para recuperar o ritmo natural do sono." },
      { group: "Tratamento", title: "Ajuste de CPAP", price: "R$ 260", detail: "Acompanhamento", desc: "Escolha confortável de máscara e leitura mensal de dados de apneia." },
      { group: "Infantil", title: "Orientação para pais", price: "R$ 280", detail: "Online", desc: "Rotina estruturada para crianças com despertares noturnos frequentes." },
      { group: "Checkup", title: "Revisão de resultados", price: "Incluso", detail: "Em 30 dias", desc: "Explicação simples dos gráficos do exame e metas do mês." }
    ],
    schedule: [
      ["Segunda a sexta", "8h às 18h", "Retirada de equipamentos"],
      ["Devolução", "Pela manhã", "Até as 10h do dia seguinte"],
      ["Laudo", "5 dias úteis", "Entregue em PDF"],
      ["Online", "Disponível", "Acompanhamento à distância"]
    ],
    team: [
      ["Dr. Rafael Cavalcanti", "Medicina do sono", "Residência em pneumologia com certificação em medicina do sono."],
      ["Psic. Camila Reis", "Insônia crônica", "Conduz terapia cognitivo comportamental voltada para sono."]
    ],
    quotes: [
      ["Fazer o exame na minha cama evitou passar a noite inteira acordado em laboratório.", "Gustavo Mendes", "Recife"],
      ["Voltei a acordar descansado depois de tratar a apneia que eu nem sabia que tinha.", "Carlos Eduardo", "Olinda"],
      ["Saí com rotina clara de horário de tela, café e luz matinal.", "Fernanda Souza", "Casa Forte"]
    ],
    faq: [
      ["O exame domiciliar é tão preciso quanto o de clínica?", "Para investigação de ronco e apneia moderada, sim, com muito mais conforto."],
      ["Vocês prescrevem remédio logo na primeira consulta?", "Priorizamos investigar a causa e ajustar hábitos antes de recorrer a medicações contínuas."],
      ["Preciso dormir o dia inteiro no exame?", "Não, basta manter sua noite habitual com o sensor leve acoplado ao peito."],
      ["Emitem recibo para plano de saúde?", "Sim, tanto para consultas quanto para o exame domiciliar."]
    ]
  },
  {
    slug: "barba-de-ferro",
    brand: "Barba de Ferro",
    mono: "BF",
    niche: "Barbearia clássica",
    cat: "Beleza",
    arch: "F",
    tagline: "Corte masculino e barba com toalha quente",
    blurb: "Horário pontual, cadeira confortável e acabamento na navalha sem pressa.",
    price: "Corte R$ 70",
    city: "Bixiga, São Paulo",
    address: "Rua Treze de Maio, 592",
    hours: "Terça a sábado, 9h às 20h",
    phone: "(11) 3141 2290",
    lead: "Tiago Nobre",
    role: "Barbeiro mestre",
    cta: "Reservar cadeira",
    facts: [["Tempo", "45 min por corte"], ["Navalha", "Lâmina descartável"], ["Espera", "Café ou água"]],
    items: [
      { group: "Cortes", title: "Corte clássico", price: "R$ 70", detail: "45 min", desc: "Tesoura e máquina, lavagem no lavatório e finalização fosca." },
      { group: "Cortes", title: "Corte e barba", price: "R$ 120", detail: "75 min", desc: "Atendimento completo com toalha quente e bálsamo pós barba." },
      { group: "Barba", title: "Barba na toalha quente", price: "R$ 60", detail: "35 min", desc: "Espuma batida, navalha descartável e compressa fria no encerramento." },
      { group: "Barba", title: "Alinhamento rápido", price: "R$ 40", detail: "20 min", desc: "Contorno de bochecha e pescoço entre cortes." },
      { group: "Planos", title: "Clube mensal corte", price: "R$ 130", detail: "2 cortes", desc: "Agendamento prioritário em qualquer horário da semana." },
      { group: "Produtos", title: "Balm de barba", price: "R$ 54", detail: "100 ml", desc: "Fórmula seca sem cheiro doce exagerado." }
    ],
    schedule: [
      ["Terça a sexta", "9h às 20h", "Atendimento agendado"],
      ["Sábado", "9h às 18h", "Reserve até quinta"],
      ["Domingo e segunda", "Fechado", "Manutenção das ferramentas"],
      ["Pontualidade", "Tolerância 10 min", "Sem fila acumulada"]
    ],
    team: [
      ["Tiago Nobre", "Barbeiro", "Onze anos em corte clássico na tesoura e desenho de barba."],
      ["Diego Santos", "Barbeiro", "Especialista em degradê limpo e cabelos cacheados masculinos."]
    ],
    quotes: [
      ["Sentei exatamente às 18h30 marcadas e saí com o corte pronto às 19h15.", "Lucas Pereira", "Bixiga"],
      ["A toalha quente e a lâmina nova fazem toda a diferença para quem tem pele sensível.", "Henrique Dias", "Paraíso"],
      ["Ambiente limpo, conversa boa e sem música alta demais.", "Rafael Costa", "Bela Vista"]
    ],
    faq: [
      ["Atendem sem hora marcada?", "Se houver cadeira vaga na hora atendemos, mas recomendamos agendar para garantir."],
      ["Atendem crianças?", "Sim, cortes infantis a partir de seis anos com paciência e sem pressa."],
      ["Qual a forma de pagamento?", "Cartão, Pix e dinheiro direto na recepção."],
      ["Vendem produtos para usar em casa?", "Sim, pomada fosca, óleo leve e balm de barba."]
    ]
  },
  {
    slug: "fio-de-seda",
    brand: "Fio de Seda",
    mono: "FS",
    niche: "Sobrancelhas e cílios",
    cat: "Beleza",
    arch: "B",
    tagline: "Design de sobrancelha preservando o formato natural",
    blurb: "Mapeamento facial discreto, linha ou pinça e técnicas suaves para cílios.",
    price: "Design R$ 68",
    city: "Barra, Salvador",
    address: "Rua Afonso Celso, 210",
    hours: "Terça a sábado, 9h às 19h",
    phone: "(71) 3264 5110",
    lead: "Amanda Nogueira",
    role: "Especialista em design",
    cta: "Agendar horário",
    facts: [["Técnica", "Pinça e linha"], ["Material", "Descartável e estéril"], ["Resultado", "Sem excesso"]],
    items: [
      { group: "Sobrancelhas", title: "Design natural", price: "R$ 68", detail: "35 min", desc: "Limpeza precisa respeitando a espessura original do rosto." },
      { group: "Sobrancelhas", title: "Design com henna suave", price: "R$ 95", detail: "50 min", desc: "Preenchimento discreto de falhas com tom fiel ao fio." },
      { group: "Sobrancelhas", title: "Brow lamination", price: "R$ 160", detail: "60 min", desc: "Alinhamento leve dos fios mantendo movimento natural." },
      { group: "Cílios", title: "Lash lifting", price: "R$ 180", detail: "60 min", desc: "Curvatura e hidratação dos próprios cílios com duração de até seis semanas." },
      { group: "Cílios", title: "Tintura de cílios", price: "R$ 70", detail: "30 min", desc: "Realce escuro sem precisar de máscara todo dia." },
      { group: "Manutenção", title: "Remoção e nutrição", price: "R$ 55", detail: "30 min", desc: "Retirada cuidadosa de procedimentos feitos fora." }
    ],
    schedule: [
      ["Terça a sexta", "9h às 19h", "Agenda por hora marcada"],
      ["Sábado", "9h às 16h", "Último horário às 15h"],
      ["Intervalo ideal", "21 a 30 dias", "Para crescimento limpo"],
      ["Higiene", "Rigurosa", "Troca total a cada cliente"]
    ],
    team: [
      ["Amanda Nogueira", "Fundadora", "Especializada em visagismo natural e recuperação de sobrancelhas afinadas."],
      ["Juliana Costa", "Técnica em cílios", "Foco em curvatura confortável sem ardência."]
    ],
    quotes: [
      ["Minha sobrancelha voltou a crescer cheia em quatro meses seguindo a orientação dela.", "Bianca Lima", "Barra"],
      ["O lash lifting deu leveza sem parecer postiço.", "Marina Reis", "Graça"],
      ["Sala fresca, pontual e zero empurroterapia de procedimento caro.", "Camila Alves", "Ondina"]
    ],
    faq: [
      ["O lash lifting estraga o fio?", "Não, quando feito respeitando o tempo correto e o intervalo mínimo entre sessões."],
      ["Posso molhar depois do procedimento?", "Orientamos evitar vapor e água quente nas primeiras 24 horas."],
      ["Usam cera quente no rosto?", "Não, preferimos pinça e linha para evitar irritação e flacidez."],
      ["Atendem peles com alergia?", "Fazemos teste de sensibilidade rápido antes de tinturas ou lamination."]
    ]
  },
  {
    slug: "studio-cacho",
    brand: "Studio Cacho",
    mono: "SC",
    niche: "Salão para cachos e crespos",
    cat: "Beleza",
    arch: "A",
    tagline: "Corte a seco e tratamento para todas as curvaturas",
    blurb: "Atendimento individual para cabelos ondulados, cacheados e crespos com aula de finalização.",
    price: "Corte e finalização R$ 190",
    city: "Laranjeiras, Rio de Janeiro",
    address: "Rua das Laranjeiras, 380",
    hours: "Terça a sábado, 9h30 às 19h",
    phone: "(21) 2205 4418",
    lead: "Lívia Nascimento",
    role: "Especialista em curvaturas",
    cta: "Marcar avaliação",
    facts: [["Corte", "Sempre a seco"], ["Aula", "Finalização real"], ["Curvaturas", "2A até 4C"]],
    items: [
      { group: "Cortes", title: "Corte em camadas a seco", price: "R$ 190", detail: "90 min", desc: "Esculpido fio a fio para dar equilíbrio de volume e movimento." },
      { group: "Cortes", title: "Big chop acompanhado", price: "R$ 220", detail: "105 min", desc: "Transição com cuidado, conversa tranquila e guia de cuidados iniciais." },
      { group: "Tratamentos", title: "Nutrição profunda", price: "R$ 160", detail: "60 min", desc: "Óleos vegetais e reposição de maciez para cachos ressecados." },
      { group: "Tratamentos", title: "Detox do couro cabeludo", price: "R$ 140", detail: "45 min", desc: "Limpeza de acúmulo de cremes mantendo a hidratação das pontas." },
      { group: "Finalização", title: "Aula de finalização", price: "R$ 150", detail: "75 min", desc: "Você aprende na prática como secar e reativar no dia seguinte." },
      { group: "Cor", title: "Iluminação suave", price: "R$ 490", detail: "3 horas", desc: "Clareamento controlado respeitando a saúde da fibra." }
    ],
    schedule: [
      ["Terça a sexta", "9h30 às 19h", "Atendimento individual"],
      ["Sábado", "9h às 17h", "Vagas concorridas"],
      ["Preparo", "Cabelo solto e seco", "Sem elástico apertado"],
      ["Retorno", "Cada 3 meses", "Manutenção limpa"]
    ],
    team: [
      ["Lívia Nascimento", "Diretora técnica", "Nove anos dedicados exclusivamente a cortes e saúde de cachos e crespos."],
      ["Rafaela Souza", "Colorista", "Especialista em mechas iluminadas de baixo dano."]
    ],
    quotes: [
      ["Saí sabendo exatamente quanto creme usar em casa e meu cabelo mudou no dia seguinte.", "Débora Santos", "Laranjeiras"],
      ["Cortei curto pela primeira vez e amei como respeitaram o encolhimento de cada lado.", "Beatriz Costa", "Botafogo"],
      ["Atendimento acolhedor do início ao fim.", "Juliana Reis", "Flamengo"]
    ],
    faq: [
      ["Como devo chegar no dia do corte?", "De preferência lavado no dia anterior, seco e solto para o corte refletir o caimento real."],
      ["Vocês fazem alisamento ou progressiva?", "Não. Trabalhamos exclusivamente com valorização da textura natural."],
      ["Atendem crianças cacheadas?", "Sim, com horário dedicado e orientação prática para os pais."],
      ["Posso trazer meus próprios produtos?", "Pode sim, mostramos como tirar melhor proveito do que você já tem."]
    ]
  },
  {
    slug: "pele-livre-estetica",
    brand: "Pele Livre",
    mono: "PL",
    niche: "Estética facial",
    cat: "Beleza",
    arch: "D",
    tagline: "Limpeza de pele e protocolos faciais sem agressão",
    blurb: "Atendimento técnico com foco em barreira cutânea, hidratação e melhora gradual.",
    price: "Limpeza R$ 160",
    city: "Bela Vista, Porto Alegre",
    address: "Rua Carlos Trein Filho, 412",
    hours: "Segunda a sábado, 9h às 19h",
    phone: "(51) 3330 8820",
    lead: "Mariana Keller",
    role: "Esteticista facial",
    cta: "Agendar sessão",
    facts: [["Extração", "Suave e controlada"], ["Cabine", "Individual climatizada"], ["Produtos", "Sem perfume forte"]],
    items: [
      { group: "Facial", title: "Limpeza de pele completa", price: "R$ 160", detail: "75 min", desc: "Higienização, vapor leve, extração sem marcas e máscara calmante." },
      { group: "Facial", title: "Hidratação reparadora", price: "R$ 150", detail: "50 min", desc: "Ideal no inverno ou após sol para devolver conforto à pele." },
      { group: "Facial", title: "Drenagem facial", price: "R$ 135", detail: "45 min", desc: "Manobras lentas para reduzir inchaço matinal e tensão mandibular." },
      { group: "Renovação", title: "Peeling suave de verão", price: "R$ 210", detail: "45 min", desc: "Uniformização gradual sem descamação forte." },
      { group: "Pacotes", title: "Trimestre de cuidados", price: "R$ 420", detail: "3 sessões", desc: "Uma sessão por mês ajustada conforme resposta da pele." },
      { group: "Avaliação", title: "Análise facial inicial", price: "R$ 80", detail: "30 min", desc: "Abatida caso você realize o protocolo no mesmo mês." }
    ],
    schedule: [
      ["Segunda a sexta", "9h às 19h", "Atendimento individual"],
      ["Sábado", "9h às 14h", "Somente agendado"],
      ["Intervalo", "30 a 45 dias", "Entre limpezas"],
      ["Pós sessão", "Guia impresso", "Cuidados das 48 horas"]
    ],
    team: [
      ["Mariana Keller", "Esteticista", "Formação em cosmetologia com oito anos em pele sensível e acneica."],
      ["Paula Duarte", "Massoterapia facial", "Especialista em drenagem e relaxamento de ATM."]
    ],
    quotes: [
      ["Saí sem o rosto vermelho nem inchado. Dá para trabalhar normalmente no dia seguinte.", "Fernanda Alves", "Bela Vista"],
      ["A drenagem facial soltou a tensão que eu nem notava no maxilar.", "Cláudia Dias", "Moinhos"],
      ["Ambiente silencioso e atendimento muito técnico.", "Lívia Costa", "Auxiliadora"]
    ],
    faq: [
      ["Posso ir ao sol depois da limpeza?", "Recomendamos evitar sol direto por 48 horas e usar protetor diariamente."],
      ["O procedimento serve para homens?", "Sim, atendemos peles masculinas com a mesma abordagem."],
      ["Vocês indicam rotina caseira?", "Sim, sugerimos apenas os passos essenciais para seu bolso e rotina."],
      ["Posso fazer estando grávida?", "Sim, adaptamos as máscaras e evitamos ácidos contraindicados."]
    ]
  },
  {
    slug: "botanica-cabelo",
    brand: "Botânica",
    mono: "BC",
    niche: "Terapia capilar",
    cat: "Beleza",
    arch: "H",
    tagline: "Cuidado técnico para couro cabeludo e fios finos",
    blurb: "Protocolos para oleosidade, sensibilidade, descamação e recuperação após química.",
    price: "Sessão R$ 190",
    city: "Jardins, São Paulo",
    address: "Alameda Lorena, 890",
    hours: "Terça a sábado, 9h às 19h",
    phone: "(11) 3081 2245",
    lead: "Renata Almeida",
    role: "Tricologista e terapeuta",
    cta: "Agendar avaliação",
    facts: [["Diagnóstico", "Lupa digital"], ["Protocolo", "Personalizado"], ["Lavatório", "Deitado confortável"]],
    items: [
      { group: "Diagnóstico", title: "Avaliação com tricoscópio", price: "R$ 160", detail: "45 min", desc: "Imagens ampliadas do couro cabeludo e orientação de lavagem." },
      { group: "Tratamentos", title: "Desobstrução suave", price: "R$ 190", detail: "60 min", desc: "Remove resíduos acumulados sem agredir a pele sensível." },
      { group: "Tratamentos", title: "Terapia calmante", price: "R$ 210", detail: "60 min", desc: "Compressas vegetais para coceira, vermelhidão e descamação." },
      { group: "Tratamentos", title: "Fortalecimento de haste", price: "R$ 230", detail: "75 min", desc: "Indicado para fios quebradiços após tinturas ou uso diário de chapinha." },
      { group: "Pacote", title: "Ciclo 4 sessões", price: "R$ 720", detail: "Mensal", desc: "Acompanhamento quinzenal com reavaliação fotográfica." },
      { group: "Acesso", title: "Escovação final", price: "Inclusa", detail: "Temperatura branda", desc: "Secagem cuidadosa ao término de cada protocolo." }
    ],
    schedule: [
      ["Terça a sexta", "9h às 19h", "Cabines individuais"],
      ["Sábado", "9h às 16h", "Horário reservado"],
      ["Acompanhamento", "Registro em foto", "Evolução real"],
      ["Parcerias", "Dermatologistas", "Encaminhamento quando necessário"]
    ],
    team: [
      ["Renata Almeida", "Terapeuta capilar", "Atuação conjunta com clínicas dermatológicas há sete anos."],
      ["Beatriz Gomes", "Assistente técnica", "Especialista em massagem craniana e secagem de baixo calor."]
    ],
    quotes: [
      ["Acabou a coceira que me incomodava havia meses logo na segunda sessão.", "Marcos Ribeiro", "Jardins"],
      ["Gostei da honestidade em encaminhar para médico quando precisei de exame de sangue.", "Patrícia Dias", "Pinheiros"],
      ["O lavatório é silencioso e realmente relaxante.", "Ana Paula", "Itaim"]
    ],
    faq: [
      ["Terapia capilar substitui dermatologista?", "Não. Trabalhamos em complemento aos cuidados médicos e encaminhamos sempre que necessário."],
      ["Posso fazer logo depois de pintar o cabelo?", "Orientamos aguardar sete dias após coloração para equilibrar a pele."],
      ["Vocês tratam queda masculina?", "Atendemos homens e mulheres com protocolos de saúde do couro cabeludo."],
      ["Devo lavar o cabelo no dia da avaliação?", "O ideal é manter um dia sem lavar para avaliar a oleosidade natural."]
    ]
  },
  {
    slug: "foco-natacao",
    brand: "Foco Natação",
    mono: "FN",
    niche: "Escola de natação",
    cat: "Fitness",
    arch: "E",
    tagline: "Natação técnica em piscina aquecida e ozonizada",
    blurb: "Aulas para adultos iniciantes, aperfeiçoamento dos quatro estilos e preparo para águas abertas.",
    price: "Mensalidade R$ 280",
    city: "Vila Madalena, São Paulo",
    address: "Rua Harmonia, 890",
    hours: "Segunda a sábado, 6h às 21h",
    phone: "(11) 3032 5509",
    lead: "Prof. Caio Mendes",
    role: "Treinador CREF 4",
    cta: "Agendar aula teste",
    facts: [["Água", "29 graus e ozônio"], ["Raia", "25 metros"], ["Turma", "Máximo 5 por raia"]],
    items: [
      { group: "Adultos", title: "Iniciante sem medo", price: "R$ 280", detail: "2x semana", desc: "Respiração, flutuação e confiança na água rasa em turmas tranquilas." },
      { group: "Adultos", title: "Aperfeiçoamento", price: "R$ 280", detail: "2x semana", desc: "Correção de braçada, pernada e virada em todos os estilos." },
      { group: "Performance", title: "Águas abertas e triatlo", price: "R$ 340", detail: "3x semana", desc: "Planilha de ritmo, navegação e economia de energia para provas." },
      { group: "Livre", title: "Raia livre", price: "R$ 210", detail: "Mensal", desc: "Acesso nos horários intermediários para nadar sua própria série." },
      { group: "Individual", title: "Aula particular", price: "R$ 130", detail: "45 min", desc: "Análise de técnica e plano de correção imediato." },
      { group: "Infantil", title: "A partir de 4 anos", price: "R$ 260", detail: "2x semana", desc: "Segurança aquática com professor sempre dentro da água." }
    ],
    schedule: [
      ["06h às 09h", "Segunda a sexta", "Treino e raias rápidas"],
      ["12h às 14h", "Segunda a sexta", "Turmas de almoço"],
      ["18h às 21h", "Segunda a sexta", "Iniciantes e evolução"],
      ["08h às 12h", "Sábado", "Aulas livres e técnicas"]
    ],
    team: [
      ["Caio Mendes", "Coordenador", "Ex nadador universitário com doze anos de ensino técnico."],
      ["Helena Soares", "Professora", "Especialista em perder o medo da água na fase adulta."]
    ],
    quotes: [
      ["Aprendi a nadar aos 34 anos sem sentir vergonha na raia.", "Fernanda Costa", "Vila Madalena"],
      ["A água ozonizada não deixa cheiro forte de cloro nos olhos nem na pele.", "Eduardo Lima", "Pinheiros"],
      ["Com cinco pessoas por raia ninguém precisa parar no meio da série.", "Marcelo Dias", "Perdizes"]
    ],
    faq: [
      ["Preciso saber nadar para entrar?", "Não, temos turmas dedicadas do zero em área de profundidade confortável."],
      ["A piscina é coberta?", "Sim, coberta e climatizada o ano inteiro a 29 graus."],
      ["Como funciona o vestiário?", "Duchas quentes individuais e secadores de cabelo disponíveis."],
      ["Preciso levar atestado médico?", "Solicitamos atestado simples ou questionário de saúde no ato da matrícula."]
    ]
  },
  {
    slug: "pulso-corrida",
    brand: "Pulso Corrida",
    mono: "PC",
    niche: "Assessoria de corrida",
    cat: "Fitness",
    arch: "D",
    tagline: "Planilha semanal e treino em grupo no parque",
    blurb: "Do primeiro 5 km à maratona com acompanhamento de ritmo, fortalecimento e provas alvo.",
    price: "R$ 210 por mês",
    city: "Ibirapuera, São Paulo",
    address: "Encontro Portão 7",
    hours: "Terça, quinta e sábado",
    phone: "(11) 98440 2120",
    lead: "Prof. André Freitas",
    role: "Treinador de corrida",
    cta: "Testar um treino",
    facts: [["Grupos", "Por ritmo real"], ["Planilha", "Semanal online"], ["Apoio", "Água e guarda volume"]],
    items: [
      { group: "Planos", title: "Online individual", price: "R$ 160", detail: "Mensal", desc: "Planilha ajustada ao seu relógio e retorno toda sexta feira." },
      { group: "Planos", title: "Presencial no parque", price: "R$ 210", detail: "Mensal", desc: "Três encontros semanais com tenda de hidratação e treinador na pista." },
      { group: "Planos", title: "Ciclo Maratona", price: "R$ 260", detail: "16 semanas", desc: "Controle de volume longo, nutrição de prova e simulados." },
      { group: "Complemento", title: "Educativos de técnica", price: "Incluso", detail: "Terça feira", desc: "Exercícios de cadência e economia de passada antes do tiro." },
      { group: "Avaliação", title: "Teste de 3 km", price: "Incluso", detail: "Trimestral", desc: "Define zonas reais de esforço para não treinar forte demais todo dia." },
      { group: "Provas", title: "Tenda em provas alvo", price: "Incluso", detail: "Calendário SP", desc: "Ponto de encontro com guarda volume e frutas." }
    ],
    schedule: [
      ["Terça e quinta", "06h15 e 19h15", "Tiros e ritmo no parque"],
      ["Sábado", "06h30", "Treino longo progressivo"],
      ["Planilha", "Todo domingo", "Liberada no aplicativo"],
      ["Tenda", "Portão 7", "Água gelada e isotônico"]
    ],
    team: [
      ["André Freitas", "Head coach", "Prepara corredores amadores há onze anos com foco em constância."],
      ["Camila Alves", "Treinadora", "Responsável pela turma de iniciantes e transição caminhada corrida."]
    ],
    quotes: [
      ["Saí do sofá para completar 10 km em seis meses sem nenhuma lesão.", "Juliana Martins", "Moema"],
      ["A turma das 6h15 faz a gente acordar animado mesmo no frio.", "Rafael Souza", "Vila Mariana"],
      ["Parar de correr no limite todo dia melhorou meu tempo na meia maratona.", "Bruno Gomes", "Itaim"]
    ],
    faq: [
      ["Preciso ter relógio GPS caro?", "Não. Um aplicativo gratuito no celular já resolve para os primeiros meses."],
      ["E se chover no dia do treino?", "A tenda mantém o ponto de encontro; só suspendemos em caso de raios ou vento forte."],
      ["Vocês aceitam quem nunca correu?", "Sim, o grupo inicial alterna trote leve e caminhada nas primeiras oito semanas."],
      ["Onde deixo mochila e chave?", "Nossa tenda tem guarda volume com responsável presente durante todo o treino."]
    ]
  },
  {
    slug: "arte-suave-bjj",
    brand: "Arte Suave",
    mono: "AS",
    niche: "Academia de jiu jitsu",
    cat: "Fitness",
    arch: "F",
    tagline: "Jiu jitsu técnico para iniciantes e graduados",
    blurb: "Tatame higienizado após cada aula, turmas separadas por nível e ambiente respeitoso.",
    price: "Mensalidade R$ 240",
    city: "Vila Leopoldina, São Paulo",
    address: "Rua Guaipá, 420",
    hours: "Segunda a sábado, 7h às 21h30",
    phone: "(11) 3832 6190",
    lead: "Mestre Gabriel Costa",
    role: "Faixa preta 3º grau",
    cta: "Agendar aula experimental",
    facts: [["Tatame", "Higienizado todo turno"], ["Turma", "Iniciantes separado"], ["Kimono", "Empréstimo na 1ª aula"]],
    items: [
      { group: "Turmas", title: "Fundamentos", price: "R$ 240", detail: "Mensal", desc: "Aulas focadas em postura, defesas e movimentação para faixa branca." },
      { group: "Turmas", title: "Todos os níveis", price: "R$ 270", detail: "Livre", desc: "Acesso às turmas com kimono e no gi em qualquer horário da grade." },
      { group: "Turmas", title: "Feminino", price: "R$ 240", detail: "2x semana", desc: "Turma conduzida por instrutora com foco em técnica e autodefesa." },
      { group: "Turmas", title: "Infantil 6 a 12 anos", price: "R$ 210", detail: "2x semana", desc: "Coordenação, disciplina leve e respeito ao colega de treino." },
      { group: "Extra", title: "Aula particular", price: "R$ 150", detail: "60 min", desc: "Ajuste individual de jogo, passagem ou defesa de guarda." },
      { group: "Extra", title: "Kimono reserva", price: "Grátis", detail: "Primeira aula", desc: "Emprestamos tamanho adequado para você testar antes de comprar." }
    ],
    schedule: [
      ["07h00", "Segunda, quarta e sexta", "Treino matinal"],
      ["12h15", "Terça e quinta", "Aula expressa"],
      ["19h e 20h15", "Segunda a sexta", "Fundamentos e avançado"],
      ["10h00", "Sábado", "Treino aberto"]
    ],
    team: [
      ["Gabriel Costa", "Professor principal", "Quinze anos ensinando jiu jitsu técnico com foco em longevidade no tatame."],
      ["Aline Tavares", "Professora", "Faixa preta responsável pela turma feminina e infantil."]
    ],
    quotes: [
      ["Nunca tinha pisado em tatame e fui recebido sem ego nem grosseria.", "Marcos Paulo", "Vila Leopoldina"],
      ["A turma de fundamentos ensina o porquê de cada pegada antes do treino livre.", "Diego Lima", "Lapa"],
      ["O vestiário e o tatame estão sempre limpos.", "Paula Mendes", "Pinheiros"]
    ],
    faq: [
      ["Qual o risco de lesão para iniciantes?", "As aulas de fundamentos priorizam controle e ritmo seguro com orientação constante."],
      ["Preciso comprar kimono antes de testar?", "Não, emprestamos um kimono higienizado na sua primeira visita."],
      ["A academia participa de campeonatos?", "Apenas quem tem interesse. Boa parte da turma treina por saúde e hobby."],
      ["Qual a regra de higiene do kimono?", "Uso obrigatório de kimono limpo a cada treino e unhas aparadas."]
    ]
  },
  {
    slug: "casa-do-gato",
    brand: "Casa do Gato",
    mono: "CG",
    niche: "Hotel e clínica felina",
    cat: "Pets",
    arch: "H",
    tagline: "Hospedagem exclusiva para gatos sem barulho",
    blurb: "Suítes verticais individuais, sem contato entre famílias e atualização com foto diária.",
    price: "Diária R$ 110",
    city: "Jardim Botânico, Rio de Janeiro",
    address: "Rua Jardim Botânico, 712",
    hours: "Recepção com hora marcada",
    phone: "(21) 2259 8840",
    lead: "Dra. Camila Rocha",
    role: "Veterinária felina",
    cta: "Reservar suíte",
    facts: [["Exclusivo", "Zero cães no local"], ["Suítes", "Verticais com rede"], ["Fotos", "Boletim todo dia"]],
    items: [
      { group: "Hospedagem", title: "Suíte Individual", price: "R$ 110", detail: "Por diária", desc: "Prateleiras altas, esconderijo, caixa de areia fechada e janela telada." },
      { group: "Hospedagem", title: "Suíte Família", price: "R$ 165", detail: "Até 2 gatos", desc: "Espaço amplo interligado para irmãos que gostam de dormir juntos." },
      { group: "Hospedagem", title: "Medicação assistida", price: "R$ 25", detail: "Por dia", desc: "Aplicação de comprimidos ou insulina feita pela equipe veterinária." },
      { group: "Clínica", title: "Consulta felina", price: "R$ 210", detail: "45 min", desc: "Atendimento sem pressa com feromônio ambiental e balança aquecida." },
      { group: "Visita", title: "Cat sitter domiciliar", price: "R$ 95", detail: "Por visita", desc: "Para gatos que preferem ficar em casa durante viagens curtas." },
      { group: "Checkup", title: "Avaliação pré viagem", price: "R$ 140", detail: "Checklist", desc: "Garante carteira em dia antes do embarque ou hospedagem." }
    ],
    schedule: [
      ["Check in e out", "10h às 18h", "Com hora marcada"],
      ["Boletim", "Todo fim de tarde", "Foto e relato de apetite"],
      ["Segurança", "Dupla porta", "Todas as telas reforçadas"],
      ["Vacinas", "Obrigatórias", "Quádrupla e antirrábica"]
    ],
    team: [
      ["Camila Rocha", "Responsável técnica", "Veterinária dedicada à medicina e bem estar felino há nove anos."],
      ["Sofia Almeida", "Cuidadora chefe", "Acompanha adaptação, brincadeira e alimentação de cada hóspede."]
    ],
    quotes: [
      ["Viajei por dez dias tranquila sabendo que minha gata comeu e dormiu bem todo dia.", "Beatriz Gomes", "Jardim Botânico"],
      ["As suítes com prateleiras altas fazem o gato relaxar muito mais rápido.", "Lucas Ferreira", "Gávea"],
      ["A equipe aplicou o remédio diário do meu gato sênior sem trauma.", "Renata Costa", "Lagoa"]
    ],
    faq: [
      ["Os gatos ficam soltos juntos?", "Não. Cada família tem sua suíte privativa para evitar brigas e transmissão de doenças."],
      ["Devo levar a ração de casa?", "Sim, manter a alimentação habitual evita desconforto intestinal na viagem."],
      ["Exigem teste FIV e FeLV?", "Solicitamos exames recentes ou mantemos manejo totalmente isolado."],
      ["Com quanta antecedência reservar feriado?", "Para Natal, Ano Novo e Carnaval recomendamos reserva com dois meses de antecedência."]
    ]
  },
  {
    slug: "passo-firme-adestra",
    brand: "Passo Firme",
    mono: "PF",
    niche: "Adestramento positivo",
    cat: "Pets",
    arch: "D",
    tagline: "Adestramento em casa com foco em convivência",
    blurb: "Passeio sem puxar guia, adaptação de filhotes e controle de latidos sem punição física.",
    price: "Aula R$ 170",
    city: "Pinheiros e zona oeste, São Paulo",
    address: "Atendimento em domicílio",
    hours: "Segunda a sábado, 8h às 19h",
    phone: "(11) 97210 6630",
    lead: "Pedro Tavares",
    role: "Educador canino",
    cta: "Agendar avaliação",
    facts: [["Método", "Reforço positivo"], ["Local", "Na sua casa"], ["Guia", "Resumo após aula"]],
    items: [
      { group: "Filhotes", title: "Primeiros passos", price: "R$ 620", detail: "4 aulas", desc: "Xixi no lugar certo, mordidinhas, rotina de sono e preparo para passeio." },
      { group: "Adultos", title: "Passeio sem puxar", price: "R$ 640", detail: "4 aulas", desc: "Treino na rua do seu bairro para caminhar tranquilo e atento." },
      { group: "Adultos", title: "Reatividade e latidos", price: "R$ 980", detail: "6 aulas", desc: "Plano gradual para encontros com visitas, campainha e outros cães." },
      { group: "Avulsa", title: "Avaliação comportamental", price: "R$ 170", detail: "75 min", desc: "Leitura da rotina e plano escrito com prioridades reais." },
      { group: "Extra", title: "Adaptação de bebê", price: "R$ 520", detail: "3 aulas", desc: "Prepara o cachorro antes da chegada de recém nascido em casa." },
      { group: "Online", title: "Consultoria por vídeo", price: "R$ 150", detail: "60 min", desc: "Para quem mora fora de São Paulo e quer orientação prática." }
    ],
    schedule: [
      ["Segunda a sexta", "8h às 19h", "Visitas domiciliares"],
      ["Sábado", "8h às 13h", "Treinos de parque"],
      ["Resumo", "PDF curto", "Exercícios para a semana"],
      ["Suporte", "Entre aulas", "Dúvidas rápidas em vídeo"]
    ],
    team: [
      ["Pedro Tavares", "Educador canino", "Oito anos atuando exclusivamente com reforço positivo e bem estar."],
      ["Ana Clara", "Especialista em filhotes", "Atende famílias adotando cães adultos e filhotes."]
    ],
    quotes: [
      ["Finalmente consigo caminhar com minha labradora sem voltar com o ombro doendo.", "Ricardo Dias", "Pinheiros"],
      ["O plano para receber nosso bebê funcionou tão bem que a adaptação foi tranquila.", "Camila e Leo", "Vila Madalena"],
      ["Nunca usaram bronca agressiva nem enforcador. Nosso cão adora quando ele chega.", "Sofia Alves", "Perdizes"]
    ],
    faq: [
      ["Vocês usam coleira de choque ou enforcador?", "De forma alguma. Trabalhamos apenas com motivação, manejo ambiental e reforço positivo."],
      ["A família precisa participar da aula?", "Sim, ensinamos as pessoas a manter os sinais claros durante toda a semana."],
      ["Cães idosos ainda aprendem?", "Sim, qualquer idade responde bem quando o treino respeita o ritmo e a disposição física."],
      ["Atendem quais bairros?", "Pinheiros, Vila Madalena, Perdizes, Pompeia, Jardins e Alto de Pinheiros."]
    ]
  },
  {
    slug: "codigo-pratico",
    brand: "Código Prático",
    mono: "CP",
    niche: "Escola de programação",
    cat: "Educação",
    arch: "G",
    tagline: "Programação web com código revisado toda semana",
    blurb: "Formação enxuta em HTML, CSS, JavaScript e Node com projetos reais no ar.",
    price: "R$ 490 por mês",
    city: "Online ao vivo",
    address: "Turmas noturnas",
    hours: "Segunda e quarta, 19h às 21h",
    phone: "oi@codigopratico.demo",
    lead: "Lucas Oliveira",
    role: "Engenheiro e instrutor",
    cta: "Conhecer a próxima turma",
    facts: [["Duração", "24 semanas"], ["Turma", "Máximo 18 alunos"], ["Projetos", "6 publicados"]],
    items: [
      { group: "Trilha", title: "Base da web", price: "Mês 1 e 2", detail: "HTML e CSS", desc: "Semântica, layouts responsivos, formulários e publicação real." },
      { group: "Trilha", title: "JavaScript prático", price: "Mês 3 e 4", detail: "Lógica", desc: "Estado, eventos, consumo de APIs e depuração no navegador." },
      { group: "Trilha", title: "Servidor e banco", price: "Mês 5 e 6", detail: "Node e SQL", desc: "Rotas seguras, autenticação simples e deploy em produção." },
      { group: "Planos", title: "Turma ao vivo", price: "R$ 490", detail: "Por mês", desc: "Duas aulas semanais em vídeo mais revisão individual de pull request." },
      { group: "Planos", title: "Acesso gravado", price: "R$ 140", detail: "Por mês", desc: "Aulas organizadas e exercícios práticos para estudar no seu ritmo." },
      { group: "Apoio", title: "Simulado técnico", price: "Incluso", detail: "Final do curso", desc: "Revisão de currículo e entrevista prática de código." }
    ],
    schedule: [
      ["Segunda e quarta", "19h às 21h", "Aula prática ao vivo"],
      ["Sexta", "Entrega", "Revisão de código escrita"],
      ["Sábado", "10h às 11h30", "Plantão opcional de dúvidas"],
      ["Pausa", "Livre", "Cancele quando precisar"]
    ],
    team: [
      ["Lucas Oliveira", "Instrutor", "Dez anos construindo aplicações web e mentorando desenvolvedores júniores."],
      ["Mariana Souza", "Revisora", "Analisa legibilidade, acessibilidade e testes de cada entrega."]
    ],
    quotes: [
      ["A revisão escrita nos meus pull requests me ensinou mais do que anos de vídeo solto.", "Felipe Alves", "Turma 11"],
      ["Terminei o curso com quatro projetos simples e funcionais no ar.", "Beatriz Costa", "Turma 12"],
      ["Sem promessa de salário rápido, só ensino técnico honesto.", "Gabriel Dias", "Turma 10"]
    ],
    faq: [
      ["Preciso saber matemática avançada?", "Não. A base do curso é lógica de problema, organização e leitura atenta."],
      ["As aulas ficam gravadas?", "Sim, todas as turmas ao vivo têm gravação liberada na manhã seguinte."],
      ["Qual computador é necessário?", "Qualquer notebook simples com navegador atualizado e editor leve."],
      ["Prometem emprego ao final?", "Não. Ensinamos fundamento sólido e ajudamos a apresentar bem seu portfólio."]
    ]
  },
  {
    slug: "oficina-texto",
    brand: "Oficina Texto",
    mono: "OT",
    niche: "Curso de escrita e redação",
    cat: "Educação",
    arch: "B",
    tagline: "Escrita clara para trabalho, livros e artigos",
    blurb: "Leitura comentada em grupo pequeno para cortar excessos e organizar argumentos.",
    price: "R$ 320 por mês",
    city: "Online e Higienópolis",
    address: "Rua Ceará, 210",
    hours: "Turmas semanais",
    phone: "oficina@texto.demo",
    lead: "Inês Duarte",
    role: "Editora e professora",
    cta: "Garantir vaga",
    facts: [["Turma", "10 participantes"], ["Correção", "Linha a linha"], ["Encontros", "2 horas semanais"]],
    items: [
      { group: "Cursos", title: "Escrita direta no trabalho", price: "R$ 320", detail: "4 encontros", desc: "Emails, relatórios e propostas curtas que as pessoas realmente leem." },
      { group: "Cursos", title: "Não ficção e ensaio", price: "R$ 380", detail: "6 encontros", desc: "Estrutura de artigo, apuração básica e revisão de estilo." },
      { group: "Cursos", title: "Crônica e narrativa", price: "R$ 380", detail: "6 encontros", desc: "Observação do cotidiano, ritmo de frase e corte de clichês." },
      { group: "Editorial", title: "Leitura crítica de livro", price: "R$ 1.800", detail: "Parecer", desc: "Análise estrutural de manuscrito até duzentas páginas." },
      { group: "Editorial", title: "Revisão de texto", price: "R$ 18", detail: "Por lauda", desc: "Gramática, clareza e consistência terminológica." },
      { group: "Aberto", title: "Clube de leitura", price: "R$ 95", detail: "Mensal", desc: "Um livro por mês com foco na construção de texto." }
    ],
    schedule: [
      ["Terça", "19h30 às 21h30", "Turma online ao vivo"],
      ["Quinta", "19h às 21h", "Presencial em Higienópolis"],
      ["Envio de texto", "Até segunda", "Para leitura do grupo"],
      ["Material", "Digital", "Apostila curta sem encheção"]
    ],
    team: [
      ["Inês Duarte", "Editora", "Trabalhou quinze anos em redações e editoras independentes."],
      ["Tomás Prado", "Revisor", "Conduz oficinas de clareza para equipes corporativas."]
    ],
    quotes: [
      ["Meus relatórios caíram pela metade de tamanho e ficaram muito mais claros.", "André Nogueira", "Gerente de produto"],
      ["Perdi o vício de adjetivos e frases longas que não diziam nada.", "Fernanda Lima", "Arquiteta"],
      ["A leitura coletiva é respeitosa e muito precisa.", "Paula Reis", "Jornalista"]
    ],
    faq: [
      ["Preciso ter hábito de escrever?", "Não, o curso foi pensado tanto para quem trava diante da página quanto para quem já escreve."],
      ["Qual o tamanho dos exercícios?", "Entre uma e duas páginas por semana, compatível com rotina cheia."],
      ["Vocês atendem equipes de empresa?", "Sim, montamos oficina fechada de quatro encontros usando textos reais da própria empresa."],
      ["As aulas são gravadas?", "Os encontros expositivos sim; a leitura dos textos do grupo fica restrita aos presentes."]
    ]
  },
  {
    slug: "lucas-farias-video",
    brand: "Lucas Farias",
    mono: "LF",
    niche: "Diretor de fotografia e vídeo",
    cat: "Portfólio",
    arch: "F",
    tagline: "Filmes curtos, documentários e cobertura de marca",
    blurb: "Captação limpa, som direto cuidado e edição sem cortes frenéticos.",
    price: "Projetos a partir de R$ 5.500",
    city: "São Paulo e viagens",
    address: "Estúdio na Barra Funda",
    hours: "Agenda mensal",
    phone: "(11) 99210 3409",
    lead: "Lucas Farias",
    role: "Diretor e cinegrafista",
    cta: "Discutir filme",
    facts: [["Captação", "4K cinema"], ["Áudio", "Captação dupla"], ["Entrega", "Versão longa e cortes"]],
    items: [
      { group: "Filmes", title: "Filme institucional curto", price: "R$ 5.500", detail: "Até 2 min", desc: "Um dia de gravação, trilha licenciada, cor e legendas." },
      { group: "Filmes", title: "Retrato de ofício", price: "R$ 7.200", detail: "Documental", desc: "Acompanha o trabalho real de chefs, arquitetos, artesãos e oficinas." },
      { group: "Filmes", title: "Cobertura de evento", price: "R$ 4.800", detail: "8 horas", desc: "Resumo editado com falas principais entregue em cinco dias úteis." },
      { group: "Pós", title: "Pacote de cortes verticais", price: "R$ 2.100", detail: "4 vídeos", desc: "Adaptação limpa de material já gravado com legenda discreta." },
      { group: "Pós", title: "Colorização", price: "R$ 1.800", detail: "Por obra", desc: "Tratamento natural de cor respeitando pele e luz ambiente." },
      { group: "Diária", title: "Diária de câmera", price: "R$ 2.900", detail: "Sem edição", desc: "Direção de fotografia e equipamento próprio para produtoras." }
    ],
    schedule: [
      ["Pré produção", "1 semana", "Roteiro enxuto e locações"],
      ["Gravação", "1 a 2 dias", "Equipe enxuta de 2 pessoas"],
      ["Primeiro corte", "5 dias úteis", "Link privado para notas"],
      ["Finalização", "10 dias úteis", "Arquivos em alta"]
    ],
    team: [
      ["Lucas Farias", "Direção e câmera", "Dez anos filmando documentários curtos e projetos autorais."],
      ["Gabriel Reis", "Som e montagem", "Responsável por captação limpa e ritmo de edição."]
    ],
    quotes: [
      ["Não parece propaganda artificial; conseguiu mostrar o dia a dia real da nossa oficina.", "Sérgio Mendes", "Madeira Viva"],
      ["Equipe discreta que gravou o evento inteiro sem atrapalhar a plateia.", "Prisma", "São Paulo"],
      ["Entregaram os arquivos organizados e com duas rodadas rápidas de ajuste.", "Marina Tavares", "Arquiteta"]
    ],
    faq: [
      ["A trilha sonora tem direitos liberados?", "Sim, todas as músicas são licenciadas para site e redes sociais."],
      ["Vocês atendem fora de São Paulo?", "Sim, com custos de deslocamento cotados de forma separada e transparente."],
      ["Preciso ter roteiro pronto?", "Não, montamos o roteiro juntos após uma conversa de trinta minutos."],
      ["Quantas revisões estão inclusas?", "Duas rodadas organizadas de ajuste após o primeiro corte."]
    ]
  },
  {
    slug: "clara-mendes-ilustra",
    brand: "Clara Mendes",
    mono: "CM",
    niche: "Ilustradora editorial",
    cat: "Portfólio",
    arch: "C",
    tagline: "Ilustração autoral para livros, revistas e rótulos",
    blurb: "Traço feito à mão em nanquim, guache e cor digital com entregas pontuais.",
    price: "A partir de R$ 1.200",
    city: "Belo Horizonte e remoto",
    address: "Ateliê independente",
    hours: "Agenda por projeto",
    phone: "clara@ilustra.demo",
    lead: "Clara Mendes",
    role: "Ilustradora",
    cta: "Encomendar ilustração",
    facts: [["Técnica", "Nanquim e guache"], ["Licença", "Uso comercial claro"], ["Prazo", "7 a 20 dias"]],
    items: [
      { group: "Editorial", title: "Vinheta de artigo", price: "R$ 1.200", detail: "5 dias", desc: "Ilustração única para coluna, ensaio ou capa de newsletter." },
      { group: "Editorial", title: "Capa de livro", price: "R$ 3.400", detail: "15 dias", desc: "Dois rafes iniciais, arte final em alta e separação para gráfica." },
      { group: "Marca", title: "Série para embalagens", price: "R$ 4.800", detail: "Até 4 artes", desc: "Linguagem coesa para cafés, chocolates, vinhos ou cosméticos." },
      { group: "Marca", title: "Mapa ilustrado", price: "R$ 2.900", detail: "Sob medida", desc: "Ideal para pousadas, bairros culturais e guias de viagem." },
      { group: "Prints", title: "Gravura assinada A3", price: "R$ 280", detail: "Tiragem curta", desc: "Impressão em papel algodão 310 g numerada." },
      { group: "Licença", title: "Expansão de uso", price: "Sob consulta", detail: "Anual", desc: "Cessão para novas mídias ou mercados internacionais." }
    ],
    schedule: [
      ["Briefing", "2 dias", "Referências e formato"],
      ["Rafe", "4 dias", "Esboço para aprovação"],
      ["Arte final", "7 dias", "Cor e textura"],
      ["Fechamento", "CMYK e RGB", "Pronto para gráfica e web"]
    ],
    team: [
      ["Clara Mendes", "Ilustradora", "Publicou trabalhos em editoras independentes e revistas culturais brasileiras."]
    ],
    quotes: [
      ["Captou o tom do livro logo no primeiro esboço a lápis.", "Editora Ponte", "BH"],
      ["Os rótulos ficaram reconhecíveis mesmo de longe na prateleira.", "Ponto Três", "São Paulo"],
      ["Pontual e organizada com prazos editoriais curtos.", "Revista Calma", "Curitiba"]
    ],
    faq: [
      ["Como funciona a cessão de direitos?", "O orçamento sempre especifica mídia, prazo e território de uso da arte."],
      ["Posso pedir alteração depois de aprovado o rafe?", "Pequenos ajustes de cor estão inclusos; mudanças de conceito têm custo extra."],
      ["Você envia a obra original física?", "Sim, sob consulta quando o trabalho é executado em guache sobre papel."],
      ["Qual formato de entrega?", "TIFF em 300 dpi, PNG com fundo transparente e versão web."]
    ]
  },
  {
    slug: "helena-costa-ux",
    brand: "Helena Costa",
    mono: "HC",
    niche: "Product designer",
    cat: "Portfólio",
    arch: "G",
    tagline: "Design de produto digital para times de engenharia",
    blurb: "Fluxos complexos simplificados, protótipos testáveis e sistemas fáceis de implementar.",
    price: "Consultoria sob consulta",
    city: "Remoto",
    address: "Florianópolis e Europa",
    hours: "Segunda a sexta",
    phone: "helena@costaux.demo",
    lead: "Helena Costa",
    role: "Staff product designer",
    cta: "Falar sobre projeto",
    facts: [["Atuação", "SaaS e fintech"], ["Idiomas", "PT e EN"], ["Entrega", "Figma documentado"]],
    items: [
      { group: "Produto", title: "Redesenho de fluxo crítico", price: "R$ 12.000", detail: "4 semanas", desc: "Cadastro, checkout ou painel principal com menos atrito e erro." },
      { group: "Produto", title: "MVP de aplicativo", price: "R$ 18.000", detail: "6 semanas", desc: "Arquitetura de telas, protótipo navegável e guia para desenvolvimento." },
      { group: "Auditoria", title: "Diagnóstico de usabilidade", price: "R$ 5.200", detail: "2 semanas", desc: "Lista priorizada de problemas reais em telas já publicadas." },
      { group: "Pesquisa", title: "Rodada de entrevistas", price: "R$ 6.800", detail: "8 usuários", desc: "Roteiro, moderação e síntese com decisões acionáveis." },
      { group: "Sistemas", title: "Organização de componentes", price: "R$ 9.500", detail: "4 semanas", desc: "Estados completos, contraste e regras claras de espaçamento." },
      { group: "Advisory", title: "Acompanhamento mensal", price: "R$ 6.000", detail: "Part time", desc: "Crítica de design semanal junto aos designers internos." }
    ],
    schedule: [
      ["Semana 1", "Contexto", "Métricas e entrevistas"],
      ["Semana 2 e 3", "Prototipagem", "Testes com usuários reais"],
      ["Semana 4", "Handoff", "Estados e casos de borda"],
      ["Agenda", "1 vaga", "Próximo mês"]
    ],
    team: [
      ["Helena Costa", "Product designer", "Nove anos trabalhando em produtos financeiros, saúde e gestão."]
    ],
    quotes: [
      ["Reduzimos pela metade os chamados de suporte no fluxo de faturamento.", "Nuvem ERP", "Cliente"],
      ["Documenta cada estado de erro e lista vazia antes de passar para o dev.", "Lucas Oliveira", "Engenharia"],
      ["Trabalho direto, assíncrono e sem apresentações intermináveis.", "Time Raiz", "Remoto"]
    ],
    faq: [
      ["Você faz código ou apenas design?", "Entrego design e protótipos interativos prontos para engenharia, com bom domínio de HTML e CSS."],
      ["Atende startups em estágio inicial?", "Sim, desde que o escopo inicial esteja bem definido."],
      ["Como funcionam as reuniões?", "Duas reuniões curtas por semana e acompanhamento diário por escrito."],
      ["Trabalha por hora ou projeto fechado?", "Preferencialmente por escopo fechado com etapas claras."]
    ]
  },
  {
    slug: "vereda-contabil",
    brand: "Vereda Contábil",
    mono: "VC",
    niche: "Contabilidade para PJ e PME",
    cat: "Serviços",
    arch: "C",
    tagline: "Contabilidade clara para prestadores e empresas",
    blurb: "Abertura de CNPJ, folha, imposto em dia e resposta rápida sem fila de robô.",
    price: "A partir de R$ 290 por mês",
    city: "Bela Vista, São Paulo",
    address: "Avenida Brigadeiro Luís Antônio, 2040",
    hours: "Segunda a sexta, 8h30 às 18h",
    phone: "(11) 3284 9912",
    lead: "Cont. Roberto Almeida",
    role: "Contador CRC SP",
    cta: "Falar com contador",
    facts: [["Resposta", "Até 4 horas úteis"], ["Abertura", "Sem honorário anual"], ["Foco", "Serviços e tech"]],
    items: [
      { group: "Planos", title: "PJ de serviços", price: "R$ 290", detail: "Mensal", desc: "Emissão de guias, pró labore, declaração anual e suporte direto." },
      { group: "Planos", title: "Pequena empresa", price: "R$ 690", detail: "Até 5 func", desc: "Contabilidade completa, folha de pagamento e conciliação bancária." },
      { group: "Planos", title: "Comércio e estoque", price: "R$ 980", detail: "Mensal", desc: "Apuração fiscal, notas de entrada e saída e balancete trimestral." },
      { group: "Avulsos", title: "Abertura de empresa", price: "R$ 650", detail: "Mais taxas", desc: "Contrato social, registro na junta e enquadramento tributário correto." },
      { group: "Avulsos", title: "Declaração de IRPF", price: "R$ 320", detail: "Por entrega", desc: "Revisão completa de renda, investimentos e bens no Brasil e exterior." },
      { group: "Migração", title: "Troca de contador", price: "Gratuita", detail: "Assistida", desc: "Cuidamos de toda a transferência com o escritório anterior." }
    ],
    schedule: [
      ["Todo dia 5", "Fechamento", "Envio de extratos e notas"],
      ["Todo dia 15", "Guias", "Impostos organizados no portal"],
      ["Reunião semestral", "Inclusa", "Revisão de regime tributário"],
      ["Suporte", "Humano", "Sem fila de bot"]
    ],
    team: [
      ["Roberto Almeida", "Sócio contador", "Dezesseis anos atendendo consultorias, agências e profissionais liberais."],
      ["Fernanda Reis", "Departamento pessoal", "Cuida de folha, férias, admissões e eSocial."]
    ],
    quotes: [
      ["A troca para o regime correto reduziu meu imposto legalmente logo no primeiro trimestre.", "Camila Rezende", "Dev"],
      ["Recebo as guias sempre cinco dias antes do vencimento com resumo curto.", "Agência Impulso", "SP"],
      ["Nunca fiquei sem resposta quando precisei emitir nota para o exterior.", "Bruno Lima", "Designer"]
    ],
    faq: [
      ["Vocês atendem fora de São Paulo?", "Sim, atendemos empresas de prestação de serviços em quase todas as capitais."],
      ["Como envio meus documentos?", "Tudo centralizado por pasta segura em nuvem sem necessidade de papel."],
      ["Qual o custo para migrar de contador?", "Não cobramos honorários de entrada para fazer a migração."],
      ["Ajudam a emitir nota fiscal para fora?", "Sim, orientamos sobre câmbio, invoice e isenções aplicáveis."]
    ]
  },
  {
    slug: "claro-seguros",
    brand: "Claro Seguros",
    mono: "CS",
    niche: "Corretora de seguros",
    cat: "Serviços",
    arch: "E",
    tagline: "Seguros explicados antes de assinar a apólice",
    blurb: "Cotação comparada entre seis seguradoras para auto, residência, saúde e empresa.",
    price: "Cotação gratuita",
    city: "Batel, Curitiba",
    address: "Avenida Sete de Setembro, 4210",
    hours: "Segunda a sexta, 8h30 às 18h30",
    phone: "(41) 3022 7104",
    lead: "Marcelo Torres",
    role: "Corretor SUSEP",
    cta: "Pedir cotação",
    facts: [["Seguradoras", "6 comparadas"], ["Sinistro", "Acompanhamento real"], ["Sem letra miúda", "Resumo de 1 página"]],
    items: [
      { group: "Pessoal", title: "Seguro automóvel", price: "Comparado", detail: "Até 6 cotações", desc: "Franquia, carro reserva e assistência 24 horas lado a lado." },
      { group: "Pessoal", title: "Seguro residencial", price: "A partir de R$ 28", detail: "Mensal", desc: "Cobertura elétrica, incêndio, roubo e assistência de encanador." },
      { group: "Pessoal", title: "Seguro de vida", price: "Sob perfil", detail: "Sem carência", desc: "Proteção financeira simples para família e renda em caso de afastamento." },
      { group: "Empresa", title: "Plano de saúde PME", price: "A partir de 2 vidas", detail: "Comparado", desc: "Rede credenciada da sua região e cálculo real de reembolso." },
      { group: "Empresa", title: "Responsabilidade civil", price: "Sob risco", detail: "Profissional", desc: "Indicado para médicos, arquitetos, engenheiros e advogados." },
      { group: "Apoio", title: "Revisão de apólice", price: "Gratuita", detail: "Anual", desc: "Analisamos seu seguro atual para apontar lacunas ou sobrepreço." }
    ],
    schedule: [
      ["Envio de proposta", "Até 24 horas", "Quadro comparativo simples"],
      ["Renovação", "30 dias antes", "Acompanhamento proativo"],
      ["Sinistro", "Atendimento direto", "Sem depender só da central"],
      ["Cobertura", "Todo o Brasil", "Atendimento digital"]
    ],
    team: [
      ["Marcelo Torres", "Corretor", "Quatorze anos comparando apólices de patrimônio e vida."],
      ["Juliana Mendes", "Benefícios e saúde", "Especialista em planos PME e transição de operadora."]
    ],
    quotes: [
      ["Quando bateram no meu carro, foi o Marcelo quem resolveu toda a burocracia com a oficina.", "Henrique Silva", "Curitiba"],
      ["A tabela comparando franquia reduziu minha escolha a cinco minutos.", "Paula Dias", "Batel"],
      ["Descobrimos que pagávamos duas coberturas repetidas no seguro do apartamento.", "Marcos Rocha", "Água Verde"]
    ],
    faq: [
      ["A corretora cobra taxa pelo serviço?", "Não. Nossa remuneração é paga pela seguradora escolhida sem aumentar seu preço final."],
      ["Vocês atendem fora do Paraná?", "Sim, toda a emissão e suporte são digitais em território nacional."],
      ["Posso renovar trazendo meu bônus atual?", "Sim, preservamos sua classe de bônus na troca de seguradora."],
      ["Como acionar em caso de sinistro?", "Pelo telefone direto da corretora, que acompanha cada etapa até a liberação."]
    ]
  },
  {
    slug: "norte-rh",
    brand: "Norte RH",
    mono: "NR",
    niche: "Recrutamento e seleção",
    cat: "Serviços",
    arch: "A",
    tagline: "Seleção objetiva para vagas técnicas e liderança",
    blurb: "Entrevistas profundas, shortlist de até quatro nomes e garantia de reposição de noventa dias.",
    price: "Taxa sob contratação",
    city: "Pinheiros, São Paulo",
    address: "Rua Ferreira de Araújo, 220",
    hours: "Segunda a sexta, 9h às 18h",
    phone: "(11) 3037 5401",
    lead: "Beatriz Ramos",
    role: "Headhunter e sócia",
    cta: "Abrir uma vaga",
    facts: [["Shortlist", "Até 4 finalistas"], ["Prazo", "15 dias úteis"], ["Garantia", "90 dias"]],
    items: [
      { group: "Vagas", title: "Tecnologia e produto", price: "Sob sucesso", detail: "15 dias úteis", desc: "Desenvolvedores, designers, dados e gerentes de produto." },
      { group: "Vagas", title: "Comercial e operação", price: "Sob sucesso", detail: "12 dias úteis", desc: "Executivos de contas, coordenação e atendimento sênior." },
      { group: "Vagas", title: "Liderança executiva", price: "Retainer", detail: "30 dias", desc: "Busca confidencial para diretorias e sócios executivos." },
      { group: "Consultoria", title: "Descrição e faixa salarial", price: "R$ 2.800", detail: "Diagnóstico", desc: "Pesquisa de mercado real para atrair o perfil adequado." },
      { group: "Consultoria", title: "Estruturação de entrevista", price: "R$ 3.600", detail: "Workshop", desc: "Treina gestores para fazer perguntas objetivas e comparar candidatos." },
      { group: "Garantia", title: "Reposição sem custo", price: "Inclusa", detail: "90 dias", desc: "Se a pessoa sair nesse prazo, reabrimos o processo gratuitamente." }
    ],
    schedule: [
      ["Dia 1", "Alinhamento", "Cultura e escopo real"],
      ["Dia 7", "Calibragem", "Dois primeiros perfis"],
      ["Dia 15", "Shortlist", "Relatório de entrevistas"],
      ["Dia 90", "Check in", "Adaptação da pessoa contratada"]
    ],
    team: [
      ["Beatriz Ramos", "Sócia", "Onze anos contratando para empresas de tecnologia e varejo."],
      ["Gustavo Alves", "Pesquisa", "Conduz mapeamento direto e entrevistas técnicas iniciais."]
    ],
    quotes: [
      ["Recebemos três ótimos candidatos em duas semanas em vez de cinquenta currículos aleatórios.", "CEO Fluxo", "São Paulo"],
      ["O feedback estruturado facilitou muito a decisão final entre dois perfis.", "Diretoria Nuvem", "SP"],
      ["Todos os candidatos elogiaram o respeito e a transparência do processo.", "Mariana Dias", "Contratada"]
    ],
    faq: [
      ["Só pagamos se contratar?", "Para vagas técnicas e comerciais trabalhamos no modelo de sucesso."],
      ["Vocês divulgam a vaga com nome da empresa?", "Respeitamos a opção confidencial quando necessário."],
      ["Como garantem aderência à cultura?", "Conversamos com os gestores diretos antes de abordar qualquer candidato."],
      ["Vocês atendem vagas remotas?", "Sim, recrutamos em todo o Brasil e para equipes bilíngues."]
    ]
  },
  {
    slug: "texto-exato",
    brand: "Texto Exato",
    mono: "TE",
    niche: "Tradução juramentada",
    cat: "Serviços",
    arch: "E",
    tagline: "Tradução juramentada com entrega digital válida",
    blurb: "Certidões, diplomas, contratos e históricos em inglês, espanhol, italiano e francês.",
    price: "A partir de R$ 140",
    city: "Centro, São Paulo",
    address: "Rua Líbero Badaró, 293",
    hours: "Segunda a sexta, 9h às 18h",
    phone: "(11) 3106 8820",
    lead: "Dr. Paulo Monteiro",
    role: "Tradutor público JUCESP",
    cta: "Orçar documento",
    facts: [["Idiomas", "EN, ES, IT e FR"], ["Prazo", "24 a 72 horas"], ["Assinatura", "Digital ICP Brasil"]],
    items: [
      { group: "Pessoais", title: "Certidão de nascimento", price: "R$ 140", detail: "24 a 48h", desc: "Aceita por consulados, cartórios e universidades no exterior." },
      { group: "Pessoais", title: "Certidão de casamento", price: "R$ 140", detail: "24 a 48h", desc: "Tradução fiel com selos, carimbos e averbações descritos." },
      { group: "Acadêmicos", title: "Diploma universitário", price: "R$ 190", detail: "48 horas", desc: "Frente e verso com assinatura digital certificada." },
      { group: "Acadêmicos", title: "Histórico escolar", price: "Sob lauda", detail: "48 a 72h", desc: "Orçamento enviado em até duas horas após foto legível." },
      { group: "Empresas", title: "Contratos e procurações", price: "Sob lauda", detail: "Confidencial", desc: "Terminologia jurídica revisada e sigilo garantido." },
      { group: "Extras", title: "Via impressa assinada", price: "R$ 45", detail: "Retirada ou sedex", desc: "Para órgãos que ainda exigem papel físico carimbado." }
    ],
    schedule: [
      ["Orçamento", "Até 2 horas", "Envio de PDF ou foto nítida"],
      ["Urgente", "Mesmo dia", "Consulte disponibilidade"],
      ["Assinatura", "Padrão ICP", "Validade jurídica nacional"],
      ["Envio", "Todo o Brasil", "PDF assinado e correios"]
    ],
    team: [
      ["Paulo Monteiro", "Tradutor público", "Concursado pela Junta Comercial há quatorze anos."],
      ["Helena Soares", "Revisão e atendimento", "Confere grafia de nomes e datas antes do envio final."]
    ],
    quotes: [
      ["Entregaram minha documentação de visto antes do prazo sem um único erro de data.", "Tiago Alves", "São Paulo"],
      ["Orçamento exato já no primeiro email sem cobrança surpresa depois.", "Fernanda Costa", "Campinas"],
      ["A assinatura digital foi aceita direto pela universidade na Europa.", "Lucas Mendes", "Curitiba"]
    ],
    faq: [
      ["Preciso levar o documento original até o escritório?", "Para quase todos os casos basta envio digital nítido do original."],
      ["A tradução digital vale tanto quanto a impressa?", "Sim, desde que assinada com certificado digital oficial ICP Brasil."],
      ["Vocês fazem apostilamento de Haia?", "Orientamos o cartório certo após a tradução ficar pronta."],
      ["Qual a forma de pagamento?", "Pix ou transferência após aprovação do orçamento fechado."]
    ]
  },
  {
    slug: "muda-facil",
    brand: "Muda Fácil",
    mono: "MF",
    niche: "Mudanças residenciais",
    cat: "Serviços",
    arch: "D",
    tagline: "Mudança embalada, desmontada e conferida por inventário",
    blurb: "Equipe própria uniformizada, caixas reforçadas e seguro completo de transporte.",
    price: "A partir de R$ 1.400",
    city: "São Paulo e interior",
    address: "Rua Guaicurus, 1210",
    hours: "Segunda a sábado, 7h às 19h",
    phone: "(11) 3871 4409",
    lead: "Carlos Eduardo",
    role: "Operações e logística",
    cta: "Simular mudança",
    facts: [["Embalagem", "Inclusa no pacote"], ["Seguro", "Carga protegida"], ["Inventário", "Caixas numeradas"]],
    items: [
      { group: "Mudanças", title: "Apartamento studio", price: "R$ 1.400", detail: "Mesma cidade", desc: "Caminhão baú fechado, três ajudantes, mantas e proteção de colchão." },
      { group: "Mudanças", title: "Apartamento 2 dormitórios", price: "R$ 2.400", detail: "Embalagem básica", desc: "Desmontagem e montagem simples de camas, mesas e guarda roupas." },
      { group: "Mudanças", title: "Casa completa", price: "Sob vistoria", detail: "Equipe de 5", desc: "Embalagem de louças, livros, roupas em cabideiro e eletrônicos." },
      { group: "Complementos", title: "Serviço de embalagem", price: "R$ 650", detail: "1 dia antes", desc: "Nossa equipe encaixota cozinha, estante e objetos frágeis." },
      { group: "Complementos", title: "Guarda móveis", price: "R$ 320", detail: "Por mês", desc: "Box individual limpo para reformas ou viagens prolongadas." },
      { group: "Intermunicipal", title: "Interior e capitais", price: "Sob km", detail: "Roteiro dedicado", desc: "Transporte exclusivo sem misturar seus móveis com outra carga." }
    ],
    schedule: [
      ["Orçamento", "Vídeo ou lista", "Preço fechado sem surpresa"],
      ["Véspera", "Embalagem", "Opcional para itens frágeis"],
      ["Dia D", "Chegada às 8h", "Proteção de elevador"],
      ["Pós mudança", "Retirada de caixas", "Coletamos em 15 dias"]
    ],
    team: [
      ["Carlos Eduardo", "Coordenação", "Doze anos operando mudanças residenciais sem terceirizar motoristas."],
      ["Sérgio Lima", "Montador", "Especialista em móveis planejados e ferragens delicadas."]
    ],
    quotes: [
      ["Nenhum prato quebrou e todas as caixas chegaram identificadas por cômodo.", "Beatriz e André", "Perdizes"],
      ["Cumpriram exatamente o horário liberado pelo condomínio.", "Renata Costa", "Moema"],
      ["Voltaram duas semanas depois para recolher as caixas usadas.", "Paulo Henrique", "Pinheiros"]
    ],
    faq: [
      ["Vocês aceitam alteração de data?", "Avisando com 48 horas de antecedência reagendamos sem multa."],
      ["É preciso esvaziar gavetas?", "Roupas leves podem ficar; itens pesados, papéis soltos e líquidos devem sair."],
      ["O seguro está incluído?", "Sim, apólice básica de transporte incluída em toda mudança contratada."],
      ["Trabalham em sábados?", "Sim, mediante agendamento prévio pois costuma ser o dia mais procurado."]
    ]
  },
  {
    slug: "limpa-brilho",
    brand: "Limpa Brilho",
    mono: "LB",
    niche: "Limpeza pós obra",
    cat: "Serviços",
    arch: "E",
    tagline: "Limpeza técnica pós obra para entrega de chaves",
    blurb: "Remoção de respingos de tinta, rejunte, pó fino de gesso e vidros sem riscar.",
    price: "A partir de R$ 18 por m2",
    city: "São Paulo e ABC",
    address: "Base em Santo Amaro",
    hours: "Segunda a sábado, 8h às 18h",
    phone: "(11) 5522 9904",
    lead: "Sílvia Ramos",
    role: "Supervisora técnica",
    cta: "Pedir orçamento",
    facts: [["Equipe", "Uniformizada"], ["Químicos", "Neutros por piso"], ["Inspeção", "Checklist final"]],
    items: [
      { group: "Pós obra", title: "Apartamento até 70 m2", price: "R$ 1.260", detail: "1 dia inteiro", desc: "Limpeza pesada de pisos, rodapés, armários internos, portas e banheiros." },
      { group: "Pós obra", title: "Apartamento até 120 m2", price: "R$ 2.160", detail: "Equipe de 4", desc: "Inclui trilhos de janela, vidros internos e externos acessíveis." },
      { group: "Pós obra", title: "Loja e escritório", price: "R$ 18/m2", detail: "Sob vistoria", desc: "Atendimento noturno ou fim de semana para inauguração rápida." },
      { group: "Especiais", title: "Higienização de sofás", price: "R$ 280", detail: "Até 3 lugares", desc: "Extração a úmido para poeira de obra e alérgenos." },
      { group: "Especiais", title: "Limpeza de vidros altos", price: "Sob avaliação", detail: "Equipamento", desc: "Esquadrias de varanda e sacadas com segurança." },
      { group: "Pós", title: "Retoque antes da mudança", price: "R$ 540", detail: "Rápido", desc: "Passagem leve para retirar pó acumulado antes de entrar com os móveis." }
    ],
    schedule: [
      ["Orçamento", "Metragem e fotos", "Resposta em até 4 horas"],
      ["Execução", "Das 8h às 17h", "Equipamento próprio incluso"],
      ["Produtos", "Biodegradáveis", "Seguros para porcelanato e madeira"],
      ["Conferência", "Junto ao cliente", "Ajuste imediato na saída"]
    ],
    team: [
      ["Sílvia Ramos", "Supervisão", "Acompanha cada entrega junto a arquitetos e engenheiros."],
      ["Equipe fixa", "8 profissionais", "Treinadas em pedras naturais, madeira e vidro temperado."]
    ],
    quotes: [
      ["Salvaram nosso piso de madeira clara que estava coberto de pó de gesso.", "Alto Reformas", "Parceiro"],
      ["Trilhos de esquadria e rejunte de banheiro ficaram realmente limpos.", "Marina Tavares", "Arquiteta"],
      ["Entraram às 8h e às 16h30 o apartamento estava pronto para receber os móveis.", "Pedro e Ana", "Brooklin"]
    ],
    faq: [
      ["Preciso fornecer produtos ou baldes?", "Não. Levamos aspirador industrial, panos de microfibra, escadas e produtos adequados."],
      ["Qual o momento ideal para chamar?", "Sempre após a saída final dos pintores, marceneiros e eletricistas."],
      ["Vocês removem cimento duro ou adesivo de vidro?", "Sim, usando raspadores apropriados sem arranhar a superfície."],
      ["Aceitam pagamento após conferência?", "Sinal de 30 por cento na reserva e saldo após o término aprovado."]
    ]
  },
  {
    slug: "fluxo-pdv",
    brand: "Fluxo PDV",
    mono: "FP",
    niche: "Sistema de caixa para varejo",
    cat: "Tecnologia",
    arch: "G",
    tagline: "Frente de caixa rápida que continua operando offline",
    blurb: "Venda no balcão em três cliques, estoque sincronizado e nota de consumidor automática.",
    price: "R$ 99 por loja",
    city: "Online",
    address: "Suporte nacional",
    hours: "Segunda a sábado, 8h às 20h",
    phone: "(11) 4004 2219",
    lead: "Diego Almeida",
    role: "Produto",
    cta: "Testar gratuitamente",
    facts: [["Offline", "Continua vendendo"], ["Hardware", "Leitor e impressora"], ["Preço", "Fixo por loja"]],
    items: [
      { group: "Recursos", title: "Caixa ágil", price: "Incluso", detail: "Atalhos", desc: "Busca por nome, código de barras e pagamento misto em segundos." },
      { group: "Recursos", title: "Estoque em tempo real", price: "Incluso", detail: "Alertas", desc: "Baixa automática por venda e contagem fácil no celular." },
      { group: "Recursos", title: "NFC e fiscal", price: "Incluso", detail: "Todo o país", desc: "Emissão sem trava e contingência quando a internet cair." },
      { group: "Planos", title: "Plano Loja Única", price: "R$ 99", detail: "Mensal", desc: "Até dois caixas simultâneos, cadastro ilimitado e relatórios claros." },
      { group: "Planos", title: "Plano Rede", price: "R$ 79", detail: "Por filial", desc: "Transferência entre lojas e painel consolidado de margem." },
      { group: "Implantação", title: "Importação de produtos", price: "Grátis", detail: "Na adesão", desc: "Subimos sua planilha atual e testamos a impressora com você." }
    ],
    schedule: [
      ["Teste", "14 dias grátis", "Sem cartão de crédito"],
      ["Treinamento", "30 minutos", "Qualquer atendente aprende"],
      ["Suporte", "Segunda a sábado", "Atendimento humano"],
      ["Contrato", "Mensal", "Sem multa de cancelamento"]
    ],
    team: [
      ["Diego Almeida", "Produto", "Desenvolveu o sistema ouvindo cafés, floriculturas e livrarias de bairro."],
      ["Helena Souza", "Suporte", "Ajuda a configurar leitores e impressoras térmicas remotamente."]
    ],
    quotes: [
      ["Caiu a internet no sábado cheio e o balcão não parou um minuto.", "Ponto Três", "Cafeteria"],
      ["Fechar o caixa no fim do dia passou de vinte minutos para dois.", "Linha Cinco", "Loja"],
      ["Sem surpresa de taxa escondida por nota emitida.", "Papel do Bairro", "SP"]
    ],
    faq: [
      ["Funciona em tablet ou computador comum?", "Sim, roda no navegador com baixo consumo de memória."],
      ["Aceita maquininha de cartão de qualquer banco?", "Sim, você pode registrar o valor direto ou integrar conforme modelo."],
      ["Consigo emitir relatório de produtos mais vendidos?", "Sim, por dia, semana, mês ou margem real."],
      ["Preciso pagar por usuário extra?", "Não, apenas o valor fixo por unidade."]
    ]
  },
  {
    slug: "agenda-clinica-pro",
    brand: "Agenda Clínica",
    mono: "AC",
    niche: "Software para clínicas",
    cat: "Tecnologia",
    arch: "G",
    tagline: "Prontuário simples e confirmação automática",
    blurb: "Agenda limpa para consultórios de um a vinte profissionais sem menus confusos.",
    price: "R$ 119 por profissional",
    city: "Online",
    address: "Dados no Brasil",
    hours: "Suporte horário comercial",
    phone: "suporte@agendaclinica.demo",
    lead: "Dra. Sofia e Caio",
    role: "Fundadores",
    cta: "Agendar demonstração",
    facts: [["Faltas", "Confirmação prévia"], ["Segurança", "Criptografia e LGPD"], ["Backup", "Diário automático"]],
    items: [
      { group: "Recursos", title: "Agenda visual", price: "Incluso", detail: "Multi sala", desc: "Controle de encaixes, bloqueios e histórico de remarques por cor sóbria." },
      { group: "Recursos", title: "Prontuário leve", price: "Incluso", detail: "Modelos", desc: "Evolução rápida, anexos de exame e receitas em PDF." },
      { group: "Recursos", title: "Lembrete de consulta", price: "Incluso", detail: "Automático", desc: "Confirmação enviada 24 horas antes para reduzir horário vazio." },
      { group: "Planos", title: "Consultório Solo", price: "R$ 119", detail: "Mensal", desc: "Um profissional, secretária ilimitada e backup diário." },
      { group: "Planos", title: "Clínica", price: "R$ 89", detail: "Por profissional", desc: "A partir de três profissionais com repasse financeiro automático." },
      { group: "Apoio", title: "Migração de fichas", price: "R$ 490", detail: "Única", desc: "Importação segura de cadastros antigos." }
    ],
    schedule: [
      ["Demo", "20 minutos", "Sem vendedor insistente"],
      ["Setup", "Mesmo dia", "Configure salas e horários"],
      ["Atualizações", "Inclusas", "Sem taxa adicional"],
      ["Exportação", "Livre", "Seus prontuários são seus"]
    ],
    team: [
      ["Sofia Duarte", "Consultoria clínica", "Médica que ajudou a cortar cliques desnecessários do prontuário."],
      ["Caio Mendes", "Engenharia", "Garante disponibilidade e criptografia em nuvem."]
    ],
    quotes: [
      ["A recepção finalmente gosta de usar a agenda sem travar no meio da ligação.", "Clínica Pata", "SP"],
      ["As confirmações de véspera diminuíram drasticamente as faltas de sexta.", "Serena Psicologia", "SP"],
      ["Simples de treinar novas secretárias em menos de uma hora.", "Vitalis", "Higienópolis"]
    ],
    faq: [
      ["O sistema emite nota fiscal de serviço?", "Sim, integração direta com as principais prefeituras brasileiras."],
      ["Funciona para psicólogos e nutricionistas?", "Sim, os modelos de ficha se adaptam a cada profissão."],
      ["Posso acessar pelo celular?", "Sim, agenda e evolução funcionam bem em telas pequenas."],
      ["Se eu sair, perco meus dados?", "Nunca. Exportamos tudo em formato aberto sem burocracia."]
    ]
  },
  {
    slug: "rota-log",
    brand: "Rota Log",
    mono: "RL",
    niche: "Gestão de entregas e frotas",
    cat: "Tecnologia",
    arch: "E",
    tagline: "Roteirização e comprovante de entrega sem papel",
    blurb: "Organize paradas do dia, acompanhe motoristas e elimine ligações de onde está o pedido.",
    price: "A partir de R$ 190 por mês",
    city: "Online",
    address: "Base em Campinas",
    hours: "Segunda a sexta, 8h às 19h",
    phone: "(19) 4002 7712",
    lead: "Felipe Andrade",
    role: "Engenharia logística",
    cta: "Testar rotas",
    facts: [["Veículos", "A partir de 3"], ["Comprovante", "Foto e assinatura"], ["App", "Leve no Android"]],
    items: [
      { group: "Recursos", title: "Planejador de rotas", price: "Incluso", detail: "Por janela", desc: "Agrupa entregas próximas e respeita horário de recebimento." },
      { group: "Recursos", title: "Canhoto digital", price: "Incluso", detail: "Tempo real", desc: "Motorista registra foto da entrega e nome de quem recebeu." },
      { group: "Recursos", title: "Controle de combustível", price: "Incluso", detail: "Por km", desc: "Alerta quando o consumo médio de um carro foge do padrão." },
      { group: "Planos", title: "Frota Pequena", price: "R$ 190", detail: "Até 5 veículos", desc: "Rotas diárias, comprovante e link de acompanhamento." },
      { group: "Planos", title: "Frota Média", price: "R$ 390", detail: "Até 15 veículos", desc: "Inclui API de pedidos e relatório de atraso por região." },
      { group: "Extra", title: "Implantação guiada", price: "R$ 750", detail: "Opcional", desc: "Acompanha a primeira semana de despacho da equipe." }
    ],
    schedule: [
      ["Manhã", "Importação", "Planilha ou API em 2 min"],
      ["Saída", "Rota no app", "Ordem otimizada por bairro"],
      ["Percurso", "Link ao cliente", "Previsão realista"],
      ["Fim do dia", "Fechamento", "Entregues e ocorrências"]
    ],
    team: [
      ["Felipe Andrade", "Fundador", "Seis anos trabalhando com distribuição urbana e perecíveis."],
      ["Gabriel Costa", "Suporte", "Acompanha times de despacho na manhã de segunda feira."]
    ],
    quotes: [
      ["Cada motorista passou a fazer quatro entregas a mais por dia sem hora extra.", "Distribuidora Sul", "Campinas"],
      ["Acabou o canhoto de papel perdido dentro do caminhão.", "Cantinho do Vinho", "SP"],
      ["O link de horário diminuiu quase todas as ligações de cobrança no balcão.", "Bouquet", "Pinheiros"]
    ],
    faq: [
      ["Precisa instalar rastreador no carro?", "Não, tudo funciona usando o celular do próprio motorista."],
      ["Funciona sem sinal de internet em garagem?", "Sim, o app salva foto e assinatura localmente e envia assim que reconectar."],
      ["Serve para entregas de bicicleta ou moto?", "Sim, a roteirização permite configurar o perfil de cada veículo."],
      ["Tem fidelidade contratual?", "Não, você pode ajustar o número de veículos mês a mês."]
    ]
  },
  {
    slug: "medida-analytics",
    brand: "Medida",
    mono: "MD",
    niche: "BI para pequenas empresas",
    cat: "Tecnologia",
    arch: "G",
    tagline: "Indicadores financeiros e de vendas sem planilha quebrada",
    blurb: "Conecte vendas, caixa e despesas para ver lucro real e previsão dos próximos noventa dias.",
    price: "R$ 180 por mês",
    city: "Online",
    address: "São Paulo",
    hours: "Segunda a sexta, 9h às 18h",
    phone: "oi@medida.demo",
    lead: "Arthur Mendes",
    role: "Analista de dados",
    cta: "Ver painel exemplo",
    facts: [["Conexão", "CSV e ERPs"], ["Leitura", "5 painéis claros"], ["Resumo", "Toda segunda"]],
    items: [
      { group: "Painéis", title: "Fluxo de caixa", price: "Incluso", detail: "90 dias", desc: "Entradas previstas, contas fixas e saldo mínimo projetado." },
      { group: "Painéis", title: "Margem por produto", price: "Incluso", detail: "Automático", desc: "Separa faturamento alto de item que realmente deixa dinheiro." },
      { group: "Painéis", title: "Retenção de clientes", price: "Incluso", detail: "Mensal", desc: "Mostra quem voltou a comprar e quem esfriou." },
      { group: "Planos", title: "Essencial", price: "R$ 180", detail: "Mensal", desc: "Uma empresa, três usuários e resumo semanal por email." },
      { group: "Planos", title: "Multiunidade", price: "R$ 360", detail: "Mensal", desc: "Consolidação de até cinco filiais com comparativo direto." },
      { group: "Setup", title: "Organização inicial", price: "R$ 900", detail: "Opcional", desc: "Limpamos suas planilhas antigas e montamos o plano de contas." }
    ],
    schedule: [
      ["Segunda", "07h30", "Resumo de caixa no email"],
      ["Diário", "Sincronização", "Sem copiar e colar"],
      ["Reunião", "Mensal opcional", "Ajuda a ler desvios"],
      ["Privacidade", "Total", "Dados isolados por conta"]
    ],
    team: [
      ["Arthur Mendes", "Produto", "Atuou em controladoria de varejo antes de criar a ferramenta."],
      ["Beatriz Lima", "Sucesso do cliente", "Ajuda donos a transformar números em decisões simples."]
    ],
    quotes: [
      ["Em duas semanas descobrimos que nosso produto mais vendido dava quase zero lucro.", "Cacau Bravo", "Cliente"],
      ["O resumo de segunda substituiu uma planilha que ninguém queria atualizar.", "Estúdio Norte", "SP"],
      ["Visual limpo, só o que importa para decidir preço e compra.", "Móveis Sul", "Curitiba"]
    ],
    faq: [
      ["Preciso ter equipe de TI para conectar?", "Não, nossa equipe ajuda na primeira importação de arquivos."],
      ["Funciona junto com meu contador?", "Sim, você pode criar acesso somente leitura para seu contador."],
      ["Substitui o ERP?", "Não, ele lê os dados do seu ERP ou planilha para facilitar análise gerencial."],
      ["Posso exportar tudo quando quiser?", "Sim, todos os relatórios exportam em CSV e PDF limpo."]
    ]
  },
  {
    slug: "papel-do-bairro",
    brand: "Papel do Bairro",
    mono: "PB",
    niche: "Papelaria fina e encadernação",
    cat: "Varejo",
    arch: "C",
    tagline: "Cadernos costurados à mão e canetas confiáveis",
    blurb: "Papel que não atravessa tinta, agendas anuais limpas e gravação de iniciais na hora.",
    price: "Caderno a partir de R$ 48",
    city: "Pinheiros, São Paulo",
    address: "Rua Teodoro Sampaio, 840",
    hours: "Segunda a sábado, 10h às 19h",
    phone: "(11) 3085 1190",
    lead: "Sofia Albuquerque",
    role: "Encadernadora",
    cta: "Ver coleção",
    facts: [["Papel", "Pólen 90 g"], ["Costura", "Abre 180 graus"], ["Personalização", "Feita na loja"]],
    items: [
      { group: "Cadernos", title: "Caderno de bolso A6", price: "R$ 48", detail: "128 páginas", desc: "Capa em tecido cru, canto arredondado e papel liso ou pontilhado." },
      { group: "Cadernos", title: "Caderno A5 costura aberta", price: "R$ 74", detail: "192 páginas", desc: "Deita completamente plano na mesa para escrever ou desenhar." },
      { group: "Cadernos", title: "Bloco de mesa semanal", price: "R$ 56", detail: "52 folhas", desc: "Visão simples de segunda a domingo sem frases motivacionais." },
      { group: "Escrita", title: "Caneta tinteiro escolar", price: "R$ 135", detail: "Ponta fina", desc: "Corpo leve, fácil de recarregar e fluxo constante de tinta." },
      { group: "Escrita", title: "Lápis grafite cedro", price: "R$ 42", detail: "Caixa 6 un", desc: "Graduações HB e 2B para escrita firme e rascunhos." },
      { group: "Oficina", title: "Gravação de iniciais", price: "R$ 25", detail: "Na hora", desc: "Aplicação discreta em relevo seco na capa dura." }
    ],
    schedule: [
      ["Segunda a sexta", "10h às 19h", "Loja e gravação"],
      ["Sábado", "10h às 18h", "Bancada de teste de canetas"],
      ["Corporativo", "Lotes de 30+", "Capas sob encomenda"],
      ["Envio", "Todo o Brasil", "Caixa protegida"]
    ],
    team: [
      ["Sofia Albuquerque", "Fundadora", "Encadernadora artesanal formada em artes gráficas."],
      ["Caio Mendes", "Curadoria", "Testa papéis e tintas para garantir zero vazamento."]
    ],
    quotes: [
      ["Finalmente um caderno pontilhado que aguenta caneta tinteiro sem manchar atrás.", "Bruno Lima", "Designer"],
      ["O bloco semanal sem espaço desperdiçado virou fixo na minha mesa.", "Camila Rezende", "Remoto"],
      ["Embalagem linda e gravação pronta em dez minutos.", "Marina Rocha", "Pinheiros"]
    ],
    faq: [
      ["Vocês aceitam recarga de caderno?", "Fazemos encadernação nova e reforma de capas de couro ou tecido."],
      ["Posso testar as canetas na loja?", "Sim, mantemos um balcão de teste com os mesmos papéis dos cadernos."],
      ["Fazem brindes de fim de ano?", "Sim, a partir de trinta unidades com encomenda até outubro."],
      ["Qual o prazo de entrega online?", "Postagem em até dois dias úteis direto de São Paulo."]
    ]
  },
  {
    slug: "som-de-vinil",
    brand: "Som de Vinil",
    mono: "SV",
    niche: "Loja de discos e vitrolas",
    cat: "Varejo",
    arch: "F",
    tagline: "Discos curados, lavagem ultrassônica e vitrolas",
    blurb: "Garimpo de MPB, jazz e rock com estado classificado na capa e audição na loja.",
    price: "LP a partir de R$ 65",
    city: "República, São Paulo",
    address: "Galeria Nova Barão, loja 18",
    hours: "Terça a sábado, 11h às 19h",
    phone: "(11) 3256 7710",
    lead: "Marcelo Prado",
    role: "Curador e técnico",
    cta: "Consultar acervo",
    facts: [["Acervo", "3.000 títulos"], ["Estado", "Testado na agulha"], ["Limpeza", "Ultrassom incluso"]],
    items: [
      { group: "Discos", title: "Garimpo nacional", price: "R$ 65", detail: "A partir de", desc: "Prensagens originais de MPB, samba e rock brasileiro revisadas." },
      { group: "Discos", title: "Jazz e soul", price: "R$ 120", detail: "A partir de", desc: "Reedições de peso e títulos raros com plástico novo." },
      { group: "Serviços", title: "Lavagem ultrassônica", price: "R$ 22", detail: "Por disco", desc: "Remove estática e sujeira funda dos sulcos sem álcool agressivo." },
      { group: "Serviços", title: "Revisão de toca discos", price: "R$ 180", detail: "Bancada", desc: "Ajuste de peso, contrapeso, rotação e troca de correia." },
      { group: "Equipamento", title: "Vitrola de entrada", price: "R$ 1.890", detail: "Nova", desc: "Prato pesado, cápsula magnética e saída para caixa ativa." },
      { group: "Compra", title: "Avaliação de coleções", price: "Sob agenda", detail: "No local", desc: "Compramos lotes inteiros de família com pagamento à vista." }
    ],
    schedule: [
      ["Terça a sexta", "11h às 19h", "Audição livre no balcão"],
      ["Sábado", "10h às 18h", "Chegada de novos lotes"],
      ["Trocas", "Até 7 dias", "Se houver pulo inesperado"],
      ["Envio", "Brasil inteiro", "Caixa reforçada dupla"]
    ],
    team: [
      ["Marcelo Prado", "Acervo", "Quinze anos catalogando prensagens brasileiras e ajustando agulhas."],
      ["Gabriel Dias", "Manutenção", "Técnico de áudio responsável pelas revisões de toca discos."]
    ],
    quotes: [
      ["Todo disco classificado como muito bom tocou limpo em casa sem surpresa.", "Teo Martins", "Produtor"],
      ["A lavagem salvou cinco discos antigos dos meus pais.", "Renata Costa", "Higienópolis"],
      ["Ajustaram minha vitrola antiga na hora e explicaram como cuidar da agulha.", "André Silva", "Centro"]
    ],
    faq: [
      ["Vocês aceitam troca por outro disco?", "Sim, avaliamos seus discos usados como crédito na loja."],
      ["Posso ouvir antes de comprar?", "Claro, temos dois toca discos dedicados com fone na bancada."],
      ["Vocês consertam maletas de plástico simples?", "Focamos em toca discos com cápsula intercambiável e braço ajustável."],
      ["Como embalam para envio pelos Correios?", "Disco fora da capa em plástico grosso com papelão duplo nas quinas."]
    ]
  },
  {
    slug: "vidro-fino",
    brand: "Vidro Fino",
    mono: "VF",
    niche: "Esquadrias e vidraçaria",
    cat: "Construção",
    arch: "E",
    tagline: "Esquadrias acústicas e box sob medida",
    blurb: "Medição a laser, ferragens em aço inox e vedação real contra vento e chuva.",
    price: "Box a partir de R$ 1.250",
    city: "São Paulo e região",
    address: "Rua do Oratório, 1480",
    hours: "Segunda a sexta, 8h às 18h",
    phone: "(11) 2605 4490",
    lead: "Eng. Roberto Alves",
    role: "Responsável técnico",
    cta: "Agendar medição",
    facts: [["Medição", "A laser na obra"], ["Prazo", "12 dias úteis"], ["Garantia", "5 anos ferragem"]],
    items: [
      { group: "Banheiros", title: "Box até o teto", price: "R$ 1.650", detail: "Temperado 8 mm", desc: "Vedação limpa para segurar vapor e roldanas silenciosas." },
      { group: "Banheiros", title: "Box tradicional", price: "R$ 1.250", detail: "Incolor ou verde", desc: "Instalação limpa sem quebrar revestimento novo." },
      { group: "Acústico", title: "Janela antirruído", price: "R$ 2.900", detail: "Sobreposta", desc: "Redução real de ruído de trânsito sem reforma de alvenaria." },
      { group: "Ambientes", title: "Divisória de escritório", price: "Sob medida", detail: "Laminado", desc: "Perfis finos pretos ou anodizados com vedação perimetral." },
      { group: "Ambientes", title: "Espelho lapidado", price: "R$ 580", detail: "Por m2", desc: "Colagem segura com cola neutra que não mancha o verso." },
      { group: "Reparo", title: "Manutenção de box", price: "R$ 240", detail: "Visita", desc: "Troca de roldanas, batedores e silicone mofado." }
    ],
    schedule: [
      ["Orçamento", "24 horas", "Com medidas aproximadas"],
      ["Medição final", "Após piso pronto", "Laser no ambiente"],
      ["Fabricação", "10 a 15 dias", "Conforme tipo de vidro"],
      ["Instalação", "Manhã ou tarde", "Equipe própria"]
    ],
    team: [
      ["Roberto Alves", "Engenharia", "Atuação em esquadrias de alumínio e vidros laminados há quinze anos."],
      ["Marcelo Souza", "Instalação", "Lidera equipe cuidadosa com pisos novos e vedação."]
    ],
    quotes: [
      ["A janela sobreposta acabou com o barulho da avenida no quarto do bebê.", "Patrícia e Leo", "Paulista"],
      ["Silicone fino e uniforme, bem diferente das instalações corridas que já vi.", "Estúdio Pedra", "SP"],
      ["Entregaram no dia combinado sem lascar nenhuma pedra do banheiro.", "Alto Reformas", "Parceiro"]
    ],
    faq: [
      ["Qual a diferença entre temperado e laminado?", "O laminado retém estilhaços em película e também melhora o isolamento acústico."],
      ["Vocês emitem laudo de norma técnica?", "Sim, todos os vidros seguem normas de segurança vigentes."],
      ["Quando chamar para medir?", "Sempre depois que o piso, soleira e revestimento estiverem finalizados."],
      ["Fazem troca de borracha e silicone antigo?", "Sim, agendamos visitas rápidas de manutenção mesmo para box feito por terceiros."]
    ]
  },
  {
    slug: "jardim-plano",
    brand: "Jardim Plano",
    mono: "JP",
    niche: "Paisagismo urbano",
    cat: "Construção",
    arch: "H",
    tagline: "Paisagismo para varandas, quintais e coberturas",
    blurb: "Espécies escolhidas pela luz real do lugar, drenagem certa e baixa manutenção.",
    price: "Projeto a partir de R$ 2.800",
    city: "São Paulo",
    address: "Rua Mourato Coelho, 1210",
    hours: "Segunda a sábado, 9h às 18h",
    phone: "(11) 3034 6120",
    lead: "Lígia Prado",
    role: "Paisagista e bióloga",
    cta: "Agendar visita",
    facts: [["Plantas", "Por insolação real"], ["Drenagem", "Camada completa"], ["Irrigação", "Opcional automática"]],
    items: [
      { group: "Projetos", title: "Varanda até 15 m2", price: "R$ 2.800", detail: "Completo", desc: "Seleção de vasos, substrato leve, espécie por sol e guia de rega." },
      { group: "Projetos", title: "Quintal ou cobertura", price: "R$ 5.400", detail: "A partir de", desc: "Canteiros, pedras, iluminação baixa e irrigação programada." },
      { group: "Execução", title: "Plantio completo", price: "Sob orçamento", detail: "Equipe própria", desc: "Entrega de mudas, terra adubada, drenagem e limpeza final." },
      { group: "Cuidado", title: "Manutenção mensal", price: "R$ 420", detail: "Por visita", desc: "Poda de formação, adubação orgânica e controle preventivo de pragas." },
      { group: "Diagnóstico", title: "Socorro de plantas", price: "R$ 320", detail: "Visita única", desc: "Avalia por que seu jardim está secando ou amarelando." },
      { group: "Comercial", title: "Recepção e cafés", price: "Sob planta", detail: "Internas", desc: "Espécies resistentes à meia sombra e ar condicionado." }
    ],
    schedule: [
      ["Visita", "1 hora", "Medição de sol e vento"],
      ["Projeto", "10 dias úteis", "Lista clara de espécies"],
      ["Implantação", "1 a 2 dias", "Proteção de piso e elevador"],
      ["Guia", "Impresso", "Rotina simples de rega"]
    ],
    team: [
      ["Lígia Prado", "Paisagista", "Bióloga com onze anos desenhando jardins que continuam bonitos depois de um ano."],
      ["Caio Mendes", "Jardineiro chefe", "Cuida de drenagem, substrato leve e irrigação por gotejamento."]
    ],
    quotes: [
      ["Minhas plantas finalmente sobreviveram ao vento da varanda no décimo andar.", "Fernanda Alves", "Pinheiros"],
      ["O guia de rega diz exatamente o dia e o volume de água sem complicação.", "Marina Tavares", "Arquiteta"],
      ["A manutenção mensal resolveu o jardim da loja.", "Ponto Três", "SP"]
    ],
    faq: [
      ["Vasos grandes deixam a laje pesada demais?", "Usamos substrato leve e argila expandida para respeitar a carga da varanda."],
      ["Tem opções seguras para quem tem gato ou cachorro?", "Sim, montamos o projeto inteiramente com espécies não tóxicas."],
      ["Vocês instalam irrigação automática?", "Sim, com temporizador discreto ligado ao ponto de água existente."],
      ["Como lidar com varanda sem sol direto?", "Existem diversas espécies tropicais de sombra que crescem saudáveis em luz difusa."]
    ]
  },
  {
    slug: "trilha-serra",
    brand: "Trilha Serra",
    mono: "TS",
    niche: "Ecoturismo e pousada",
    cat: "Turismo",
    arch: "A",
    tagline: "Chalés na mata e trilhas guiadas na Mantiqueira",
    blurb: "Cinco cabanas de madeira com lareira, café colhido no sítio e caminhadas saindo da porta.",
    price: "Diária a partir de R$ 590",
    city: "São Bento do Sapucaí, SP",
    address: "Estrada do Paiol, km 6",
    hours: "Recepção das 8h às 21h",
    phone: "(12) 3971 4402",
    lead: "Marcos e Júlia",
    role: "Anfitriões e guias",
    cta: "Consultar datas",
    facts: [["Cabanas", "5 privativas"], ["Altitude", "1.450 metros"], ["Trilhas", "3 guiadas"]],
    items: [
      { group: "Hospedagem", title: "Cabana Pinheiro", price: "R$ 590", detail: "Casal", desc: "Lareira a lenha, varanda fechada para vale e banheira com vista." },
      { group: "Hospedagem", title: "Cabana Pedra", price: "R$ 720", detail: "Casal", desc: "Mais alta e isolada, com pequena cozinha e rede de descanso." },
      { group: "Hospedagem", title: "Casa do Bosque", price: "R$ 980", detail: "Até 4 pessoas", desc: "Dois quartos, sala ampla com fogão a lenha e quintal próprio." },
      { group: "Passeios", title: "Caminhada ao nascer do sol", price: "R$ 120", detail: "Por pessoa", desc: "Subida guiada de nível leve com café coado na chegada." },
      { group: "Passeios", title: "Roteiro das cachoeiras", price: "R$ 160", detail: "Meio dia", desc: "Três quedas d'água em área preservada com parada para almoço." },
      { group: "Incluso", title: "Café da montanha", price: "Incluso", detail: "8h às 10h30", desc: "Pão de fermentação natural, queijos da serra e doce de abóbora." }
    ],
    schedule: [
      ["Check in", "14h00", "Lenha seca já separada"],
      ["Check out", "12h00", "Saída tranquila"],
      ["Trilhas", "Saída às 6h e 9h", "Reserva na véspera"],
      ["Inverno", "Maio a agosto", "Reserve com antecedência"]
    ],
    team: [
      ["Marcos Prado", "Guia credenciado", "Conhece todas as trilhas e fazendas produtoras da região."],
      ["Júlia Prado", "Cozinha", "Prepara café da manhã e jantares sazonais sob encomenda."]
    ],
    quotes: [
      ["O silêncio à noite e a lareira pronta fizeram nosso fim de semana passar devagar.", "Ana e Bruno", "São Paulo"],
      ["As trilhas saem praticamente da varanda sem precisar pegar carro.", "Diego Costa", "Campinas"],
      ["Comida caseira simples e muito saborosa.", "Renata Dias", "RJ"]
    ],
    faq: [
      ["Precisa de carro 4x4 para chegar?", "Não, apenas um trecho curto de estrada de terra conservada que carros comuns sobem bem."],
      ["Tem sinal de celular e internet?", "Wi fi por satélite em todas as cabanas; sinal de operadora oscila nas trilhas."],
      ["Aceitam crianças?", "Sim, na Casa do Bosque há espaço seguro e trilhas curtas fáceis."],
      ["Qual a política de cancelamento?", "Grátis até dez dias antes ou crédito para outra data."]
    ]
  },
  {
    slug: "rota-vinho-sul",
    brand: "Rota do Vinho",
    mono: "RV",
    niche: "Roteiros de vinícolas",
    cat: "Turismo",
    arch: "E",
    tagline: "Roteiros privativos por pequenas vinícolas da serra",
    blurb: "Motorista dedicado, visitas marcadas direto com o enólogo e almoço fora do circuito lotado.",
    price: "R$ 380 por pessoa",
    city: "Bento Gonçalves, RS",
    address: "Saída de hoteis da cidade",
    hours: "Terça a domingo, 9h às 17h30",
    phone: "(54) 3451 8890",
    lead: "Eduardo Keller",
    role: "Guia e sommelier",
    cta: "Montar roteiro",
    facts: [["Grupo", "Até 6 pessoas"], ["Vinícolas", "3 visitas por dia"], ["Transporte", "Van executiva"]],
    items: [
      { group: "Roteiros", title: "Vale dos Vinhedos íntimo", price: "R$ 380", detail: "Dia inteiro", desc: "Três produtores familiares com degustação guiada e parada em queijaria." },
      { group: "Roteiros", title: "Pinto Bandeira espumantes", price: "R$ 420", detail: "Dia inteiro", desc: "Foco em método tradicional com visita às caves subterrâneas." },
      { group: "Roteiros", title: "Caminhos de Pedra", price: "R$ 350", detail: "Dia inteiro", desc: "Combina arquitetura histórica, padaria colonial e duas vinícolas." },
      { group: "Privativo", title: "Carro exclusivo casal", price: "R$ 990", detail: "Total casal", desc: "Roteiro ajustado ao ritmo de vocês sem seguir relógio de excursão." },
      { group: "Privativo", title: "Grupo de amigos", price: "R$ 1.850", detail: "Até 6 pessoas", desc: "Inclui coleta no hotel e retorno seguro após a última taça." },
      { group: "Dica", title: "Envio das garrafas", price: "Orientado", detail: "Direto da vinícola", desc: "Organizamos despachos pelos produtores para não pesar na mala." }
    ],
    schedule: [
      ["09h00", "Embarque", "No hotel ou pousada"],
      ["10h e 14h", "Vinícolas", "Agendamento direto"],
      ["12h30", "Almoço", "Mesa reservada antes"],
      ["17h30", "Retorno", "Sem preocupação em dirigir"]
    ],
    team: [
      ["Eduardo Keller", "Sommelier e guia", "Nove anos levando visitantes para vinícolas que não recebem grandes ônibus."],
      ["Roberto Weber", "Motorista", "Conhece cada estrada secundária e horário tranquilo da serra."]
    ],
    quotes: [
      ["Conhecemos dois produtores que nos receberam no próprio porão com história real.", "Marcos e Bia", "SP"],
      ["Beber com calma sem ninguém precisando dirigir valeu cada centavo.", "Fernanda Dias", "BH"],
      ["Zero parada forçada em loja de souvenir.", "Paulo Mendes", "Curitiba"]
    ],
    faq: [
      ["As degustações já estão incluídas?", "Algumas vinícolas cobram taxa direta abatida na compra de garrafas; informamos tudo antes."],
      ["Vocês atendem o ano inteiro?", "Sim. A vindima vai de janeiro a março; o outono tem cores bonitas em abril e maio."],
      ["Posso alterar uma vinícola do roteiro?", "Claro, desde que haja disponibilidade na agenda do produtor."],
      ["Tem opção sem álcool para acompanhantes?", "Sim, suco de uva integral artesanal em todas as paradas."]
    ]
  },
  {
    slug: "vela-solta",
    brand: "Vela Solta",
    mono: "VS",
    niche: "Passeios de barco",
    cat: "Turismo",
    arch: "H",
    tagline: "Passeio de veleiro sem som alto nem lotação",
    blurb: "Roteiros de dia inteiro ou pôr do sol para até oito pessoas com capitão local.",
    price: "A partir de R$ 260 por pessoa",
    city: "Ilhabela, São Paulo",
    address: "Marina do Saco da Capela",
    hours: "Saídas diárias conforme maré",
    phone: "(12) 3896 5502",
    lead: "Cap. Henrique Dias",
    role: "Skipper habilitado",
    cta: "Consultar saída",
    facts: [["Lotação", "Máximo 8 pessoas"], ["Veleiro", "36 pés revisado"], ["Segurança", "Coletes e rádio"]],
    items: [
      { group: "Saídas", title: "Baías do norte", price: "R$ 260", detail: "5 horas", desc: "Duas paradas em águas abrigadas com máscara e snorkel inclusos." },
      { group: "Saídas", title: "Pôr do sol no canal", price: "R$ 220", detail: "2h30", desc: "Velejada silenciosa no fim da tarde com fruta e água gelada." },
      { group: "Privativo", title: "Barco fechado dia todo", price: "R$ 2.100", detail: "Até 8 pessoas", desc: "Roteiro escolhido em conjunto na manhã conforme direção do vento." },
      { group: "Privativo", title: "Fim de semana a bordo", price: "Sob consulta", detail: "2 cabines", desc: "Pernoite em enseada calma para casais ou família pequena." },
      { group: "Incluso", title: "Equipamento de mergulho", price: "Incluso", detail: "Higienizado", desc: "Máscaras, flutuadores e ducha de água doce no convés." },
      { group: "Clima", title: "Garantia de tempo", price: "Remarcação", detail: "Sem custo", desc: "Se o vento ou chuva impedir saída segura, reagendamos ou devolvemos." }
    ],
    schedule: [
      ["09h30", "Embarque", "Briefing rápido de segurança"],
      ["12h00", "Parada de almoço", "Restaurante de praia opcional"],
      ["14h30", "Segunda baía", "Nado tranquilo"],
      ["16h00", "Retorno", "Chegada antes do escurecer"]
    ],
    team: [
      ["Henrique Dias", "Capitão", "Mais de dez anos navegando no litoral norte paulista."],
      ["Caio Santos", "Marinheiro", "Auxilia manobras, snorkel e conforto a bordo."]
    ],
    quotes: [
      ["Navegar em silêncio só ouvindo o vento e a água não tem nada a ver com escuna cheia.", "Camila e Leo", "SP"],
      ["Quando o tempo virou no domingo, remarcaram sem nenhuma dificuldade.", "André Costa", "Campinas"],
      ["Barco limpo, banheiro funcionando e muita calma com as crianças.", "Família Prado", "São José"]
    ],
    faq: [
      ["E se alguém enjoar?", "Priorizamos rotas abrigadas e levamos orientação simples antes da saída."],
      ["Pode levar bebida e lanche?", "Sim, temos cooler com gelo disponível no barco."],
      ["É permitido levar caixa de som alta?", "Preferimos manter o passeio silencioso para aproveitar o som do mar."],
      ["Precisa saber nadar?", "Não. Oferecemos flutuadores confortáveis e paradas próximas à praia."]
    ]
  },
  {
    slug: "garagem-oitenta",
    brand: "Garagem Oitenta",
    mono: "G8",
    niche: "Oficina mecânica especializada",
    cat: "Automotivo",
    arch: "E",
    tagline: "Revisão automotiva com peça mostrada e vídeo do serviço",
    blurb: "Diagnóstico eletrônico, suspensão, freios e troca de óleo sem empurrar peça desnecessária.",
    price: "Revisão a partir de R$ 420",
    city: "Lapa, São Paulo",
    address: "Rua Clélia, 1640",
    hours: "Segunda a sexta, 8h às 18h",
    phone: "(11) 3864 7710",
    lead: "Marcelo Nogueira",
    role: "Mecânico chefe",
    cta: "Agendar diagnóstico",
    facts: [["Orçamento", "Aprovado antes"], ["Prova", "Peça antiga entregue"], ["Garantia", "1 ano no serviço"]],
    items: [
      { group: "Revisões", title: "Revisão periódica básica", price: "R$ 420", detail: "1 dia", desc: "Óleo sintético, filtros, leitura de scanner e checagem de 30 itens." },
      { group: "Revisões", title: "Revisão de viagem", price: "R$ 260", detail: "Meio dia", desc: "Freios, amortecedores, pneus, luzes e fluido de arrefecimento." },
      { group: "Sistemas", title: "Freio dianteiro completo", price: "R$ 580", detail: "A partir de", desc: "Pastilhas, verificação de disco e sangria do fluido." },
      { group: "Sistemas", title: "Suspensão e amortecedores", price: "Sob modelo", detail: "Itemizado", desc: "Diagnóstico em elevador mostrando exatamente qual bucha está gasta." },
      { group: "Compra", title: "Laudo pré compra", price: "R$ 340", detail: "2 horas", desc: "Análise mecânica e eletrônica antes de fechar carro seminovo." },
      { group: "Extra", title: "Troca de correia", price: "Sob modelo", detail: "Kit completo", desc: "Inclui tensor e bomba d'água quando indicado no manual." }
    ],
    schedule: [
      ["08h00", "Recepção", "Entrada com checklist visual"],
      ["11h30", "Aprovação", "Vídeo curto do que precisa"],
      ["17h00", "Entrega", "Peças antigas à mostra"],
      ["Sábado", "Fechado", "Somente segunda a sexta"]
    ],
    team: [
      ["Marcelo Nogueira", "Diretor técnico", "Dezoito anos em manutenção de veículos nacionais e importados."],
      ["Bruno Silva", "Eletrônica", "Especialista em scanner e diagnóstico de falhas intermitentes."]
    ],
    quotes: [
      ["Mandaram um vídeo mostrando a folga na suspensão e deixaram as peças trocadas no porta malas.", "Eduardo Alves", "Lapa"],
      ["O laudo pré compra evitou um prejuízo gigante em um carro maquiado.", "Felipe Dias", "Perdizes"],
      ["Oficina limpa, preço combinado antes e carro entregue no horário.", "Renata Costa", "Pompeia"]
    ],
    faq: [
      ["A oficina trabalha com peças paralelas?", "Sempre oferecemos opção genuína ou de primeira linha e o cliente decide antes."],
      ["Atendem carro híbrido?", "Realizamos revisão de freios, suspensão e itens básicos; bateria alta tensão vai à concessionária."],
      ["Preciso agendar com antecedência?", "Recomendamos agendar com dois dias para garantir vaga no elevador."],
      ["Posso aguardar no local?", "Para diagnósticos rápidos e revisões de viagem há sala confortável com café."]
    ]
  },
  {
    slug: "brilho-auto",
    brand: "Brilho Auto",
    mono: "BA",
    niche: "Estética automotiva",
    cat: "Automotivo",
    arch: "D",
    tagline: "Lavagem detalhada, higienização e proteção de pintura",
    blurb: "Pincéis macios, produtos neutros e cuidado real com couro, plásticos e verniz.",
    price: "Lavagem R$ 110",
    city: "Vila Olímpia, São Paulo",
    address: "Rua Casa do Ator, 620",
    hours: "Segunda a sábado, 8h às 19h",
    phone: "(11) 3045 3309",
    lead: "Lucas Santos",
    role: "Especialista em detalhamento",
    cta: "Agendar cuidado",
    facts: [["Verniz", "Medição antes"], ["Produtos", "pH neutro"], ["Box", "Coberto e iluminado"]],
    items: [
      { group: "Lavagem", title: "Lavagem técnica", price: "R$ 110", detail: "90 min", desc: "Rodas, caixas de roda, cantos de emblema e secagem sem arriscar verniz." },
      { group: "Lavagem", title: "Lavagem com cera", price: "R$ 160", detail: "2 horas", desc: "Proteção hidrofóbica que facilita a manutenção pelos próximos meses." },
      { group: "Interna", title: "Higienização de bancos", price: "R$ 360", detail: "1 dia", desc: "Extração profunda em tecido ou limpeza fosca e hidratação de couro." },
      { group: "Interna", title: "Remoção de odores", price: "R$ 180", detail: "Ozônio", desc: "Tratamento do sistema de ar condicionado e carpetes." },
      { group: "Pintura", title: "Polimento comercial", price: "R$ 890", detail: "2 dias", desc: "Redução de riscos leves de lava rápido devolvendo brilho limpo." },
      { group: "Pintura", title: "Vitrificação cerâmica", price: "R$ 1.800", detail: "3 dias", desc: "Camada de alta durabilidade com revisão anual recomendada." }
    ],
    schedule: [
      ["Segunda a sexta", "8h às 19h", "Box coberto"],
      ["Sábado", "8h às 16h", "Somente com horário"],
      ["Secagem", "Soprador", "Sem pano áspero"],
      ["Entrega", "Checklist de luz", "Conferência na retirada"]
    ],
    team: [
      ["Lucas Santos", "Detailer", "Nove anos atuando em correção de verniz e proteção de carros clássicos e diários."],
      ["Gabriel Reis", "Acabamento interno", "Foco em recuperação de couro fosco e tetos delicados."]
    ],
    quotes: [
      ["O volante voltou com aspecto fosco natural em vez de oleoso e escorregadio.", "Marcos Paulo", "Vila Olímpia"],
      ["O cheiro antigo de cigarro desapareceu de verdade depois da higienização.", "Sofia Andrade", "Itaim"],
      ["Pontualidade rara para entregar carro no fim do dia.", "Henrique Lima", "Moema"]
    ],
    faq: [
      ["O polimento remove riscos fundos?", "Riscos que passaram pelo verniz até a tinta exigem retoque de funilaria."],
      ["Quanto tempo o carro fica seco após higienização?", "Usamos secagem controlada para entregar pronto para uso no mesmo dia."],
      ["Posso lavar normalmente após vitrificação?", "Sim, usando shampoo neutro e evitando vassouras de lava rápido."],
      ["Atendem motos?", "Sim, lavagem técnica e proteção de pintura para motos sob agendamento."]
    ]
  },
  {
    slug: "eixo-certo",
    brand: "Eixo Certo",
    mono: "EC",
    niche: "Centro automotivo e pneus",
    cat: "Automotivo",
    arch: "C",
    tagline: "Pneus, alinhamento 3D e balanceamento sem empurro",
    blurb: "Tabela de marcas com data de fabricação visível e ajuste impresso antes e depois.",
    price: "Alinhamento R$ 110",
    city: "Tatuapé, São Paulo",
    address: "Avenida Celso Garcia, 4120",
    hours: "Segunda a sábado, 8h às 18h",
    phone: "(11) 2091 5510",
    lead: "Ricardo Matos",
    role: "Gerente técnico",
    cta: "Cotar pneu",
    facts: [["Relatório", "Antes e depois"], ["Borracha", "Lote recente"], ["Troca", "Em 45 minutos"]],
    items: [
      { group: "Serviços", title: "Alinhamento 3D", price: "R$ 110", detail: "30 min", desc: "Impressão completa de ângulos de direção e cambagem." },
      { group: "Serviços", title: "Balanceamento de 4 rodas", price: "R$ 120", detail: "30 min", desc: "Elimina vibração no volante entre 80 e 120 km/h." },
      { group: "Serviços", title: "Rodízio de pneus", price: "R$ 90", detail: "Recomendado", desc: "Troca de posição a cada 10.000 km para desgaste uniforme." },
      { group: "Pneus", title: "Aro 14 e 15", price: "R$ 320", detail: "A partir de", desc: "Marcas reconhecidas com bico novo incluído na montagem." },
      { group: "Pneus", title: "Aro 16 e 17", price: "R$ 490", detail: "A partir de", desc: "Opções silenciosas para cidade e estrada." },
      { group: "Reparo", title: "Vulcanização a frio", price: "R$ 55", detail: "Na hora", desc: "Conserto seguro para furo simples na banda de rodagem." }
    ],
    schedule: [
      ["Segunda a sexta", "8h às 18h", "Ordem de chegada ou hora"],
      ["Sábado", "8h às 14h", "Troca rápida"],
      ["Calibragem", "Gratuita", "Qualquer motorista"],
      ["Descarte", "Ecológico", "Pneus velhos reciclados"]
    ],
    team: [
      ["Ricardo Matos", "Coordenação", "Vinte anos trabalhando com geometria veicular e pneus."],
      ["Bruno Almeida", "Alinhador", "Opera o equipamento 3D com conferência de folgas antes de alinhar."]
    ],
    quotes: [
      ["Me mostraram que não precisava trocar o pivô, só alinhar o carro.", "Carlos Eduardo", "Tatuapé"],
      ["Saí com o papel impresso mostrando exatamente o ajuste feito.", "André Dias", "Penha"],
      ["Troquei os quatro pneus em menos de uma hora com bicos novos.", "Juliana Costa", "Mooca"]
    ],
    faq: [
      ["O que é a data DOT no pneu?", "É o código que indica semana e ano de fabricação; trabalhamos apenas com lotes novos."],
      ["Quando fazer alinhamento?", "Ao trocar pneus, cair em buraco forte ou perceber o carro puxando para um lado."],
      ["Vocês desempenam roda de liga leve?", "Sim, avaliamos antes para garantir segurança estrutural."],
      ["Aceitam parcelamento?", "Até seis vezes sem juros na troca de jogo de pneus."]
    ]
  },
  {
    slug: "chave-mestra-auto",
    brand: "Chave Mestra",
    mono: "CM",
    niche: "Eletrônica e injeção automotiva",
    cat: "Automotivo",
    arch: "F",
    tagline: "Diagnóstico elétrico e injeção sem troca aleatória",
    blurb: "Osciloscópio, teste de bateria, chicotes e chaves codificadas resolvidas com técnica.",
    price: "Diagnóstico R$ 190",
    city: "Bela Vista, Campinas",
    address: "Avenida Brasil, 940",
    hours: "Segunda a sexta, 8h às 18h",
    phone: "(19) 3241 8890",
    lead: "Fernando Ribeiro",
    role: "Técnico eletrônico",
    cta: "Agendar leitura",
    facts: [["Equipamento", "Osciloscópio"], ["Chaves", "Codificação rápida"], ["Garantia", "6 meses"]],
    items: [
      { group: "Diagnóstico", title: "Scanner avançado", price: "R$ 190", detail: "1 hora", desc: "Leitura de falhas reais com explicação do motivo em português claro." },
      { group: "Diagnóstico", title: "Teste de bateria e alternador", price: "R$ 90", detail: "20 min", desc: "Medição sob carga para saber se a bateria realmente precisa ser trocada." },
      { group: "Injeção", title: "Limpeza de bicos", price: "R$ 280", detail: "Bancada", desc: "Equalização de vazão e troca de filtros quando realmente necessário." },
      { group: "Elétrica", title: "Reparo de chicote", price: "Sob hora", detail: "Solda isolada", desc: "Correção limpa sem emenda improvisada ou fita solta." },
      { group: "Chaves", title: "Cópia codificada", price: "R$ 360", detail: "A partir de", desc: "Corte preciso e programação de transponder na hora." },
      { group: "Ar", title: "Recarga de ar condicionado", price: "R$ 240", detail: "Com teste", desc: "Busca prévia de vazamento antes de repor o gás." }
    ],
    schedule: [
      ["Segunda a sexta", "8h às 18h", "Diagnóstico agendado"],
      ["Urgência", "Encaixe manhã", "Bateria ou chave perdida"],
      ["Relatório", "Enviado", "Leitura antes da troca"],
      ["Estacionamento", "Interno", "Pátio fechado"]
    ],
    team: [
      ["Fernando Ribeiro", "Eletrônica", "Quinze anos resolvendo falhas complexas de injeção e módulos."],
      ["Tiago Almeida", "Chaveiro automotivo", "Especialista em imobilizadores e chaves presenciais."]
    ],
    quotes: [
      ["Três oficinas condenaram o módulo e ele achou um fio oxidado em quarenta minutos.", "Paulo Henrique", "Campinas"],
      ["Fiz a chave reserva sem pagar preço de concessionária.", "Mariana Rocha", "Cambuí"],
      ["O teste de bateria evitou trocar uma peça ainda boa.", "Lucas Dias", "Taquaral"]
    ],
    faq: [
      ["Vocês cobram diagnóstico se fizer o conserto?", "O valor do diagnóstico é abatido na execução do serviço aprovado."],
      ["Fazem chave mesmo se eu perdi todas?", "Sim, mediante documentação do veículo e comprovante de propriedade."],
      ["A luz de injeção acendeu. Posso continuar rodando?", "Se estiver piscando ou o carro falhar, recomendamos parar e agendar leitura."],
      ["Atendem frotas pequenas?", "Sim, com faturamento quinzenal para empresas cadastradas."]
    ]
  },
  {
    slug: "casa-das-flores-ev",
    brand: "Casa das Flores",
    mono: "CF",
    niche: "Espaço para eventos",
    cat: "Eventos",
    arch: "H",
    tagline: "Casarão com jardim para celebrações até 150 pessoas",
    blurb: "Área coberta envidraçada, gerador próprio, cozinha de apoio e liberdade de fornecedores.",
    price: "A partir de R$ 9.500",
    city: "Alto da Boa Vista, São Paulo",
    address: "Rua Américo Brasiliense, 210",
    hours: "Visitas com hora marcada",
    phone: "(11) 5524 6109",
    lead: "Renata Borges",
    role: "Gestora do espaço",
    cta: "Agendar visita",
    facts: [["Capacidade", "Até 150 sentados"], ["Gerador", "Incluso"], ["Horário", "Até 02h"]],
    items: [
      { group: "Locação", title: "Almoço de sábado", price: "R$ 9.500", detail: "8 horas", desc: "Acesso ao jardim, salão coberto, mesas de madeira e cozinha de apoio." },
      { group: "Locação", title: "Casamento noite", price: "R$ 13.800", detail: "10 horas", desc: "Inclui gerador de emergência, seguranças e equipe de limpeza contínua." },
      { group: "Locação", title: "Evento corporativo", price: "R$ 6.800", detail: "Terça a quinta", desc: "Perfeito para lançamentos, encontros anuais e workshops com luz natural." },
      { group: "Inclusos", title: "Mobiliário base", price: "Incluso", detail: "150 lugares", desc: "Mesas redondas, cadeiras de madeira e bar de apoio." },
      { group: "Inclusos", title: "Suíte de preparo", price: "Inclusa", detail: "Privativa", desc: "Sala silenciosa com espelho amplo e ar condicionado." },
      { group: "Extras", title: "Tenda adicional", price: "R$ 2.200", detail: "Dias de chuva", desc: "Cobertura transparente no jardim preservando a vista." }
    ],
    schedule: [
      ["Visitas", "Terça a sábado", "Com hora marcada"],
      ["Montagem", "A partir das 8h", "Dia do evento"],
      ["Som no jardim", "Até 22h", "Salão fechado até 02h"],
      ["Estacionamento", "Valet parceiro", "Rua tranquila"]
    ],
    team: [
      ["Renata Borges", "Coordenação", "Acompanha o cronograma de entrada e saída de todos os fornecedores."],
      ["Carlos Silva", "Infraestrutura", "Cuida de elétrica, gerador e manutenção do jardim."]
    ],
    quotes: [
      ["Nosso casamento aconteceu inteiro com luz natural e chuva mansa sem nenhum estresse.", "Ana e Felipe", "Casamento"],
      ["Poder trazer nosso buffet e banda sem taxa abusiva fez toda diferença.", "Cláudia e Leo", "Festa 50 anos"],
      ["Banheiros sempre impecáveis durante toda a noite.", "Diretoria Kairós", "Corporativo"]
    ],
    faq: [
      ["Somos obrigados a contratar fornecedores da casa?", "Não. Você tem liberdade total, apenas pedimos seguro e cadastro simples."],
      ["E se chover na cerimônia do jardim?", "O plano B acontece no salão envidraçado voltado para as árvores sem custo extra."],
      ["Quantos convidados cabem em formato coquetel?", "Até 180 pessoas com circulação confortável."],
      ["Há cobrança de taxa de limpeza?", "A equipe de limpeza durante e após o evento já está incluída no valor."]
    ]
  },
  {
    slug: "som-no-salao",
    brand: "Som no Salão",
    mono: "SS",
    niche: "Sonorização e iluminação",
    cat: "Eventos",
    arch: "F",
    tagline: "Som limpo e luz quente pensada para o ambiente",
    blurb: "Equipamento revisado, cabeamento escondido e iluminação discreta sem efeito exagerado.",
    price: "A partir de R$ 2.400",
    city: "São Paulo e interior",
    address: "Base no Jaguaré",
    hours: "Atendimento sob reserva",
    phone: "(11) 3714 2290",
    lead: "Diego Almeida",
    role: "Técnico de áudio",
    cta: "Cotar estrutura",
    facts: [["Áudio", "Line array compacto"], ["Luz", "Cênica quente"], ["Equipe", "Técnico presente"]],
    items: [
      { group: "Som", title: "Pacote Cerimônia", price: "R$ 2.400", detail: "Até 120 pessoas", desc: "Microfones sem fio revisados, caixas discretas e operador." },
      { group: "Som", title: "Festa completa", price: "R$ 4.600", detail: "Banda ou DJ", desc: "Mesa digital, subgraves limpos e monitoração de palco." },
      { group: "Som", title: "Palestra corporativa", price: "R$ 2.900", detail: "Meio dia", desc: "Microfones lapela, caixa frontal e gravação do áudio." },
      { group: "Luz", title: "Iluminação cênica", price: "R$ 1.800", detail: "16 pontos", desc: "Pontos de luz âmbar em colunas, jardim e mesa de doces." },
      { group: "Luz", title: "Pista minimalista", price: "R$ 2.100", detail: "Controlada", desc: "Luz de pista quente e ritmada sem flash agressivo na foto." },
      { group: "Projeção", title: "Telão e projetor laser", price: "R$ 1.600", detail: "Alta nitidez", desc: "Visível mesmo em salas com iluminação natural." }
    ],
    schedule: [
      ["Vistoria", "Planta ou foto", "Cálculo de carga elétrica"],
      ["Montagem", "4 horas antes", "Cabos escondidos e testados"],
      ["Passagem de som", "1 hora antes", "Junto ao músico"],
      ["Desmontagem", "Após encerramento", "Rápida e silenciosa"]
    ],
    team: [
      ["Diego Almeida", "Engenharia de som", "Doze anos operando shows acústicos, casamentos e conferências."],
      ["Marcelo Lopes", "Iluminação", "Desenha luz pensando tanto na pista quanto nas fotografias."]
    ],
    quotes: [
      ["Os fotógrafos agradeceram porque não tinha luz verde piscando no rosto de ninguém.", "Estúdio Norte", "Parceiro"],
      ["Todos os convidados ouviram os votos claros até no fundo do jardim.", "Casa das Flores", "Espaço"],
      ["Zero microfonia durante a palestra inteira.", "Nuvem ERP", "Evento anual"]
    ],
    faq: [
      ["Vocês levam cabos de energia e extensões?", "Sim, estrutura completa com réguas protegidas e passadores de cabo."],
      ["Trabalham com gerador?", "Sim, alinhamos o consumo elétrico exato com a equipe do espaço."],
      ["O técnico permanece até o final da festa?", "Sim, durante toda a operação até a desmontagem."],
      ["Vocês fazem DJ também?", "Indicamos dois DJs parceiros de repertório eclético se necessário."]
    ]
  },
  {
    slug: "mesa-posta-loc",
    brand: "Mesa Posta",
    mono: "MP",
    niche: "Locação de louças e mobília",
    cat: "Eventos",
    arch: "C",
    tagline: "Louças, taças e toalhas de linho para alugar",
    blurb: "Acervo bem cuidado entregue em caixas limpas e recolhido sem precisar lavar.",
    price: "Conjunto a partir de R$ 28",
    city: "São Paulo",
    address: "Rua Mourato Coelho, 1410",
    hours: "Segunda a sexta, 9h às 18h",
    phone: "(11) 3031 6645",
    lead: "Helena Duarte",
    role: "Curadoria de acervo",
    cta: "Montar lista",
    facts: [["Devolução", "Sem lavar louça"], ["Taças", "Cristal fino"], ["Entrega", "Agendada"]],
    items: [
      { group: "Louças", title: "Conjunto jantar 4 peças", price: "R$ 28", detail: "Por convidado", desc: "Prato raso, sobremesa, garfo e faca em porcelana branca e inox." },
      { group: "Louças", title: "Cerâmica artesanal", price: "R$ 42", detail: "Por convidado", desc: "Tons crus e cinza claro com leve variação natural de esmalte." },
      { group: "Taças", title: "Trio de taças cristal", price: "R$ 24", detail: "Por convidado", desc: "Água, vinho e espumante embaladas em racks seguros." },
      { group: "Têxteis", title: "Toalha de linho lavada", price: "R$ 130", detail: "3,0 x 1,8 m", desc: "Cores areia, terracota suave, grafite e branco quente." },
      { group: "Têxteis", title: "Guardanapo de tecido", price: "R$ 9", detail: "Unidade", desc: "Passados e prontos para uso na mesa." },
      { group: "Mobília", title: "Cadeira de madeira", price: "R$ 32", detail: "Unidade", desc: "Encosto confortável para jantares longos." }
    ],
    schedule: [
      ["Reserva", "Lista por email", "Bloqueio de data"],
      ["Entrega", "Véspera do evento", "Conferida em caixa"],
      ["Recolha", "Dia útil seguinte", "Sem necessidade de lavar"],
      ["Quebra", "Tabela justa", "Custo unitário no contrato"]
    ],
    team: [
      ["Helena Duarte", "Acervo", "Seleciona peças atemporais pensadas para jantares íntimos e festas."],
      ["Caio Silva", "Logística", "Cuida de higienização industrial e transporte protegido."]
    ],
    quotes: [
      ["Recebi tudo embalado impecável e devolvi no dia seguinte sem passar horas lavando.", "Boa Mesa", "Buffet"],
      ["A mesa com toalha areia e cerâmica artesanal mudou o clima do nosso almoço.", "Mariana Dias", "Aniversário"],
      ["Contagem clara na entrega e na retirada sem cobrança injusta.", "Casa das Flores", "Eventos"]
    ],
    faq: [
      ["Existe pedido mínimo?", "Atendemos jantares a partir de 12 convidados até festas de 250 pessoas."],
      ["Preciso lavar antes de devolver?", "Não, apenas retire restos sólidos de comida e acomode nos racks originais."],
      ["Posso visitar o showroom para montar a mesa?", "Sim, agendamos horários para você testar combinações de cor e prato."],
      ["E se quebrar uma taça?", "O contrato lista o valor exato de reposição por peça sem multa adicional."]
    ]
  },
  {
    slug: "chave-bela",
    brand: "Chave Bela",
    mono: "CB",
    niche: "Imobiliária boutique",
    cat: "Imóveis",
    arch: "A",
    tagline: "Apartamentos antigos bem localizados e revisados",
    blurb: "Fotos reais sem distorção, planta medida e documentação conferida antes da visita.",
    price: "Curadoria de imóveis",
    city: "Jardins e Higienópolis, SP",
    address: "Rua Bahia, 480",
    hours: "Segunda a sábado, 9h às 18h",
    phone: "(11) 3662 4410",
    lead: "Cristina Lopes",
    role: "Corretora CRECI SP",
    cta: "Agendar visita",
    facts: [["Anúncios", "Fotos sem filtro"], ["Planta", "Medidas reais"], ["Papéis", "Conferidos antes"]],
    items: [
      { group: "Venda", title: "Higienópolis 112 m2", price: "R$ 1.180.000", detail: "2 dorms", desc: "Face norte, janelões originais, taco restaurado e vaga coberta." },
      { group: "Venda", title: "Perdizes 84 m2", price: "R$ 890.000", detail: "2 dorms", desc: "Andar alto, vista aberta e planta fácil de integrar cozinha." },
      { group: "Venda", title: "Pinheiros 68 m2", price: "R$ 940.000", detail: "1 suíte", desc: "Reformado recentemente a quatro minutos do metrô." },
      { group: "Locação", title: "Vila Madalena 75 m2", price: "R$ 5.200", detail: "Pacote", desc: "Semimobiliado, varanda silenciosa para jardim interno." },
      { group: "Proprietários", title: "Avaliação realista", price: "Gratuita", detail: "Comparativo", desc: "Baseada em vendas efetivamente fechadas na quadra." },
      { group: "Jurídico", title: "Due diligence", price: "Inclusa", detail: "Na intermediação", desc: "Certidões de matrícula, vendedor e condomínio checadas antes do sinal." }
    ],
    schedule: [
      ["Segunda a sexta", "9h às 18h", "Visitas acompanhadas"],
      ["Sábado", "9h às 16h", "Roteiro até 3 imóveis"],
      ["Dossiê", "Enviado antes", "Condomínio, IPTU e regras"],
      ["Negociação", "Transparente", "Proposta direta escrita"]
    ],
    team: [
      ["Cristina Lopes", "Direção", "Treze anos vendendo e alugando prédios dos anos 50 a 80 em São Paulo."],
      ["Gabriel Prado", "Corretor e jurídico", "Confere escrituras e acompanha todo o processo de financiamento."]
    ],
    quotes: [
      ["As fotos refletiam exatamente o tamanho da sala quando entramos para visitar.", "Beatriz e Hugo", "Compradores"],
      ["Vendemos nosso apartamento em quarenta dias sem fila de curiosos.", "Roberto Mendes", "Proprietário"],
      ["Recebemos os valores de condomínio e reformas previstas antes mesmo da visita.", "Mariana Rocha", "Locatária"]
    ],
    faq: [
      ["Vocês publicam o mesmo imóvel em dez portais?", "Trabalhamos com carteira enxuta e atendimento direto para manter informações sempre atualizadas."],
      ["Fazem análise para financiamento?", "Apoiamos com simuladores e lista de documentos junto aos bancos."],
      ["Quero vender meu apartamento. Como começar?", "Enviamos uma avaliação baseada em negociações reais do seu prédio e rua."],
      ["Posso visitar um imóvel em dois horários?", "Claro, recomendamos visitar de manhã e no fim da tarde para checar luz e ruído."]
    ]
  },
  {
    slug: "morada-curta",
    brand: "Morada Curta",
    mono: "MC",
    niche: "Locação por temporada",
    cat: "Imóveis",
    arch: "D",
    tagline: "Apartamentos prontos para estadias de uma semana a três meses",
    blurb: "Internet rápida testada, mesa de trabalho real, enxoval completo e conta inclusa.",
    price: "A partir de R$ 280 por noite",
    city: "São Paulo, Rio e Curitiba",
    address: "Gestão própria",
    hours: "Check in autônomo",
    phone: "reservas@moradacurta.demo",
    lead: "Felipe Duarte",
    role: "Gestão de imóveis",
    cta: "Consultar datas",
    facts: [["Estadia", "7 a 90 noites"], ["Internet", "Fibra 300 Mb+"], ["Check in", "Fechadura digital"]],
    items: [
      { group: "São Paulo", title: "Studio Itaim", price: "R$ 320/noite", detail: "38 m2", desc: "Mesa ergonômica, ar condicionado, cozinha completa e academia." },
      { group: "São Paulo", title: "1 dorm Pinheiros", price: "R$ 390/noite", detail: "52 m2", desc: "Rua arborizada, cortina blackout e lavanderia na unidade." },
      { group: "Rio", title: "Botafogo vista calma", price: "R$ 360/noite", detail: "48 m2", desc: "Próximo ao metrô, cama queen e ventilação cruzada." },
      { group: "Curitiba", title: "Batel escritório pronto", price: "R$ 280/noite", detail: "44 m2", desc: "Aquecedor silencioso, cadeira de trabalho e garagem." },
      { group: "Mensal", title: "Pacote 30 dias", price: "25% off", detail: "Contas inclusas", desc: "Condomínio, água, energia, internet e uma limpeza quinzenal." },
      { group: "Proprietários", title: "Administração completa", price: "18%", detail: "Sobre reserva", desc: "Fotos, precificação, limpeza, manutenção e atendimento ao hóspede." }
    ],
    schedule: [
      ["Check in", "A partir das 15h", "Código enviado no dia"],
      ["Check out", "Até 11h", "Sem fila de entrega"],
      ["Limpeza", "Profissional", "Enxoval lavado fora"],
      ["Suporte", "8h às 22h", "Resposta rápida"]
    ],
    team: [
      ["Felipe Duarte", "Operações", "Gerencia quarenta unidades selecionadas em três capitais."],
      ["Juliana Costa", "Hospitalidade", "Acompanha manutenções preventivas e qualidade do enxoval."]
    ],
    quotes: [
      ["Trabalhei um mês inteiro em São Paulo sem nenhuma queda de chamada.", "Henrique Alves", "Consultor"],
      ["A cama é realmente boa e tem panela que funciona na cozinha.", "Laura Mendes", "Arquiteta"],
      ["Aumentei a renda do meu apartamento sem lidar com mensagens à noite.", "Paulo Dias", "Proprietário"]
    ],
    faq: [
      ["Preciso pagar depósito caução?", "Apenas cadastro verificado e política transparente de avarias."],
      ["Emitimos nota para reembolso de empresa?", "Sim, recibo mensal em nome do hóspede ou empresa."],
      ["Posso estender a estadia?", "Havendo disponibilidade no calendário, basta avisar com sete dias."],
      ["Aceitam pets em alguma unidade?", "Sim, identificamos claramente os apartamentos que recebem cães pequenos."]
    ]
  },
  {
    slug: "lote-norte",
    brand: "Lote Norte",
    mono: "LN",
    niche: "Loteamentos residenciais",
    cat: "Imóveis",
    arch: "E",
    tagline: "Terrenos planos com escritura e obra concluída",
    blurb: "Infraestrutura pronta, fiação subterrânea, drenagem entregue e financiamento direto.",
    price: "Lotes a partir de R$ 195.000",
    city: "Interior de São Paulo",
    address: "Rodovia Anhanguera, km 108",
    hours: "Todos os dias, 9h às 17h",
    phone: "(19) 3881 4402",
    lead: "Eng. Marcos Ferreira",
    role: "Urbanismo e vendas",
    cta: "Agendar visita à obra",
    facts: [["Metragem", "300 a 520 m2"], ["Status", "Pronto para construir"], ["Financiamento", "Até 120 meses"]],
    items: [
      { group: "Lotes", title: "Quadra Parque", price: "R$ 195.000", detail: "300 m2", desc: "Topografia plana em rua sem saída próxima à área verde." },
      { group: "Lotes", title: "Quadra Mirante", price: "R$ 265.000", detail: "410 m2", desc: "Ponto mais alto do bairro com vista aberta para o pôr do sol." },
      { group: "Lotes", title: "Lote de esquina", price: "R$ 310.000", detail: "520 m2", desc: "Maior recuo para projetos com piscina e jardim lateral." },
      { group: "Obra", title: "Rede elétrica subterrânea", price: "Entregue", detail: "Sem postes", desc: "Visual limpo e menos queda em dias de tempestade." },
      { group: "Obra", title: "Área de preservação", price: "40.000 m2", detail: "Permanente", desc: "Trilha interna e praça arborizada mantida pela associação." },
      { group: "Pagamento", title: "Direto com a loteadora", price: "Entrada 15%", detail: "Até 120x", desc: "Simulação clara com índice e taxa registrados em contrato." }
    ],
    schedule: [
      ["Segunda a domingo", "9h às 17h", "Plantão no próprio local"],
      ["Documentação", "Matrícula individual", "Aprovado na prefeitura"],
      ["Liberação", "Imediata", "Para início de projeto"],
      ["Associação", "R$ 420/mês", "Segurança e poda"]
    ],
    team: [
      ["Marcos Ferreira", "Engenheiro urbanista", "Entregou seis loteamentos no interior paulista desde 2012."],
      ["Beatriz Mendes", "Atendimento", "Acompanha simulações e aprovação junto ao cartório."]
    ],
    quotes: [
      ["Compramos já com asfalto, água e luz prontos sem esperar promessa de obra.", "André e Camila", "Proprietários"],
      ["Os terrenos planos reduziram muito nosso custo inicial de fundação.", "Arq. Mariana", "Projeto local"],
      ["O contrato explica correção anual de forma transparente.", "Eduardo Lima", "Investidor"]
    ],
    faq: [
      ["Já é possível construir?", "Sim, toda a infraestrutura está concluída e o terreno possui matrícula individual."],
      ["Existe prazo obrigatório para iniciar obra?", "Não. Você pode comprar agora e construir quando planejar."],
      ["Há regras de fachada ou estilo?", "Apenas recuos básicos e gabarito de altura para preservar iluminação dos vizinhos."],
      ["Como faço para simular parcelas?", "Envie seu nome e contato pelo formulário para receber a tabela completa."]
    ]
  }
];
