// Catalogo Kodaros, parte 1: os 50 slugs originais revisados, sem erros de digitacao,
// sem vicios de linguagem e com estrutura completa para o sistema editorial obsidian e ouro.

export const SITES_PART_1 = [
  {
    slug: "atelie-lumina",
    brand: "Ateliê Lúmina",
    mono: "AL",
    niche: "Cabelo e coloração",
    cat: "Beleza",
    arch: "A",
    tagline: "Corte e cor com ficha técnica do seu fio",
    blurb: "Cada atendimento registra química aplicada, histórico de corte e plano de manutenção.",
    price: "Corte a partir de R$ 120",
    city: "Vila Madalena, São Paulo",
    address: "Rua Harmonia, 412",
    hours: "Terça a sábado, 9h às 20h",
    phone: "(11) 3042 1840",
    lead: "Camila Nogueira",
    role: "Colorista e fundadora",
    cta: "Agendar horário",
    facts: [["Atendimento", "Por hora marcada"], ["Duração média", "90 a 180 min"], ["Manutenção", "Ficha arquivada"]],
    items: [
      { group: "Cortes", title: "Corte feminino a seco", price: "R$ 160", detail: "75 min", desc: "Análise de caída natural, lavagem relaxante e finalização com difusor ou escova." },
      { group: "Cortes", title: "Corte de franja e contorno", price: "R$ 70", detail: "30 min", desc: "Ajuste rápido entre sessões mantendo a proporção do rosto." },
      { group: "Coloração", title: "Mechas em papel", price: "R$ 580", detail: "4 horas", desc: "Clareamento progressivo com teste de mecha prévio e tonalização personalizada." },
      { group: "Coloração", title: "Retoque de raiz", price: "R$ 240", detail: "90 min", desc: "Cobertura fiel ao tom da ficha técnica sem sobrecarregar o comprimento." },
      { group: "Tratamentos", title: "Reconstrução lipídica", price: "R$ 210", detail: "60 min", desc: "Reposição de massa e brilho para fios porosos ou sensibilizados por química." },
      { group: "Tratamentos", title: "Avaliação capilar", price: "R$ 90", detail: "40 min", desc: "Diagnóstico de elasticidade e cronograma realista de recuperação." }
    ],
    schedule: [
      ["Terça e quarta", "9h às 19h", "Cortes e tratamentos"],
      ["Quinta e sexta", "9h às 20h", "Coloração e mechas"],
      ["Sábado", "8h30 às 18h", "Agenda completa com reserva"],
      ["Domingo e segunda", "Fechado", "Organização técnica"]
    ],
    team: [
      ["Camila Nogueira", "Colorista sênior", "Doze anos em colorimetria e correção de tons quentes e frios."],
      ["Beatriz Mendes", "Especialista em cortes", "Formação em corte geométrico a seco e texturização de cachos."],
      ["Tiago Rocha", "Terapeuta capilar", "Responsável por protocolos de couro cabeludo e reconstrução."]
    ],
    quotes: [
      ["Pela primeira vez saí com um loiro que não ressecou depois de três lavagens. A ficha técnica fez diferença na hora do retoque.", "Juliana Alves", "Cliente há 2 anos"],
      ["Cortei curto em outubro e o crescimento continuou alinhado até janeiro. Não precisei prender o cabelo em nenhum dia.", "Renata Costa", "Pinheiros"],
      ["Elas avisam quando uma química não vale a pena para o estado do fio. Isso gera confiança de verdade.", "Patrícia Duarte", "Perdizes"]
    ],
    faq: [
      ["Preciso fazer teste de mecha antes de clarear?", "Sim. Toda cliente nova de coloração ou mechas passa por teste rápido antes de definir o tom e o orçamento final."],
      ["Quanto tempo dura o atendimento de mechas?", "Em média quatro horas, considerando preparação, pausa de clareamento, tonalização e tratamento final."],
      ["Vocês atendem cabelos cacheados e crespos?", "Sim. O corte pode ser feito a seco para respeitar o fator de encolhimento de cada curvatura."],
      ["Como funciona o reagendamento?", "Alterações com até 24 horas de antecedência não têm custo e podem ser feitas pelo telefone ou formulário."]
    ]
  },
  {
    slug: "spa-betel",
    brand: "Spa Betel",
    mono: "SB",
    niche: "Massagem e day spa",
    cat: "Beleza",
    arch: "H",
    tagline: "Massagem em quatro salas silenciosas",
    blurb: "Terapias corporais com hora marcada, sem espera na recepção e com pressão ajustada.",
    price: "Massagem a partir de R$ 180",
    city: "Moema, São Paulo",
    address: "Alameda Jauaperi, 628",
    hours: "Segunda a domingo, 10h às 21h",
    phone: "(11) 3845 9210",
    lead: "Helena Prado",
    role: "Fisioterapeuta responsável",
    cta: "Reservar sessão",
    facts: [["Salas", "4 individuais"], ["Duração", "60 ou 90 min"], ["Recepção", "Chá e descanso"]],
    items: [
      { group: "Massagens", title: "Massagem Betel", price: "R$ 220", detail: "75 min", desc: "Técnica autoral de manobras lentas com óleo vegetal aquecido de lavanda e vetiver." },
      { group: "Massagens", title: "Liberação miofascial", price: "R$ 190", detail: "60 min", desc: "Foco em trapézio, lombar e posteriores para quem passa muitas horas sentado." },
      { group: "Massagens", title: "Pedras quentes", price: "R$ 260", detail: "90 min", desc: "Basalto aquecido em temperatura controlada para soltar tensões profundas." },
      { group: "Rituais", title: "Esfoliação e imersão", price: "R$ 310", detail: "90 min", desc: "Esfoliação com sal fino, banho de ofurô e hidratação corporal completa." },
      { group: "Rituais", title: "Meio dia de descanso", price: "R$ 540", detail: "3 horas", desc: "Sequência de esfoliação, massagem de 90 minutos, máscara facial e lanche leve." },
      { group: "Express", title: "Reflexologia plantar", price: "R$ 180", detail: "50 min", desc: "Trabalho focado em pontos de pressão dos pés e panturrilhas." }
    ],
    schedule: [
      ["Segunda a sexta", "10h às 21h", "Último agendamento às 19h45"],
      ["Sábado", "9h às 20h", "Salas para casal disponíveis"],
      ["Domingo", "10h às 18h", "Somente com reserva prévia"],
      ["Estacionamento", "Valet no local", "Cortesia nas duas primeiras horas"]
    ],
    team: [
      ["Helena Prado", "Coordenação clínica", "Fisioterapeuta com atuação em terapia manual e manejo de dor muscular."],
      ["Marcelo Siqueira", "Massoterapeuta", "Especialista em liberação miofascial para corredores e ciclistas."],
      ["Lívia Gomes", "Esteticista corporal", "Conduz os rituais de imersão, esfoliação e cuidados faciais."]
    ],
    quotes: [
      ["A sala é silenciosa de verdade, sem música alta nem barulho de rua. Voltei a dormir melhor depois da segunda sessão.", "Fernando Lopes", "Moema"],
      ["Pedi pressão moderada na lombar e o atendimento respeitou exatamente o que combinei na ficha.", "Mariana Teixeira", "Vila Olímpia"],
      ["O ritual de três horas foi o melhor presente que já dei para minha mãe.", "Sofia Ribeiro", "Brooklin"]
    ],
    faq: [
      ["Preciso levar roupa específica?", "Não. Fornecemos roupão, chinelos e peças descartáveis higienizadas na própria sala."],
      ["Existe sala para duas pessoas juntas?", "Sim, temos uma sala dupla para atendimentos em casal ou dupla de amigas."],
      ["Posso fazer massagem gestante?", "Sim, a partir do segundo trimestre com liberação médica e almofadas adequadas."],
      ["Vocês vendem vale presente?", "Sim, em versão digital ou cartão impresso retirado na recepção com validade de seis meses."]
    ]
  },
  {
    slug: "nail-theory",
    brand: "Nail Theory",
    mono: "NT",
    niche: "Manicure e nail art",
    cat: "Beleza",
    arch: "F",
    tagline: "Unhas desenhadas com referência própria",
    blurb: "Todo desenho parte de paleta, tempo de mesa e acabamento definidos antes de começar.",
    price: "Manicure R$ 55",
    city: "Sumaré, São Paulo",
    address: "Rua Apinajés, 1084",
    hours: "Terça a sábado, 9h30 às 19h",
    phone: "(11) 3672 4419",
    lead: "Larissa Campos",
    role: "Fundadora e nail artist",
    cta: "Marcar mesa",
    facts: [["Esterilização", "Autoclave própria"], ["Esmaltação", "Gel ou tradicional"], ["Garantia", "7 dias sem lascar"]],
    items: [
      { group: "Essencial", title: "Manicure tradicional", price: "R$ 55", detail: "45 min", desc: "Corte técnico, cuticulagem preservando a barreira e esmaltação precisa." },
      { group: "Essencial", title: "Pedicure completa", price: "R$ 65", detail: "50 min", desc: "Limpeza, esfoliação leve e acabamento sem acúmulo nas laterais." },
      { group: "Gel", title: "Esmaltação em gel", price: "R$ 135", detail: "75 min", desc: "Durabilidade de até três semanas com brilho uniforme e remoção segura." },
      { group: "Gel", title: "Blindagem com nivelamento", price: "R$ 160", detail: "90 min", desc: "Base estruturada que protege unhas finas e reduz quebras no dia a dia." },
      { group: "Arte", title: "Nail art sob referência", price: "R$ 190", detail: "105 min", desc: "Traços geométricos, francesinha invertida ou pintura minimalista feita à mão." },
      { group: "Arte", title: "Manutenção de alongamento", price: "R$ 210", detail: "120 min", desc: "Revisão de estrutura, troca de cor e selagem para crescimento limpo." }
    ],
    schedule: [
      ["Terça e quarta", "9h30 às 18h30", "Manicure, gel e blindagem"],
      ["Quinta e sexta", "9h30 às 19h30", "Arte e alongamentos"],
      ["Sábado", "9h às 17h", "Somente horário agendado"],
      ["Remoção", "Agendar junto", "Feita sem lixar a lâmina"]
    ],
    team: [
      ["Larissa Campos", "Diretora artística", "Especialista em traço fino e coloração minimalista em gel."],
      ["Amanda Faria", "Técnica em gel", "Foco em blindagem, nivelamento e saúde da lâmina ungueal."]
    ],
    quotes: [
      ["A esmaltação em gel durou 22 dias intacta mesmo digitando o dia inteiro e cozinhando em casa.", "Carolina Viana", "Sumaré"],
      ["Gosto de saber o preço e o tempo antes de sentar. Nunca tive surpresa na conta.", "Bruna Martins", "Pompeia"],
      ["O cuidado com autoclave e alicates lacrados passa segurança logo na entrada.", "Débora Nunes", "Perdizes"]
    ],
    faq: [
      ["Qual a diferença entre blindagem e alongamento?", "A blindagem reforça o comprimento natural da unha. O alongamento cria estrutura extra para ganhar tamanho."],
      ["Posso mandar foto da referência antes?", "Sim. Isso ajuda a reservar o tempo certo de mesa e separar os pigmentos exatos."],
      ["Como é feita a remoção do gel?", "Com broca de precisão sem atingir a unha natural, seguida de hidratação das cutículas."],
      ["Os alicates são esterilizados na hora?", "Cada cliente recebe kit lacrado em envelope grau cirúrgico esterilizado em autoclave."]
    ]
  },
  {
    slug: "studio-vivo",
    brand: "Studio Vivo",
    mono: "SV",
    niche: "Pilates e fisioterapia",
    cat: "Fitness",
    arch: "E",
    tagline: "Pilates clínico em turmas de até seis alunos",
    blurb: "Sala ampla, aparelhos completos e conduta supervisionada para coluna, joelho e ombro.",
    price: "Mensalidade R$ 220",
    city: "Ipiranga, São Paulo",
    address: "Rua Silva Bueno, 1340",
    hours: "Segunda a sábado, 7h às 21h",
    phone: "(11) 2914 8830",
    lead: "Dr. André Fonseca",
    role: "Fisioterapeuta CREFITO 3",
    cta: "Agendar aula experimental",
    facts: [["Turma", "Máximo 6 alunos"], ["Avaliação", "Individual inicial"], ["Horários", "Manhã, tarde e noite"]],
    items: [
      { group: "Pilates", title: "Plano 1x por semana", price: "R$ 220", detail: "Mensal", desc: "Quatro aulas mensais em aparelho com correção próxima e evolução registrada." },
      { group: "Pilates", title: "Plano 2x por semana", price: "R$ 360", detail: "Mensal", desc: "Oito aulas mensais combinando força, mobilidade articular e controle respiratório." },
      { group: "Pilates", title: "Plano 3x por semana", price: "R$ 490", detail: "Mensal", desc: "Indicado para quem busca rotina firme de ganho de resistência e estabilidade." },
      { group: "Clínico", title: "Avaliação fisioterapêutica", price: "R$ 150", detail: "50 min", desc: "Testes de mobilidade, força e histórico de dor antes de entrar na turma." },
      { group: "Clínico", title: "Reabilitação individual", price: "R$ 175", detail: "50 min", desc: "Sessão dedicada para pós operatório, hérnia de disco ou lesão esportiva." },
      { group: "Clínico", title: "Pilates para gestantes", price: "R$ 380", detail: "2x semana", desc: "Exercícios seguros para assoalho pélvico, postura e alívio lombar." }
    ],
    schedule: [
      ["Segunda e quarta", "7h às 21h", "Turmas clínicas a cada hora"],
      ["Terça e quinta", "7h às 21h", "Pilates clássico e gestantes"],
      ["Sexta", "7h às 19h", "Aulas mistas e avaliações"],
      ["Sábado", "8h às 12h", "Reposicionamento e turmas leves"]
    ],
    team: [
      ["André Fonseca", "Fisioterapeuta", "Dez anos em reabilitação de coluna e retorno seguro à atividade física."],
      ["Paula Vieira", "Instrutora sênior", "Certificação em pilates contemporâneo e atendimento a gestantes."]
    ],
    quotes: [
      ["Comecei depois de uma crise lombar e hoje faço duas aulas por semana sem faltar. A correção é real.", "Roberto Lima", "Ipiranga"],
      ["Por ter no máximo seis pessoas, a instrutora acompanha cada repetição de verdade.", "Mônica Duarte", "Vila Prudente"],
      ["A avaliação inicial explicou claramente o que meu joelho suportava e o que precisava esperar.", "Eduardo Tavares", "Sacoman"]
    ],
    faq: [
      ["Nunca fiz pilates. Posso entrar em qualquer turma?", "Sim, desde que passe pela avaliação inicial para definir a carga e as adaptações de cada aparelho."],
      ["Como funciona a reposição de aula?", "Avisando com 12 horas de antecedência, o crédito fica disponível para remarcar dentro do mesmo mês."],
      ["Vocês aceitam plano de saúde?", "Emitimos recibo detalhado para pedido de reembolso nas sessões de fisioterapia."],
      ["Qual roupa devo usar?", "Roupa confortável que permita movimento e meias antiderrapantes."]
    ]
  },
  {
    slug: "box-forte",
    brand: "Box Forte",
    mono: "BF",
    niche: "Crossfit e preparatório físico",
    cat: "Fitness",
    arch: "E",
    tagline: "Preparatório para provas físicas e força diária",
    blurb: "Aulas de 50 minutos, planilha impressa na parede e revisão semanal de carga.",
    price: "R$ 320 por mês",
    city: "Brás, São Paulo",
    address: "Rua Bresser, 815",
    hours: "Segunda a sábado, 6h às 21h30",
    phone: "(11) 2618 3312",
    lead: "Rafael Gusmão",
    role: "Treinador CREF 4",
    cta: "Testar uma aula",
    facts: [["Duração", "50 min objetivos"], ["Foco", "Força e TAF"], ["Vestiários", "Chuveiros e armários"]],
    items: [
      { group: "Planos", title: "Livre mensal", price: "R$ 320", detail: "Sem fidelidade", desc: "Acesso diário às aulas de condicionamento e força em qualquer horário da grade." },
      { group: "Planos", title: "Trimestral", price: "R$ 285", detail: "Por mês", desc: "Ciclo de doze semanas com reavaliação de tempo e carga a cada mês." },
      { group: "Preparatório", title: "Turma TAF concurso", price: "R$ 360", detail: "Por mês", desc: "Treino específico para barra fixa, abdominal, corrida de 12 minutos e salto." },
      { group: "Preparatório", title: "Simulado oficial", price: "R$ 90", detail: "Avulso", desc: "Avaliação cronometrada seguindo edital de polícia, bombeiro ou força armada." },
      { group: "Técnica", title: "Clínica de levantamento", price: "R$ 120", detail: "90 min", desc: "Aulas de sábado para ajustar técnica de agachamento, terra e arremesso." },
      { group: "Técnica", title: "Planilha remota", price: "R$ 190", detail: "Mensal", desc: "Programação semanal enviada por aplicativo com feedback de vídeo." }
    ],
    schedule: [
      ["06h e 07h", "Segunda a sexta", "Condicionamento geral"],
      ["12h15", "Segunda a sexta", "Treino rápido de 45 minutos"],
      ["18h, 19h e 20h", "Segunda a sexta", "Força e turma TAF"],
      ["09h e 10h30", "Sábado", "Treino em dupla e técnica"]
    ],
    team: [
      ["Rafael Gusmão", "Head coach", "Ex preparador de atletas de pista com foco em corrida e barra fixa."],
      ["Diego Barros", "Treinador de força", "Especialista em levantamento básico e progressão de iniciantes."]
    ],
    quotes: [
      ["Cheguei sem fazer duas barras e bati sete no dia da prova seguindo o plano de doze semanas.", "Lucas Ferreira", "Aprovado bombeiro"],
      ["O box é organizado, sem som ensurdecedor e com equipamento revisado.", "Thiago Almeida", "Mooca"],
      ["O treinador anota sua carga no quadro e cobra execução limpa antes de subir peso.", "Carla Mendes", "Brás"]
    ],
    faq: [
      ["Preciso ter condicionamento para começar?", "Não. Todo exercício tem versão adaptada para que você progrida sem lesão."],
      ["Vocês aceitam alunos só para corrida de rua?", "Sim, temos bloco aeróbio duas vezes por semana voltado para resistência."],
      ["Há estacionamento próximo?", "Sim, convênio com garagem na mesma quadra com valor reduzido para alunos."],
      ["Posso trancar o plano se viajar?", "Planos trimestrais permitem até 15 dias de pausa programada."]
    ]
  },
  {
    slug: "personal-rafael",
    brand: "Rafael Nunes",
    mono: "RN",
    niche: "Personal trainer",
    cat: "Fitness",
    arch: "D",
    tagline: "Treino individual com plano de 12 semanas",
    blurb: "Avaliação com doze medidas corporais e revisão completa a cada quatro semanas.",
    price: "Sessão R$ 110",
    city: "Tatuapé, São Paulo",
    address: "Rua Serra de Botucatu, 510",
    hours: "Segunda a sábado, 6h às 20h",
    phone: "(11) 98412 0091",
    lead: "Rafael Nunes",
    role: "Profissional de Educação Física",
    cta: "Marcar avaliação",
    facts: [["Avaliação", "12 medidas"], ["Revisão", "A cada 4 semanas"], ["Atendimento", "Estúdio ou prédio"]],
    items: [
      { group: "Presencial", title: "Sessão avulsa", price: "R$ 110", detail: "60 min", desc: "Acompanhamento individual com controle de descanso, cadência e postura." },
      { group: "Presencial", title: "Pacote 2x semana", price: "R$ 780", detail: "Mensal", desc: "Oito sessões acompanhadas mais planilha complementar para o resto da semana." },
      { group: "Presencial", title: "Pacote 3x semana", price: "R$ 1.120", detail: "Mensal", desc: "Indicado para recomposição corporal ou preparo para uma prova alvo." },
      { group: "Dupla", title: "Treino em dupla", price: "R$ 620", detail: "Por pessoa", desc: "Dois alunos com objetivos próximos treinando juntos no mesmo horário." },
      { group: "Online", title: "Consultoria remota", price: "R$ 260", detail: "Mensal", desc: "Plano completo em PDF e vídeo com revisão de execução toda sexta." },
      { group: "Online", title: "Avaliação postural", price: "R$ 140", detail: "Única", desc: "Análise de mobilidade de tornozelo, quadril e ombro com exercícios corretivos." }
    ],
    schedule: [
      ["Segunda a sexta", "6h às 11h", "Bloco da manhã"],
      ["Segunda a sexta", "15h às 20h", "Bloco tarde e noite"],
      ["Sábado", "7h às 12h", "Avaliações e reposições"],
      ["Local", "Tatuapé e Anália Franco", "Estúdio parceiro ou condomínio"]
    ],
    team: [
      ["Rafael Nunes", "Personal trainer", "Bacharel em Educação Física com oito anos em treinamento de força e saúde."],
      ["Camila Duarte", "Nutricionista parceira", "Encaminhamento opcional para alinhar treino e rotina alimentar."]
    ],
    quotes: [
      ["Parei de trocar de ficha toda semana e finalmente ganhei força no agachamento e nas costas.", "Gustavo Ramos", "Tatuapé"],
      ["Treino às 6h30 no meu condomínio e não perco tempo no trânsito antes do trabalho.", "Fernanda Souza", "Anália Franco"],
      ["Os relatórios mensais mostram exatamente onde melhorei sem conversa vaga.", "Marcelo Dias", "Vila Carrão"]
    ],
    faq: [
      ["Preciso ter academia equipada no meu prédio?", "Não. Podemos usar um estúdio parceiro no Tatuapé sem taxa extra de matrícula."],
      ["Em quanto tempo vejo resultado?", "As revisões acontecem a cada quatro semanas com medidas de força, circunferência e resistência."],
      ["E se eu precisar remarcar um treino?", "Com 6 horas de aviso, o horário pode ser remarcado na mesma semana."],
      ["Você atende iniciantes acima de 50 anos?", "Sim, o foco é autonomia, equilíbrio e força articular com carga segura."]
    ]
  },
  {
    slug: "nova-luz-yoga",
    brand: "Nova Luz",
    mono: "NL",
    niche: "Yoga e meditação",
    cat: "Fitness",
    arch: "B",
    tagline: "Hatha e vinyasa às 7h e às 19h",
    blurb: "Aulas de 60 minutos com respiração guiada nos dez minutos finais e grupos pequenos.",
    price: "Avulso R$ 45",
    city: "Jardins, São Paulo",
    address: "Rua Melo Alves, 240",
    hours: "Segunda a sábado, 7h às 20h30",
    phone: "(11) 3081 6640",
    lead: "Clara Vasconcelos",
    role: "Professora de Hatha e Vinyasa",
    cta: "Reservar tapete",
    facts: [["Tapetes", "Disponíveis na sala"], ["Turmas", "Até 10 pessoas"], ["Níveis", "Iniciante e contínuo"]],
    items: [
      { group: "Aulas", title: "Aula avulsa", price: "R$ 45", detail: "60 min", desc: "Ideal para conhecer o espaço ou praticar em dias específicos." },
      { group: "Aulas", title: "Hatha estruturado", price: "R$ 290", detail: "2x semana", desc: "Posturas sustentadas com alinhamento claro e foco em respiração." },
      { group: "Aulas", title: "Vinyasa fluido", price: "R$ 290", detail: "2x semana", desc: "Sequências dinâmicas conectando movimento e fôlego em ritmo constante." },
      { group: "Aulas", title: "Yoga restaurativo", price: "R$ 240", detail: "1x semana", desc: "Uso de almofadas e blocos para soltar o corpo ao fim do dia." },
      { group: "Planos", title: "Acesso livre", price: "R$ 410", detail: "Mensal", desc: "Frequência livre em todas as práticas semanais e meditação de sexta." },
      { group: "Planos", title: "Aula particular", price: "R$ 190", detail: "60 min", desc: "Prática individual ajustada à mobilidade e ao objetivo de cada aluno." }
    ],
    schedule: [
      ["07h00", "Segunda, quarta e sexta", "Hatha despertar"],
      ["12h30", "Terça e quinta", "Pausa ativa de 50 min"],
      ["19h00", "Segunda a quinta", "Vinyasa e Hatha"],
      ["09h30", "Sábado", "Prática aberta com chá"]
    ],
    team: [
      ["Clara Vasconcelos", "Fundadora", "Dez anos ensinando hatha clássico e técnicas de respiração aplicada."],
      ["Daniela Pires", "Instrutora", "Foco em vinyasa progressivo e prática restaurativa para ansiedade."]
    ],
    quotes: [
      ["Cheguei sem tocar o dedo no pé e nunca me senti deslocada. As instruções são simples e práticas.", "Beatriz Oliveira", "Jardins"],
      ["A turma das 7h virou o melhor hábito da minha semana antes de abrir o computador.", "Henrique Silva", "Cerqueira César"],
      ["A sala é silenciosa e arejada, com luz natural o dia inteiro.", "Raquel Moreira", "Consolação"]
    ],
    faq: [
      ["Preciso levar tapete próprio?", "Temos tapetes, blocos e cintos higienizados na sala. Se preferir, pode trazer o seu."],
      ["Sou totalmente iniciante. Qual aula escolher?", "Comece pelo Hatha estruturado ou pela prática restaurativa para conhecer as bases."],
      ["Como funciona o agendamento?", "As reservas são feitas para garantir espaço confortável entre os tapetes."],
      ["O que vestir na aula?", "Qualquer roupa flexível que não aperte o abdômen. Praticamos descalços."]
    ]
  },
  {
    slug: "casa-boa",
    brand: "Casa Boa",
    mono: "CB",
    niche: "Restaurante brasileiro",
    cat: "Alimentação",
    arch: "H",
    tagline: "Cozinha brasileira de forno a lenha",
    blurb: "Pratos de panela, porções generosas para dividir e carta curta de cervejas geladas.",
    price: "Pratos de R$ 48 a R$ 96",
    city: "Perdizes, São Paulo",
    address: "Rua Cardoso de Almeida, 902",
    hours: "Terça a domingo, 12h às 23h",
    phone: "(11) 3862 5110",
    lead: "Chef Marcos Tavares",
    role: "Cozinha e forno",
    cta: "Reservar mesa",
    facts: [["Cozinha", "Forno a lenha"], ["Almoço", "Executivo até 15h"], ["Mesa", "Reserva até 6 pessoas"]],
    items: [
      { group: "Principais", title: "Cupim de 12 horas", price: "R$ 96", detail: "Serve 2", desc: "Assado lentamente na lenha com mandioca na manteiga de garrafa e farofa crocante." },
      { group: "Principais", title: "Arroz de pato da casa", price: "R$ 84", detail: "Serve 2", desc: "Cozido no caldo escuro com linguiça artesanal, tomate assado e ervas frescas." },
      { group: "Principais", title: "Moqueca de banana da terra", price: "R$ 68", detail: "Individual", desc: "Leite de coco fresco, dendê suave, arroz de castanha e farinha torrada." },
      { group: "Entradas", title: "Pão de queijo da chapa", price: "R$ 26", detail: "4 unidades", desc: "Queijo da Canastra curado servido com requeijão de corte e mel silvestre." },
      { group: "Entradas", title: "Dadinho de tapioca", price: "R$ 32", detail: "8 unidades", desc: "Crosta seca e interior cremoso com geleia de pimenta dedo de moça." },
      { group: "Sobremesas", title: "Pudim de leite condensado", price: "R$ 24", detail: "Fatia", desc: "Textura lisa, calda escura sem amargor e toque de cumaru." }
    ],
    schedule: [
      ["Terça a sexta", "12h às 15h", "Almoço executivo"],
      ["Terça a sábado", "18h30 às 23h", "Jantar e forno aceso"],
      ["Sábado", "12h às 17h", "Feijoada na cumbuca"],
      ["Domingo", "12h às 18h", "Assados de família"]
    ],
    team: [
      ["Marcos Tavares", "Chef", "Pesquisa receitas do interior de Minas e de São Paulo usando lenha de poda."],
      ["Sílvia Moraes", "Salão", "Coordena atendimento e escolhas da carta brasileira de vinhos e cachaças."]
    ],
    quotes: [
      ["O cupim desmancha com a colher e a farofa não vem encharcada. Virou almoço fixo de domingo.", "Ricardo Borges", "Perdizes"],
      ["Atendimento rápido no almoço executivo e comida bem temperada sem exagero de sal.", "Aline Carvalho", "Barra Funda"],
      ["Ambiente acolhedor que funciona tanto para casal quanto para mesa com os avós.", "Pedro Monteiro", "Sumaré"]
    ],
    faq: [
      ["Aceitam reserva para grupos maiores?", "Para mesas acima de seis pessoas, pedimos contato até a véspera pelo telefone."],
      ["Têm opções vegetarianas?", "Sim, a moqueca de banana da terra, o nhoque de mandioquinha e duas saladas quentes."],
      ["Posso levar vinho de casa?", "Sim, taxa de rolha de R$ 45 por garrafa."],
      ["Vocês fazem delivery?", "Apenas retirada direta no balcão para preservar a temperatura dos assados."]
    ]
  },
  {
    slug: "forno-lento",
    brand: "Forno Lento",
    mono: "FL",
    niche: "Pizzaria",
    cat: "Alimentação",
    arch: "C",
    tagline: "Massa de 48 horas em forno a lenha",
    blurb: "Duas fornadas por noite, balcão para viagem e ingredientes frescos de pequenos produtores.",
    price: "Pizza a partir de R$ 62",
    city: "Alto de Pinheiros, São Paulo",
    address: "Rua Pedroso de Morais, 1980",
    hours: "Quarta a domingo, 18h às 23h",
    phone: "(11) 3034 1120",
    lead: "Vitor Bellini",
    role: "Pizzaiolo e padeiro",
    cta: "Reservar balcão",
    facts: [["Fermentação", "48 horas a frio"], ["Forno", "430 graus"], ["Retirada", "Sem espera"]],
    items: [
      { group: "Clássicas", title: "Margherita", price: "R$ 62", detail: "35 cm", desc: "Molho de tomate pelado amassado à mão, mozzarella fior di latte e manjericão." },
      { group: "Clássicas", title: "Marinara com alho assado", price: "R$ 56", detail: "35 cm", desc: "Tomate, orégano fresco, azeite extravirgem e lâminas de alho confit." },
      { group: "Autorais", title: "Abobrinha e pecorino", price: "R$ 74", detail: "35 cm", desc: "Base branca com ricota da casa, abobrinha grelhada, raspas de limão e pecorino." },
      { group: "Autorais", title: "Calabresa artesanal", price: "R$ 76", detail: "35 cm", desc: "Linguiça curada no bairro, cebola roxa fina e pimenta preta moída na hora." },
      { group: "Autorais", title: "Cogumelos da serra", price: "R$ 79", detail: "35 cm", desc: "Mix de shimeji e shiitake salteados na manteiga de tomilho com queijo meia cura." },
      { group: "Doce", title: "Peras assadas e mel", price: "R$ 54", detail: "28 cm", desc: "Lâminas de pera, mascarpone leve e mel cru de florada silvestre." }
    ],
    schedule: [
      ["18h00", "Abertura", "Primeira fornada do dia"],
      ["20h00", "Pico de salão", "Retirada em 20 minutos"],
      ["22h30", "Últimos pedidos", "Enquanto durar a massa"],
      ["Segunda e terça", "Fechado", "Preparo da fermentação"]
    ],
    team: [
      ["Vitor Bellini", "Mestre pizzaiolo", "Trabalha com farinha moída em pedra e hidratação de 70 por cento."],
      ["Gabriel Costa", "Forneiro", "Controla lenha seca de eucalipto e temperatura de lastro a noite toda."]
    ],
    quotes: [
      ["Massa leve que não pesa depois de comer uma inteira. A borda sai tostada sem queimar.", "Daniel Rocha", "Alto de Pinheiros"],
      ["A retirada no balcão é pontual: pedi às 19h10 e retirei saindo fumaça às 19h30.", "Tatiana Melo", "Vila Madalena"],
      ["O menu curto é um alívio. Cada sabor está realmente equilibrado.", "André Pires", "Butantã"]
    ],
    faq: [
      ["Vocês aceitam meio a meio?", "Como as pizzas são individuais de 35 cm assadas rapidamente, trabalhamos com sabor inteiro."],
      ["A massa contém leite ou ovo?", "Não. Apenas farinha italiana, água, sal marinho e levain natural."],
      ["É possível reservar mesa?", "Atendemos por ordem de chegada no salão com lista de espera digital na porta."],
      ["As pizzas esgotam antes das 23h?", "Em sábados cheios a última massa costuma sair perto das 22h15."]
    ]
  },
  {
    slug: "ponto-tres",
    brand: "Ponto Três",
    mono: "P3",
    niche: "Cafeteria e café especial",
    cat: "Alimentação",
    arch: "D",
    tagline: "Torra própria e extração medida por peso",
    blurb: "Grãos de seis fazendas brasileiras, torra semanal e preparo na balança.",
    price: "Dose R$ 9,50",
    city: "Pinheiros, São Paulo",
    address: "Rua Mourato Coelho, 314",
    hours: "Segunda a sábado, 8h às 19h",
    phone: "(11) 3061 7742",
    lead: "Felipe Duarte",
    role: "Mestre de torra",
    cta: "Ver grãos da semana",
    facts: [["Origens", "6 micro lotes"], ["Torra", "Toda terça feira"], ["Pacotes", "250 g ou 1 kg"]],
    items: [
      { group: "Bebidas", title: "Espresso duplo", price: "R$ 9,50", detail: "40 ml", desc: "Extraído em 28 segundos com perfil de caramelo e amêndoa torrada." },
      { group: "Bebidas", title: "Coado V60", price: "R$ 15", detail: "220 ml", desc: "Escolha o grão do mês na prateleira e acompanhe a extração no balcão." },
      { group: "Bebidas", title: "Cold brew da casa", price: "R$ 17", detail: "250 ml", desc: "Infusão a frio por 16 horas com notas de cacau e laranja madura." },
      { group: "Grãos", title: "Mantigueira Catuaí", price: "R$ 48", detail: "250 g", desc: "Doçura alta, corpo médio e finalização limpa para coados diários." },
      { group: "Grãos", title: "Caparaó Natural", price: "R$ 56", detail: "250 g", desc: "Acidez cítrica equilibrada com aroma de frutas amarelas." },
      { group: "Balcão", title: "Toast de queijo curado", price: "R$ 28", detail: "Fatia grossa", desc: "Pão de levain tostado na manteiga com mel de laranjeira." }
    ],
    schedule: [
      ["Segunda a sexta", "8h às 19h", "Balcão e retirada de pacotes"],
      ["Sábado", "9h às 18h", "Cupping aberto às 11h"],
      ["Terça feira", "Dia de torra", "Lotes frescos na prateleira"],
      ["Assinatura", "Envio mensal", "Grão inteiro ou moído"]
    ],
    team: [
      ["Felipe Duarte", "Torrefador", "Seleciona lotes diretamente com produtores de Minas, Espírito Santo e Bahia."],
      ["Júlia Santana", "Barista chefe", "Responsável pela calibragem diária e oficinas de preparo em casa."]
    ],
    quotes: [
      ["A equipe explica o grão sem frescura e moe exatamente para minha prensa francesa.", "Thiago Cunha", "Pinheiros"],
      ["O toast de queijo com o V60 do Caparaó resolve minha manhã de trabalho.", "Marina Lopes", "Vila Madalena"],
      ["Assino dois pacotes por mês e nunca recebi grão com mais de dez dias de torra.", "Lucas Prado", "Jardins"]
    ],
    faq: [
      ["Vocês moem o café na hora?", "Sim, ajustamos a granulometria para coado, espresso, moka ou prensa francesa."],
      ["Tem wi fi para trabalhar?", "Temos quatro mesas com tomadas e internet estável durante a semana."],
      ["Vocês fornecem grãos para empresas?", "Sim, com pacotes de 1 kg e visita inicial para calibrar o moedor do escritório."],
      ["Qual o leite vegetal disponível?", "Aveia e amêndoa sem açúcar adicionado."]
    ]
  },
  {
    slug: "massa-fina",
    brand: "Massa Fina",
    mono: "MF",
    niche: "Padaria artesanal",
    cat: "Alimentação",
    arch: "A",
    tagline: "Padaria de fermentação natural",
    blurb: "Pães rústicos, folhados crocantes e mesa de brunch aos sábados com fornadas contínuas.",
    price: "Pão a partir de R$ 18",
    city: "Vila Madalena, São Paulo",
    address: "Rua Wisard, 488",
    hours: "Terça a domingo, 7h às 19h",
    phone: "(11) 3032 6190",
    lead: "Inês Ferreira",
    role: "Padeira chefe",
    cta: "Encomendar fornada",
    facts: [["Primeira fornada", "7h00"], ["Farinha", "Orgânica nacional"], ["Folhados", "Manteiga de fazenda"]],
    items: [
      { group: "Pães", title: "Campanha tradicional", price: "R$ 26", detail: "750 g", desc: "Casca caramelizada, miolo macio e acidez delicada de 24 horas de frio." },
      { group: "Pães", title: "Baguete rústica", price: "R$ 18", detail: "300 g", desc: "Pontas crocantes e alvéolos abertos, assada direto na pedra quente." },
      { group: "Pães", title: "Pão de azeitona e alecrim", price: "R$ 32", detail: "650 g", desc: "Azeitonas pretas inteiras com alecrim fresco colhido na manhã." },
      { group: "Folhados", title: "Croissant clássico", price: "R$ 15", detail: "Unidade", desc: "Laminação de três dias com manteiga extravirgem e crosta fina." },
      { group: "Folhados", title: "Pain au chocolat", price: "R$ 18", detail: "Unidade", desc: "Duas barras de chocolate 60 por cento dentro da massa folhada." },
      { group: "Brunch", title: "Cesta de fim de semana", price: "R$ 118", detail: "Serve 2", desc: "Baguete, dois croissants, manteiga aerada, geleia de morango e suco fresco." }
    ],
    schedule: [
      ["07h00", "Terça a domingo", "Baguetes e croissants"],
      ["09h30", "Terça a domingo", "Pães de campanha e integrais"],
      ["15h00", "Quarta a sábado", "Segunda fornada quente"],
      ["Encomendas", "Até 18h da véspera", "Retirada sem fila"]
    ],
    team: [
      ["Inês Ferreira", "Padeira", "Aprendeu fermentação em Lisboa antes de abrir a padaria em 2019."],
      ["Caio Nogueira", "Confeiteiro", "Cuida da laminação de manteiga e das geleias sazonais."]
    ],
    quotes: [
      ["O pão de campanha dura quatro dias ótimo em casa sem esfarelar.", "Isabela Andrade", "Vila Madalena"],
      ["Encomendar a cesta de sábado acabou com a correria de manhã aqui em casa.", "Rodrigo Castro", "Alto de Pinheiros"],
      ["O croissant tem camada fina e sabor real de manteiga, nada enjoativo.", "Lúcia Santos", "Sumaré"]
    ],
    faq: [
      ["Vocês fatiaram o pão na loja?", "Sim, após o resfriamento completo para não amassar o miolo."],
      ["Como conservar o pão de fermentação natural?", "Guarde em saco de pano por até três dias ou congele já fatiado por até dois meses."],
      ["Fazem pães sem glúten?", "Não, todo o ambiente trabalha com farinha de trigo."],
      ["É preciso encomendar para o brunch de sábado?", "Não é obrigatório, mas garante sua cesta sem pegar fila depois das 10h."]
    ]
  },
  {
    slug: "aperitivo-nove",
    brand: "Aperitivo Nove",
    mono: "A9",
    niche: "Bar de coquetéis",
    cat: "Alimentação",
    arch: "H",
    tagline: "Carta de 16 coquetéis que muda por estação",
    blurb: "Drinks clássicos, autorais equilibrados, petiscos de balcão e uma mesa de oito lugares.",
    price: "Drink R$ 38",
    city: "Pinheiros, São Paulo",
    address: "Rua Ferreira de Araújo, 522",
    hours: "Quarta a sábado, 18h às 01h",
    phone: "(11) 3037 9940",
    lead: "Mateus Ribeiro",
    role: "Bartender e sócio",
    cta: "Reservar balcão",
    facts: [["Carta", "16 coquetéis"], ["Gelo", "Bloco cristalino"], ["Mesa", "Reserva até 8"]],
    items: [
      { group: "Autorais", title: "Jardim Seco", price: "R$ 38", detail: "Gin", desc: "Gin seco, cordial de capim limão, vermute branco e gota de tintura de ervas." },
      { group: "Autorais", title: "Brasa Doce", price: "R$ 42", detail: "Bourbon", desc: "Whiskey, vermute tinto infusionado em cacau e bitter de laranja." },
      { group: "Autorais", title: "Caju da Esquina", price: "R$ 38", detail: "Cachaça", desc: "Cachaça em amburana, redução de caju fresco e limão cravo." },
      { group: "Sem álcool", title: "Tônica de Cambuci", price: "R$ 26", detail: "Zero", desc: "Xarope artesanal de cambuci, água tônica seca e casca de grapefruit." },
      { group: "Petiscos", title: "Azeitonas temperadas", price: "R$ 28", detail: "Porção", desc: "Azeitonas gordal marinadas em casca de laranja, erva doce e azeite." },
      { group: "Petiscos", title: "Tostada de anchova", price: "R$ 44", detail: "3 unidades", desc: "Pão tostado, manteiga batida e anchova do mar cantábrico." }
    ],
    schedule: [
      ["Quarta e quinta", "18h às 00h", "Happy hour até 20h"],
      ["Sexta e sábado", "18h às 01h", "Reserva recomendada"],
      ["Domingo a terça", "Fechado", "Preparo de xaropes e infusões"],
      ["Trilha", "Vinil em volume baixo", "Dá para conversar sem gritar"]
    ],
    team: [
      ["Mateus Ribeiro", "Chefe de bar", "Cria a carta sazonal e controla infusões e clarificações da casa."],
      ["Fernanda Luz", "Sommelier", "Responsável pelos vinhos em taça e pequenos petiscos de balcão."]
    ],
    quotes: [
      ["Dá para conversar de verdade no balcão sem disputar volume com a caixa de som.", "André Soares", "Pinheiros"],
      ["O Caju da Esquina virou meu pedido fixo. Equilibrado e sem excesso de açúcar.", "Camila Ferreira", "Vila Madalena"],
      ["Adoro que existem opções sem álcool feitas com o mesmo cuidado da carta principal.", "Vitor Dias", "Perdizes"]
    ],
    faq: [
      ["Preciso reservar antes?", "De quarta a quinta costuma haver lugar no balcão. Sexta e sábado recomendamos reserva."],
      ["Vocês servem jantar completo?", "Trabalhamos com petiscos frios e quentes pensados para acompanhar a bebida."],
      ["Tem cobrança de couvert?", "Não cobramos couvert artístico."],
      ["Aceitam reservas para aniversário?", "Temos uma mesa de até oito pessoas reservada mediante aviso prévio."]
    ]
  },
  {
    slug: "brasa-livre",
    brand: "Brasa Livre",
    mono: "BL",
    niche: "Hambúrguer artesanal",
    cat: "Alimentação",
    arch: "D",
    tagline: "Smash burger com pão de fermentação natural",
    blurb: "Cardápio enxuto de seis itens, carne moída todo dia e molho preparado na cozinha.",
    price: "Hambúrguer a partir de R$ 38",
    city: "Santa Cecília, São Paulo",
    address: "Rua Canuto do Val, 174",
    hours: "Terça a domingo, 12h às 23h",
    phone: "(11) 3224 7125",
    lead: "Bruno Alves",
    role: "Chapeiro e sócio",
    cta: "Fazer pedido",
    facts: [["Cardápio", "6 itens diretos"], ["Carne", "Moída diariamente"], ["Pão", "Assado na manhã"]],
    items: [
      { group: "Burgers", title: "Clássico da Casa", price: "R$ 38", detail: "160 g", desc: "Dois discos prensados, cheddar inglês, picles caseiro e cebola picada fina." },
      { group: "Burgers", title: "Salada na Brasa", price: "R$ 42", detail: "160 g", desc: "Queijo prato derretido, alface crocante, tomate assado e maionese de alho." },
      { group: "Burgers", title: "Bacon Defumado", price: "R$ 46", detail: "160 g", desc: "Pancetta curada e defumada na casa, cebola caramelizada e queijo meia cura." },
      { group: "Burgers", title: "Cogumelo Crocante", price: "R$ 40", detail: "Veggie", desc: "Portobello empanado na farinha panko, queijo e molho picante suave." },
      { group: "Acompanhamentos", title: "Batata fina", price: "R$ 18", detail: "Porção", desc: "Corte fino frito na hora com sal de páprica defumada." },
      { group: "Bebidas", title: "Refrigerante artesanal", price: "R$ 16", detail: "355 ml", desc: "Sabores de gengibre, cola da casa ou limão siciliano." }
    ],
    schedule: [
      ["Terça a quinta", "12h às 22h30", "Balcão e salão"],
      ["Sexta e sábado", "12h às 23h30", "Sem fila para retirada"],
      ["Domingo", "12h às 22h", "Fechamento às 22h"],
      ["Segunda", "Fechado", "Limpeza profunda de chapa"]
    ],
    team: [
      ["Bruno Alves", "Cozinha", "Controla o blend diário de acém e peito e a temperatura da chapa."],
      ["Natália Reis", "Salão", "Coordena expedição rápida para que o burger saia sempre quente."]
    ],
    quotes: [
      ["Chega crocante nas bordas e suculento no meio. Não precisa de dez ingredientes para ser ótimo.", "Gustavo Lima", "Santa Cecília"],
      ["A batata continua sequinha mesmo quando peço para levar para casa.", "Mariana Rocha", "Higienópolis"],
      ["O burger de cogumelo não parece improviso, realmente dá vontade de pedir de novo.", "Beatriz Ramos", "República"]
    ],
    faq: [
      ["Dá para escolher o ponto da carne?", "O modelo smash é feito em chapa bem quente para criar crosta fina e suculência interna."],
      ["O pão pode ser trocado?", "Temos opção de alface no lugar do pão para quem prefere evitar glúten."],
      ["Fazem combo com batata e bebida?", "Sim, qualquer lanche mais batata fina e bebida sai com desconto direto no balcão."],
      ["Aceitam vale refeição?", "Sim, principais bandeiras de refeição e cartão."]
    ]
  },
  {
    slug: "boa-mesa",
    brand: "Boa Mesa",
    mono: "BM",
    niche: "Buffet e banquetes",
    cat: "Alimentação",
    arch: "E",
    tagline: "Buffet para casamentos e eventos",
    blurb: "Seis opções de cardápio completo com equipe própria de garçons, louças e montagem.",
    price: "A partir de R$ 119 por pessoa",
    city: "Santo Amaro, São Paulo",
    address: "Rua Barão do Rio Branco, 740",
    hours: "Atendimento com hora marcada",
    phone: "(11) 5521 4890",
    lead: "Cristina Almeida",
    role: "Diretora de eventos",
    cta: "Solicitar proposta",
    facts: [["Capacidade", "60 a 300 pessoas"], ["Confirmação", "15 dias antes"], ["Degustação", "Inclusa no contrato"]],
    items: [
      { group: "Pacotes", title: "Coquetel Volante", price: "R$ 119", detail: "Por pessoa", desc: "Doze finger foods quentes e frios, mesa de antepastos e serviço por 5 horas." },
      { group: "Pacotes", title: "Jantar Empratado", price: "R$ 185", detail: "Por pessoa", desc: "Entrada, dois pratos principais à escolha, sobremesa e bebida não alcoólica." },
      { group: "Pacotes", title: "Buffet Clássico", price: "R$ 154", detail: "Por pessoa", desc: "Ilha de saladas, massas artesanais, duas proteínas e mesa de café." },
      { group: "Extras", title: "Estação de massas", price: "R$ 28", detail: "Por pessoa", desc: "Preparo ao vivo com dois molhos frescos e queijos ralados na hora." },
      { group: "Extras", title: "Ilha de sobremesas", price: "R$ 34", detail: "Por pessoa", desc: "Torta de limão, pavê de chocolate amargo e frutas da estação." },
      { group: "Extras", title: "Corporativo diurno", price: "R$ 95", detail: "Por pessoa", desc: "Café da manhã, pausa da tarde e almoço leve para reuniões e cursos." }
    ],
    schedule: [
      ["Degustação", "Quinta e sexta", "Agendada para até 4 pessoas"],
      ["Envio de orçamento", "Até 48 horas", "Valor itemizado por convidado"],
      ["Fechamento de lista", "15 dias antes", "Ajuste final de restrições"],
      ["Cobertura", "Grande São Paulo", "Equipe e cozinha móvel própria"]
    ],
    team: [
      ["Cristina Almeida", "Coordenação", "Quatorze anos organizando eventos sociais e jantares corporativos."],
      ["Chef Sérgio Mattos", "Cozinha quente", "Padroniza sabor e temperatura para até trezentos pratos simultâneos."]
    ],
    quotes: [
      ["Serviram 180 convidados no horário combinado com comida quente e garçons atentos.", "Renata e Paulo", "Casamento em Moema"],
      ["Não houve cobrança surpresa no final. O contrato listava cada louça, talher e hora extra.", "Diretoria Kairós", "Evento anual"],
      ["A ilha vegetariana ficou tão bem feita quanto os pratos principais.", "Luciana Dias", "Festa de 50 anos"]
    ],
    faq: [
      ["Vocês adaptam para restrições alimentares?", "Sim, sinalizamos pratos sem glúten, sem lactose e veganos na identificação do buffet."],
      ["Está incluso material de louça e talheres?", "Sim, pratos de porcelana branca, taças e talheres em aço inox acompanham os pacotes."],
      ["Qual a antecedência mínima para reserva?", "Para casamentos recomendamos seis meses. Eventos corporativos atendemos a partir de 20 dias."],
      ["Como funciona o pagamento?", "Entrada na assinatura do contrato e saldo quitado até dez dias antes do evento."]
    ]
  },
  {
    slug: "cantinho-do-vinho",
    brand: "Cantinho do Vinho",
    mono: "CV",
    niche: "Adega e harmonização",
    cat: "Alimentação",
    arch: "H",
    tagline: "Seiscentos rótulos e harmonização toda quinta",
    blurb: "Adega climatizada com sala de degustação e indicação real de safra, região e prato.",
    price: "Harmonização R$ 95",
    city: "Vila Clementino, São Paulo",
    address: "Rua Borges Lagoa, 428",
    hours: "Terça a sábado, 11h às 21h",
    phone: "(11) 5082 3104",
    lead: "Eduardo Farias",
    role: "Sommelier",
    cta: "Reservar degustação",
    facts: [["Acervo", "600 rótulos"], ["Sala", "12 lugares"], ["Degustação", "Toda quinta às 19h30"]],
    items: [
      { group: "Degustações", title: "Noite de quinta", price: "R$ 95", detail: "4 taças", desc: "Tema rotativo com explicação de terroir, safra e acompanhamento de queijos." },
      { group: "Degustações", title: "Prova privada", price: "R$ 160", detail: "Por pessoa", desc: "Grupo fechado de 6 a 12 amigos com seleção escolhida pela equipe." },
      { group: "Seleção", title: "Caixa do mês", price: "R$ 240", detail: "3 garrafas", desc: "Três rótulos fáceis de abrir no dia a dia com ficha de harmonização impressa." },
      { group: "Seleção", title: "Rótulos sul americanos", price: "R$ 89", detail: "A partir de", desc: "Pequenos produtores da Serra Gaúcha, Uruguai, Chile e Argentina." },
      { group: "Seleção", title: "Clássicos europeus", price: "R$ 145", detail: "A partir de", desc: "Brancos minerais de Portugal e tintos frescos da Itália e Espanha." },
      { group: "Consultoria", title: "Carta para eventos", price: "R$ 320", detail: "Projeto", desc: "Cálculo de garrafas por convidado e entrega refrigerada no salão." }
    ],
    schedule: [
      ["Terça e quarta", "11h às 20h", "Atendimento na loja"],
      ["Quinta", "19h30", "Degustação guiada semanal"],
      ["Sexta e sábado", "11h às 21h", "Vinhos em taça no balcão"],
      ["Entrega", "Mesmo dia", "Raio de 8 km em São Paulo"]
    ],
    team: [
      ["Eduardo Farias", "Sommelier", "Curador focado em produtores independentes e custo benefício honesto."],
      ["Mônica Lins", "Atendimento", "Orienta compras de presente e monta adegas residenciais."]
    ],
    quotes: [
      ["Saí sabendo explicar o que gosto em um vinho sem precisar repetir termos complicados.", "Fábio Mendes", "Vila Clementino"],
      ["A caixa mensal trouxe três rótulos que eu nunca escolheria sozinho no mercado.", "Patrícia Reis", "Vila Mariana"],
      ["A quinta feira virou meu programa fixo com amigos depois do escritório.", "Henrique Barros", "Moema"]
    ],
    faq: [
      ["Preciso entender de vinho para participar da quinta?", "De forma alguma. As conversas são diretas e focadas em gosto pessoal e comida."],
      ["A adega entrega garrafas geladas?", "Sim, espumantes, brancos e rosés saem prontos para abrir."],
      ["Vocês montam presentes para empresas?", "Sim, com embalagem de papel kraft e cartão impresso sob medida."],
      ["Posso comprar garrafa e abrir no local?", "Sim, às sextas e sábados sem taxa adicional de rolha."]
    ]
  },
  {
    slug: "cacau-bravo",
    brand: "Cacau Bravo",
    mono: "CB",
    niche: "Chocolate bean to bar",
    cat: "Alimentação",
    arch: "C",
    tagline: "Chocolate feito da amêndoa à barra",
    blurb: "Barras com origem identificada no sul da Bahia, torra própria e açúcar orgânico.",
    price: "Barra 70 g R$ 28",
    city: "Vila Madalena, São Paulo",
    address: "Rua Aspicuelta, 290",
    hours: "Terça a domingo, 10h às 19h",
    phone: "(11) 3031 8045",
    lead: "Lígia Carvalho",
    role: "Mestre chocolateira",
    cta: "Ver catálogo",
    facts: [["Origem", "Sul da Bahia"], ["Concentração", "50% a 85%"], ["Produção", "Lote artesanal"]],
    items: [
      { group: "Barras", title: "70% Ilhéus Clássico", price: "R$ 28", detail: "70 g", desc: "Notas de amêndoa tostada, acidez suave e textura firme." },
      { group: "Barras", title: "85% Intenso", price: "R$ 30", detail: "70 g", desc: "Pouco açúcar e final prolongado de frutas secas e café." },
      { group: "Barras", title: "55% Leite de Castanha", price: "R$ 32", detail: "70 g", desc: "Versão cremosa feita sem derivados de leite animal." },
      { group: "Confeitaria", title: "Praliné de castanha do Pará", price: "R$ 44", detail: "180 g", desc: "Pasta densa para passar no pão ou usar em receitas doces." },
      { group: "Oficina", title: "Degustação de origem", price: "R$ 85", detail: "60 min", desc: "Prova comentada do grão torrado ao chocolate temperado." },
      { group: "Cafeteria", title: "Chocolate quente denso", price: "R$ 19", detail: "120 ml", desc: "Barra 70% derretida em leite fresco ou vegetal." }
    ],
    schedule: [
      ["Terça a sexta", "10h às 19h", "Loja e balcão de bebida quente"],
      ["Sábado", "10h às 19h", "Oficina guiada às 15h"],
      ["Domingo", "11h às 17h", "Retirada de caixas presente"],
      ["Envio", "Todo o Brasil", "Embalagem térmica no verão"]
    ],
    team: [
      ["Lígia Carvalho", "Fundadora", "Trabalha direto com fazendas familiares em Ilhéus e Itacaré."],
      ["Tomás Ferreira", "Conchagem", "Acompanha moagem em pedra por 48 horas e temperagem das barras."]
    ],
    quotes: [
      ["O 70% não tem amargor queimado. Dá para sentir o sabor da fruta logo na primeira mordida.", "Helena Costa", "Vila Madalena"],
      ["A versão com castanha do Pará resolveu minha busca por chocolate sem lactose que realmente é bom.", "Marcos Vinícius", "Pinheiros"],
      ["O chocolate quente da loja é denso na medida certa, não é achocolatado doce.", "Bianca Alves", "Perdizes"]
    ],
    faq: [
      ["Vocês usam manteiga de cacau extra ou gordura vegetal?", "Somente cacau, manteiga de cacau pura e açúcar orgânico."],
      ["Os produtos contêm glúten?", "Não trabalhamos com farinha de trigo na oficina de chocolate."],
      ["Qual a validade das barras?", "Nove meses guardadas longe de calor e umidade."],
      ["Como participar da degustação de sábado?", "As vagas são limitadas a dez pessoas e podem ser reservadas pelo formulário."]
    ]
  },
  {
    slug: "dente-novo",
    brand: "Dente Novo",
    mono: "DN",
    niche: "Odontologia",
    cat: "Saúde",
    arch: "E",
    tagline: "Odontologia com tabela clara por procedimento",
    blurb: "Avaliação com raio x digital na primeira consulta e parcelamento sem letras miúdas.",
    price: "Avaliação R$ 120",
    city: "Bela Vista, São Paulo",
    address: "Avenida Paulista, 1439, conj. 82",
    hours: "Segunda a sábado, 8h às 19h",
    phone: "(11) 3284 7710",
    lead: "Dra. Beatriz Queiroz",
    role: "Cirurgiã dentista CRO SP",
    cta: "Agendar avaliação",
    facts: [["Diagnóstico", "Raio x digital"], ["Pagamento", "Até 12x"], ["Retorno", "Plano impresso"]],
    items: [
      { group: "Preventivo", title: "Consulta de avaliação", price: "R$ 120", detail: "45 min", desc: "Exame clínico, fotos intraorais e entrega do orçamento detalhado por dente." },
      { group: "Preventivo", title: "Profilaxia e limpeza", price: "R$ 260", detail: "50 min", desc: "Remoção de tártaro com ultrassom, polimento e orientação de escovação." },
      { group: "Estética", title: "Clareamento supervisionado", price: "R$ 980", detail: "Completo", desc: "Moldeiras individuais e acompanhamento semanal para evitar sensibilidade." },
      { group: "Estética", title: "Restauração em resina", price: "R$ 340", detail: "Por dente", desc: "Reconstrução discreta seguindo cor e anatomia natural." },
      { group: "Reabilitação", title: "Implante unitário", price: "R$ 2.900", detail: "Por etapa", desc: "Planejamento digital com tomografia e acompanhamento até a coroa final." },
      { group: "Ortodontia", title: "Avaliação de alinhadores", price: "R$ 150", detail: "Escaneamento", desc: "Simulação de etapas e tempo estimado antes de iniciar o tratamento." }
    ],
    schedule: [
      ["Segunda a sexta", "8h às 19h", "Clínica geral e estética"],
      ["Quarta e quinta", "14h às 19h", "Cirurgia e implantes"],
      ["Sábado", "8h às 13h", "Limpezas e revisões"],
      ["Urgências", "Encaixe no dia", "Dor aguda ou fratura"]
    ],
    team: [
      ["Dra. Beatriz Queiroz", "Clínica e estética", "Mestre em dentística restauradora com foco em preservação dental."],
      ["Dr. Gustavo Paiva", "Implantodontia", "Doze anos em reabilitação oral e prótese sobre implante."]
    ],
    quotes: [
      ["Recebi um papel com cada procedimento explicado e o valor total antes de sentar para tratar.", "Paulo Henrique", "Bela Vista"],
      ["Fiz a limpeza sem dor nenhuma e ainda me mostraram onde a escova não estava alcançando.", "Fernanda Lima", "Paraíso"],
      ["Pontualidade rara em consultório na Paulista. Nunca esperei mais de dez minutos.", "Sérgio Costa", "Jardins"]
    ],
    faq: [
      ["A avaliação inclui raio x?", "Inclui radiografias periapicais digitais quando indicadas pela profissional durante o exame."],
      ["Vocês aceitam convênios?", "Atendimento particular com emissão de recibo para pedido de reembolso no seu plano."],
      ["Como lidar com sensibilidade no clareamento?", "Ajustamos a concentração do gel e aplicamos dessensibilizante antes e depois das sessões."],
      ["Há estacionamento no prédio?", "Sim, edifício com garagem rotativa na rua lateral."]
    ]
  },
  {
    slug: "vitalis-clinica",
    brand: "Vitalis",
    mono: "VC",
    niche: "Clínica médica",
    cat: "Saúde",
    arch: "A",
    tagline: "Clínica de família com consultas de 40 minutos",
    blurb: "Médico de família, exames laboratoriais coletados no local e retorno acompanhado.",
    price: "Consulta R$ 260",
    city: "Higienópolis, São Paulo",
    address: "Rua Maranhão, 560",
    hours: "Segunda a sábado, 7h30 às 19h",
    phone: "(11) 3661 2940",
    lead: "Dr. Rodrigo Peixoto",
    role: "Médico de família CRM SP",
    cta: "Marcar consulta",
    facts: [["Duração", "40 min reais"], ["Exames", "Coleta na clínica"], ["Retorno", "Incluso em 30 dias"]],
    items: [
      { group: "Consultas", title: "Clínica médica geral", price: "R$ 260", detail: "40 min", desc: "Anamnese completa, revisão de medicamentos e plano preventivo individual." },
      { group: "Consultas", title: "Pediatria de rotina", price: "R$ 290", detail: "45 min", desc: "Acompanhamento de crescimento, sono, alimentação e calendário vacinal." },
      { group: "Consultas", title: "Geriatria", price: "R$ 320", detail: "50 min", desc: "Revisão de múltiplos fármacos, prevenção de quedas e apoio à família." },
      { group: "Exames", title: "Coleta laboratorial", price: "R$ 45", detail: "Taxa domiciliar", desc: "Parceria com laboratório de referência com resultado direto no prontuário." },
      { group: "Exames", title: "Eletrocardiograma", price: "R$ 130", detail: "Laudo em 24h", desc: "Exame rápido feito na sala de procedimentos durante a consulta." },
      { group: "Programas", title: "Checkup anual", price: "R$ 680", detail: "Pacote", desc: "Consulta inicial, painel de exames básicos e consulta de revisão." }
    ],
    schedule: [
      ["Segunda a sexta", "7h30 às 10h30", "Coleta de exames em jejum"],
      ["Segunda a sexta", "8h às 19h", "Consultas agendadas"],
      ["Sábado", "8h às 12h", "Pediatria e clínica geral"],
      ["Teleconsulta", "Horário flexível", "Para revisões e renovação"]
    ],
    team: [
      ["Dr. Rodrigo Peixoto", "Diretor clínico", "Residência em Medicina de Família e Comunidade pela USP."],
      ["Dra. Marina Braga", "Pediatra", "Acompanha famílias do recém nascido à adolescência."]
    ],
    quotes: [
      ["Pela primeira vez um médico leu todos os meus exames antigos antes de pedir novos.", "Cláudia Menezes", "Higienópolis"],
      ["Levo meus filhos e meus pais na mesma clínica e todo mundo é atendido sem pressa.", "Marcos Duarte", "Santa Cecília"],
      ["O retorno em até trinta dias já está incluso e funciona de verdade.", "Ana Paula Silva", "Consolação"]
    ],
    faq: [
      ["A clínica emite nota para reembolso?", "Sim, nota fiscal individual no CPF do paciente ou responsável."],
      ["Preciso de encaminhamento para passar com pediatra?", "Não, o agendamento é direto pelo telefone ou formulário."],
      ["Os exames ficam prontos em quanto tempo?", "Exames de rotina saem em até 48 horas úteis."],
      ["Vocês atendem urgência?", "Atendemos consultas de encaixe para quadros agudos leves, como febre e infecção de garganta."]
    ]
  },
  {
    slug: "serena-psicologia",
    brand: "Serena",
    mono: "SP",
    niche: "Psicologia clínica",
    cat: "Saúde",
    arch: "B",
    tagline: "Psicoterapia online e presencial com horário noturno",
    blurb: "Oito profissionais em três abordagens para atender adultos, adolescentes e casais.",
    price: "Sessão R$ 200",
    city: "Pinheiros, São Paulo",
    address: "Rua Teodoro Sampaio, 1020",
    hours: "Segunda a sábado, 8h às 21h",
    phone: "(11) 3085 4110",
    lead: "Renata Bastos",
    role: "Psicóloga CRP 06",
    cta: "Agendar triagem",
    facts: [["Equipe", "8 psicólogos"], ["Modalidade", "Online ou sala"], ["Horários", "Manhã até 21h"]],
    items: [
      { group: "Atendimento", title: "Terapia individual", price: "R$ 200", detail: "50 min", desc: "Sessões semanais em sala silenciosa ou por chamada segura." },
      { group: "Atendimento", title: "Terapia de casal", price: "R$ 290", detail: "60 min", desc: "Espaço estruturado para revisar acordos, comunicação e conflitos recorrentes." },
      { group: "Atendimento", title: "Adolescentes", price: "R$ 200", detail: "50 min", desc: "Acompanhamento de ansiedade escolar, escolhas e convivência familiar." },
      { group: "Abordagens", title: "Terapia cognitiva", price: "R$ 200", detail: "50 min", desc: "Foco em padrões de pensamento, hábitos e manejo de ansiedade." },
      { group: "Abordagens", title: "Psicanálise", price: "R$ 200", detail: "50 min", desc: "Escuta aprofundada para questões de repetição, luto e identidade." },
      { group: "Abordagens", title: "Orientação vocacional", price: "R$ 850", detail: "6 sessões", desc: "Processo fechado para estudantes e profissionais em transição." }
    ],
    schedule: [
      ["Segunda a sexta", "8h às 21h", "Presencial e online"],
      ["Sábado", "8h às 13h", "Salas individuais"],
      ["Primeira conversa", "Triagem rápida", "Indicação da abordagem"],
      ["Sigilo", "Total", "Ambiente com isolamento acústico"]
    ],
    team: [
      ["Renata Bastos", "Coordenação", "Psicóloga clínica com doze anos em atendimento de adultos e casais."],
      ["Bruno Teixeira", "Terapeuta TCC", "Especialista em transtornos de ansiedade e estresse ocupacional."],
      ["Lívia Andrade", "Psicanalista", "Atendimento presencial e remoto para adultos em português e inglês."]
    ],
    quotes: [
      ["O horário das 20h online permitiu manter constância mesmo em semanas corridas de trabalho.", "André Moraes", "Pinheiros"],
      ["Na triagem me ajudaram a entender a diferença entre abordagens antes de escolher.", "Juliana Ribeiro", "Remoto"],
      ["O consultório tem isolamento acústico real e sala de espera discreta.", "Paula Gomes", "Jardins"]
    ],
    faq: [
      ["O que acontece na primeira sessão?", "Você conta o motivo da busca, tira dúvidas sobre frequência e combinamos um plano claro."],
      ["As sessões online têm a mesma duração?", "Sim, cinquenta minutos completos em sala de vídeo fechada."],
      ["Qual a política de cancelamento?", "Avisos com 24 horas de antecedência permitem reagendamento sem cobrança."],
      ["Vocês emitem recibo para plano de saúde?", "Sim, recibo mensal com registro profissional para reembolso."]
    ]
  },
  {
    slug: "movimento-fisio",
    brand: "Movimento",
    mono: "MF",
    niche: "Fisioterapia esportiva",
    cat: "Saúde",
    arch: "E",
    tagline: "Fisioterapia esportiva e retorno à corrida",
    blurb: "Protocolo com etapas claras, testes de força objetivos e acompanhamento até a alta.",
    price: "Sessão R$ 150",
    city: "Moema, São Paulo",
    address: "Avenida Rouxinol, 384",
    hours: "Segunda a sábado, 7h às 20h",
    phone: "(11) 5051 6208",
    lead: "Dr. Tiago Carvalho",
    role: "Fisioterapeuta esportivo",
    cta: "Avaliar lesão",
    facts: [["Protocolo", "Etapas medidas"], ["Box", "Área funcional"], ["Alta", "Com teste de marcha"]],
    items: [
      { group: "Reabilitação", title: "Avaliação biomecânica", price: "R$ 220", detail: "60 min", desc: "Análise de mobilidade, força lateral e filmagem de corrida ou salto." },
      { group: "Reabilitação", title: "Sessão de fisioterapia", price: "R$ 150", detail: "50 min", desc: "Combinação de terapia manual e exercício ativo com carga progressiva." },
      { group: "Reabilitação", title: "Pós operatório joelho", price: "R$ 175", detail: "60 min", desc: "Protocolo dedicado para LCA, menisco e retorno controlado ao esporte." },
      { group: "Performance", title: "Recuperação pós prova", price: "R$ 130", detail: "45 min", desc: "Liberação muscular e botas de compressão para quem correu meia ou maratona." },
      { group: "Performance", title: "Prevenção para corredores", price: "R$ 490", detail: "Mensal", desc: "Uma sessão semanal de força específica para quadril, tornozelo e panturrilha." },
      { group: "Performance", title: "Reteste de alta", price: "R$ 160", detail: "45 min", desc: "Comparação objetiva de simetria antes de liberar carga máxima." }
    ],
    schedule: [
      ["Segunda a sexta", "7h às 20h", "Atendimento individual"],
      ["Sábado", "8h às 12h", "Recuperação e avaliações"],
      ["Relatório", "Enviado ao treinador", "Alinhamento com assessoria"],
      ["Espaço", "200 m2", "Pista curta e aparelhos livres"]
    ],
    team: [
      ["Tiago Carvalho", "Fisioterapeuta", "Especialista em corrida de rua, tênis e lesões de membro inferior."],
      ["Camila Faria", "Fisioterapeuta", "Foco em pós operatório de joelho, ombro e reeducação postural."]
    ],
    quotes: [
      ["Em oito semanas saí da canelite que me impedia de correr 3 km para completar minha prova de 10 km.", "Leonardo Dias", "Moema"],
      ["Eles conversam direto com o meu treinador para ajustar o volume enquanto trato.", "Bruna Martins", "Vila Olímpia"],
      ["Nada de ficar ligado em aparelho parado por 40 minutos. É treino e tratamento o tempo todo.", "Rafael Souza", "Brooklin"]
    ],
    faq: [
      ["Preciso de pedido médico para agendar?", "Não. Você pode agendar avaliação direta para dor ou prevenção."],
      ["Vocês aceitam corredores iniciantes?", "Sim, boa parte das lesões ocorre nos primeiros seis meses de corrida."],
      ["Quantas sessões costuma durar um tratamento?", "Depende da lesão, mas já na avaliação definimos metas e previsão realista de alta."],
      ["Devo trazer tênis de corrida?", "Sim, traga o tênis que você mais usa nos treinos para avaliarmos o desgaste."]
    ]
  },
  {
    slug: "plenitude-nutricao",
    brand: "Plenitude",
    mono: "PN",
    niche: "Nutrição clínica",
    cat: "Saúde",
    arch: "A",
    tagline: "Nutrição com comida de verdade e plano viável",
    blurb: "Anamnese alimentar, revisão de exames e cardápio adaptado à sua rotina de mercado e cozinha.",
    price: "Consulta R$ 280",
    city: "Jardins, São Paulo",
    address: "Rua Pamplona, 1140",
    hours: "Segunda a sexta, 8h às 19h",
    phone: "(11) 3262 1980",
    lead: "Dra. Sofia Mendes",
    role: "Nutricionista CRN 3",
    cta: "Agendar consulta",
    facts: [["Consulta", "60 minutos"], ["Retorno", "Incluso em 30 dias"], ["Plano", "Entrega em 48h"]],
    items: [
      { group: "Consultas", title: "Primeira consulta", price: "R$ 280", detail: "60 min", desc: "Histórico clínico, preferências, rotina de trabalho e metas possíveis." },
      { group: "Consultas", title: "Nutrição esportiva", price: "R$ 320", detail: "60 min", desc: "Ajuste de energia e recuperação para corrida, ciclismo ou musculação." },
      { group: "Consultas", title: "Consulta de casal", price: "R$ 440", detail: "75 min", desc: "Cardápio alinhado para quem divide geladeira, compras e refeições." },
      { group: "Acompanhamento", title: "Retorno avulso", price: "R$ 190", detail: "40 min", desc: "Revisão de aderência, medidas e trocas para a estação seguinte." },
      { group: "Acompanhamento", title: "Trimestral", price: "R$ 690", detail: "3 encontros", desc: "Acompanhamento contínuo com suporte para dúvidas rápidas de mercado." },
      { group: "Material", title: "Lista de substituições", price: "Incluso", detail: "PDF prático", desc: "Alternativas reais para viagem, almoço fora e dias sem tempo de cozinhar." }
    ],
    schedule: [
      ["Segunda e quarta", "8h às 19h", "Presencial nos Jardins"],
      ["Terça e quinta", "9h às 18h", "Atendimento online"],
      ["Sexta", "8h às 16h", "Retornos e ajustes"],
      ["Entrega", "Até 48 horas", "Plano no aplicativo e PDF"]
    ],
    team: [
      ["Sofia Mendes", "Nutricionista clínica", "Atuação em saúde metabólica, colesterol, glicemia e rotina familiar."],
      ["Helena Rocha", "Nutricionista esportiva", "Especialista em provas de longa distância e recomposição corporal."]
    ],
    quotes: [
      ["Não precisei comprar nada exótico nem parar de jantar com minha família na sexta.", "Daniela Cruz", "Jardins"],
      ["Meu exame de colesterol caiu no retorno de três meses só com ajustes simples de lanche.", "Ricardo Nogueira", "Bela Vista"],
      ["O material de almoço em restaurante por quilo foi o que mais me ajudou no dia a dia.", "Thiago Alves", "Paulista"]
    ],
    faq: [
      ["Preciso levar exames na primeira consulta?", "Se tiver exames dos últimos seis meses, traga. Caso contrário, orientamos quais pedir."],
      ["Você passa dieta restritiva de carboidrato?", "Não. Trabalhamos com equilíbrio e constância compatíveis com sua rotina."],
      ["Atende vegetarianos e veganos?", "Sim, montamos combinações proteicas completas usando ingredientes fáceis de achar."],
      ["O retorno está incluído?", "Sim, a primeira consulta dá direito a uma revisão em até trinta dias."]
    ]
  },
  {
    slug: "clinica-pata",
    brand: "Clínica Pata",
    mono: "CP",
    niche: "Veterinária",
    cat: "Pets",
    arch: "D",
    tagline: "Clínica para cães e gatos com plantão noturno",
    blurb: "Consultas sem pressa, vacinação atualizada, exames laboratoriais e sala separada para gatos.",
    price: "Consulta R$ 180",
    city: "Vila Mariana, São Paulo",
    address: "Rua Domingos de Morais, 1840",
    hours: "Todos os dias, 8h às 22h",
    phone: "(11) 5571 3340",
    lead: "Dra. Juliana Prado",
    role: "Médica veterinária CRMV SP",
    cta: "Agendar consulta",
    facts: [["Plantão", "Até 22h diárias"], ["Gatos", "Sala silenciosa"], ["Exames", "Sangue e imagem"]],
    items: [
      { group: "Consultas", title: "Consulta geral", price: "R$ 180", detail: "40 min", desc: "Avaliação física completa, revisão de peso, carteira e histórico alimentar." },
      { group: "Consultas", title: "Atendimento noturno", price: "R$ 240", detail: "18h às 22h", desc: "Encaixe para vômito, ferimentos, febre ou desconforto repentino." },
      { group: "Vacinas", title: "Protocolo anual cão", price: "R$ 135", detail: "Por dose", desc: "Vacinas importadas com registro completo em carteira digital." },
      { group: "Vacinas", title: "Protocolo anual gato", price: "R$ 145", detail: "Por dose", desc: "Aplicação em sala tranquila para reduzir estresse do felino." },
      { group: "Exames", title: "Checkup sênior", price: "R$ 390", detail: "Pacote", desc: "Hemograma, função renal, hepática e aferição de pressão arterial." },
      { group: "Cirurgia", title: "Castração segura", price: "Sob avaliação", detail: "Pré operatório", desc: "Anestesia inalatória e monitoração contínua até a recuperação." }
    ],
    schedule: [
      ["Segunda a sexta", "8h às 22h", "Consulta e vacinação"],
      ["Sábado e domingo", "9h às 20h", "Plantão clínico"],
      ["Exames de imagem", "Terça e quinta", "Ultrassom agendado"],
      ["Estacionamento", "Frente da loja", "Fácil desembarque"]
    ],
    team: [
      ["Juliana Prado", "Clínica médica", "Quatorze anos cuidando de cães idosos e doenças renais."],
      ["Marcelo Pinto", "Medicina felina", "Especialista em manejo amigável e clínica exclusiva de gatos."]
    ],
    quotes: [
      ["Meu gato sempre tremeu em veterinário até conhecer a sala silenciosa da Pata.", "Camila Torres", "Vila Mariana"],
      ["Explicaram o exame sem alarmismo e deram o custo exato antes de iniciar o tratamento.", "André Barros", "Saúde"],
      ["Atenderam nossa cachorra às 21h em uma emergência de domingo com muita calma.", "Patrícia Lima", "Chácara Klabin"]
    ],
    faq: [
      ["Preciso agendar para vacinação?", "Recomendamos agendar para evitar encontro de filhotes com animais doentes na recepção."],
      ["Vocês atendem animais silvestres?", "Nosso foco é exclusivamente cães e gatos de pequeno e médio porte."],
      ["Há internação 24 horas?", "Mantemos observação diurna até 22h. Casos graves noturnos são encaminhados a hospital parceiro."],
      ["Qual a recomendação para filhotes?", "Evitar passeios na rua até completar todas as doses iniciais e aguardar a janela orientada."]
    ]
  },
  {
    slug: "tamandua",
    brand: "Tamanduá",
    mono: "TM",
    niche: "Banho e tosa",
    cat: "Pets",
    arch: "F",
    tagline: "Banho, tosa de raça e day care sem gaiola",
    blurb: "Horário marcado, produtos suaves e tempo respeitando porte, pelagem e temperamento.",
    price: "Banho a partir de R$ 65",
    city: "Pinheiros, São Paulo",
    address: "Rua Fradique Coutinho, 890",
    hours: "Terça a sábado, 9h às 18h30",
    phone: "(11) 3034 5510",
    lead: "Lucas Moura",
    role: "Tosador e sócio",
    cta: "Marcar banho",
    facts: [["Espera", "Sem gaiola"], ["Cosméticos", "Hipoalergênicos"], ["Registro", "Foto no retorno"]],
    items: [
      { group: "Banho", title: "Banho porte pequeno", price: "R$ 65", detail: "60 min", desc: "Limpeza de ouvidos, corte de unhas, escovação e secagem silenciosa." },
      { group: "Banho", title: "Banho porte médio", price: "R$ 85", detail: "75 min", desc: "Shampoo neutro suave, hidratação leve e finalização sem perfume forte." },
      { group: "Tosa", title: "Tosa higiênica", price: "R$ 45", detail: "Complemento", desc: "Limpeza de patas, barriga e região íntima mantendo o contorno natural." },
      { group: "Tosa", title: "Tosa na tesoura", price: "R$ 155", detail: "120 min", desc: "Acabamento específico para cada raça sem raspar além do necessário." },
      { group: "Cuidado", title: "Remoção de subpelo", price: "R$ 95", detail: "75 min", desc: "Indicado para raças de pelagem dupla em épocas de troca." },
      { group: "Day care", title: "Diária de socialização", price: "R$ 90", detail: "Dia inteiro", desc: "Grupo pequeno separado por porte com supervisão constante." }
    ],
    schedule: [
      ["Terça a sexta", "9h às 18h30", "Banho e day care"],
      ["Sábado", "9h às 17h", "Somente horário reservado"],
      ["Busca e leva", "Raio de 4 km", "Carro climatizado com caixa"],
      ["Vacinação", "Obrigatória", "Carteira em dia no cadastro"]
    ],
    team: [
      ["Lucas Moura", "Groomer chefe", "Especialista em tosa na tesoura e manejo de cães ansiosos."],
      ["Aline Soares", "Monitora", "Coordena o day care com avaliação comportamental prévia."]
    ],
    quotes: [
      ["Meu vira lata voltava agitado de outros lugares. Aqui entra abanando o rabo.", "Mariana Nogueira", "Pinheiros"],
      ["O cheiro suave é ótimo, sem aquele perfume doce forte que dá alergia.", "Fernando Costa", "Vila Madalena"],
      ["A tosa na tesoura respeita a pelagem e fica bonita até na hora de crescer.", "Leticia Ramos", "Perdizes"]
    ],
    faq: [
      ["Meu cachorro é medroso. Como vocês lidam?", "Usamos secadores de baixo ruído e agendamos horários mais calmos durante a semana."],
      ["Posso acompanhar o banho?", "Sim, a sala de banho tem parede de vidro voltada para a recepção."],
      ["Aceitam gatos?", "Nosso espaço é voltado apenas para cães para manter tranquilidade no day care."],
      ["Quais vacinas são exigidas?", "V8 ou V10, antirrábica e gripe canina em dia."]
    ]
  },
  {
    slug: "escola-cedro",
    brand: "Escola Cedro",
    mono: "EC",
    niche: "Educação infantil",
    cat: "Educação",
    arch: "A",
    tagline: "Educação infantil de 2 a 6 anos em turmas pequenas",
    blurb: "Doze crianças por sala, quintal com terra e árvores, leitura diária e rotina visível.",
    price: "Mensalidade R$ 980",
    city: "Alto de Pinheiros, São Paulo",
    address: "Rua Pio XI, 610",
    hours: "Segunda a sexta, 7h30 às 18h30",
    phone: "(11) 3831 2400",
    lead: "Beatriz Nogueira",
    role: "Diretora pedagógica",
    cta: "Agendar visita",
    facts: [["Turmas", "Até 12 crianças"], ["Área externa", "Quintal arborizado"], ["Alimentação", "Cozinha própria"]],
    items: [
      { group: "Períodos", title: "Meio período manhã", price: "R$ 980", detail: "7h30 às 12h30", desc: "Acolhimento, roda de leitura, oficina criativa, lanche e quintal." },
      { group: "Períodos", title: "Meio período tarde", price: "R$ 980", detail: "13h30 às 18h30", desc: "Atividades de movimento, música, artes e horário de lanche." },
      { group: "Períodos", title: "Período integral", price: "R$ 1.850", detail: "7h30 às 18h30", desc: "Almoço caseiro, descanso assistido e oficinas complementares." },
      { group: "Turmas", title: "Maternal", price: "2 a 3 anos", detail: "2 educadoras", desc: "Foco em linguagem, autonomia básica e exploração sensorial." },
      { group: "Turmas", title: "Jardim", price: "4 a 5 anos", detail: "2 educadoras", desc: "Projetos investigativos, histórias e contato lúdico com letras e números." },
      { group: "Turmas", title: "Pré escola", price: "5 a 6 anos", detail: "1 educadora + aux", desc: "Preparação tranquila para o ensino fundamental sem excesso de fichas." }
    ],
    schedule: [
      ["07h30", "Chegada", "Acolhimento livre nas mesas"],
      ["09h00", "Roda", "Leitura e conversa do dia"],
      ["10h30", "Quintal", "Brincadeira ao ar livre"],
      ["Visitas", "Terça e quinta", "Agendadas às 9h30 ou 15h"]
    ],
    team: [
      ["Beatriz Nogueira", "Pedagoga", "Quinze anos dirigindo educação infantil com foco em escuta e brincar."],
      ["Helena Castro", "Nutricionista", "Planeja cardápio sem açúcar refinado preparado diariamente na casa."]
    ],
    quotes: [
      ["A adaptação do meu filho foi respeitada no ritmo dele, sem pressa nem choro forçado.", "Gabriela Dias", "Mãe do maternal"],
      ["Ele volta sujo de terra e cheio de histórias do quintal. É exatamente o que queríamos.", "Rafael Torres", "Pai do jardim"],
      ["A comunicação com a família é direta e o cardápio muda conforme a estação.", "Lívia Martins", "Alto de Pinheiros"]
    ],
    faq: [
      ["Qual a política de telas na escola?", "Não utilizamos tablets ou televisão em nenhuma faixa etária."],
      ["Vocês aceitam lancheira de casa?", "As refeições são preparadas pela nossa cozinha para garantir segurança contra alergias."],
      ["Como funciona o período de adaptação?", "Uma semana gradual com presença combinada dos responsáveis no primeiro momento."],
      ["Há taxa de material?", "Lista anual simples enviada em janeiro, sem cobrança abusiva."]
    ]
  },
  {
    slug: "prisma-curso",
    brand: "Prisma",
    mono: "PR",
    niche: "Curso online de design",
    cat: "Educação",
    arch: "G",
    tagline: "Design de produto em oito módulos objetivos",
    blurb: "Aulas curtas de doze minutos, exercícios corrigidos por quem trabalha na área e portfólio real.",
    price: "R$ 890 à vista",
    city: "Online",
    address: "Plataforma web própria",
    hours: "Acesso contínuo por 18 meses",
    phone: "contato@prisma.demo",
    lead: "Diego Vasques",
    role: "Product designer e professor",
    cta: "Ver grade completa",
    facts: [["Módulos", "8 estruturados"], ["Aulas", "12 min em média"], ["Correção", "Feedback individual"]],
    items: [
      { group: "Módulos", title: "Fundamentos e pesquisa", price: "Módulo 1 e 2", detail: "10 aulas", desc: "Entrevistas, mapeamento de fluxo e definição clara de problema." },
      { group: "Módulos", title: "Interface e tipografia", price: "Módulo 3 e 4", detail: "14 aulas", desc: "Hierarquia visual, grid responsivo e contraste legível em telas reais." },
      { group: "Módulos", title: "Componentes e sistemas", price: "Módulo 5 e 6", detail: "12 aulas", desc: "Variáveis, estados de erro, documentação e entrega limpa para dev." },
      { group: "Módulos", title: "Portfólio e entrevistas", price: "Módulo 7 e 8", detail: "8 aulas", desc: "Como estruturar estudos de caso sem texto genérico." },
      { group: "Matrícula", title: "Plano Essencial", price: "R$ 890", detail: "Ou 10x R$ 99", desc: "Todos os oito módulos, arquivos base e atualizações por 18 meses." },
      { group: "Matrícula", title: "Plano Revisão", price: "R$ 1.390", detail: "Vagas limitadas", desc: "Inclui duas revisões individuais em vídeo do seu estudo de caso." }
    ],
    schedule: [
      ["Carga horária", "26 horas", "Aulas gravadas diretas ao ponto"],
      ["Tira dúvidas", "Quinta à noite", "Encontro mensal ao vivo"],
      ["Garantia", "14 dias", "Devolução integral sem burocracia"],
      ["Certificado", "Digital", "Após entrega do projeto final"]
    ],
    team: [
      ["Diego Vasques", "Professor", "Dez anos desenhando produtos financeiros e ferramentas de trabalho."],
      ["Clara Neves", "Mentora de UI", "Revisa exercícios de grid, tipografia e acessibilidade."]
    ],
    quotes: [
      ["Consegui terminar todas as aulas porque nenhum vídeo se arrasta por uma hora.", "Henrique Costa", "Turma 7"],
      ["A revisão individual apontou problemas no meu estudo de caso que ninguém tinha falado.", "Laura Almeida", "Turma 8"],
      ["Fui promovida para pleno três meses depois de aplicar os conceitos no meu trabalho.", "Fernanda Reis", "Turma 6"]
    ],
    faq: [
      ["Preciso já dominar Figma?", "Não, o primeiro módulo inclui um guia rápido das ferramentas usadas durante o curso."],
      ["Por quanto tempo tenho acesso?", "Dezoito meses completos para rever as aulas e baixar atualizações."],
      ["O curso serve para quem já é designer gráfico?", "Sim, ajuda a fazer a transição do impresso e redes sociais para interfaces digitais."],
      ["Emitem nota fiscal para empresa?", "Sim, emitimos nota fiscal automaticamente após a inscrição."]
    ]
  },
  {
    slug: "alvorada",
    brand: "Alvorada",
    mono: "AV",
    niche: "Preparatório vestibular",
    cat: "Educação",
    arch: "E",
    tagline: "Preparatório anual para FUVEST e UNICAMP",
    blurb: "Turmas de quarenta alunos, redação quinzenal corrigida na mão e simulado comentado.",
    price: "R$ 2.400 por ano",
    city: "Cambuí, Campinas",
    address: "Rua Coronel Quirino, 720",
    hours: "Segunda a sábado, 7h30 às 21h",
    phone: "(19) 3254 8801",
    lead: "Prof. Armando Silva",
    role: "Direção acadêmica",
    cta: "Agendar visita",
    facts: [["Turmas", "Máximo 40 alunos"], ["Redação", "A cada 15 dias"], ["Simulados", "12 por ano"]],
    items: [
      { group: "Turmas", title: "Extensivo Manhã", price: "R$ 2.400", detail: "Anual", desc: "Segunda a sexta das 7h45 às 13h com plantão de dúvidas à tarde." },
      { group: "Turmas", title: "Extensivo Noite", price: "R$ 2.100", detail: "Anual", desc: "Desenhado para quem trabalha ou termina o ensino médio durante o dia." },
      { group: "Turmas", title: "Revisão Segunda Fase", price: "R$ 780", detail: "10 semanas", desc: "Treino de questões dissertativas e tempo de prova." },
      { group: "Apoio", title: "Oficina de redação", price: "Incluso", detail: "Quinzenal", desc: "Correção comentada linha a linha seguindo critérios oficiais." },
      { group: "Apoio", title: "Plantão de exatas", price: "Incluso", detail: "Diário", desc: "Monitores ex alunos para resolver listas de matemática e física." },
      { group: "Apoio", title: "Orientação de rotina", price: "Incluso", detail: "Mensal", desc: "Plano de estudo realista evitando excesso de horas e esgotamento." }
    ],
    schedule: [
      ["07h45 às 13h", "Segunda a sexta", "Aulas do extensivo manhã"],
      ["14h às 18h", "Segunda a sexta", "Salas de estudo e plantão"],
      ["19h às 22h15", "Segunda a sexta", "Extensivo noite"],
      ["Sábado", "8h às 13h", "Simulados mensais"]
    ],
    team: [
      ["Armando Silva", "Física e coordenação", "Vinte anos preparando estudantes no interior paulista."],
      ["Teresa Lima", "Redação", "Professora e corretora com foco em argumentação clara e repertório."],
      ["Ricardo Gomes", "Matemática", "Metodologia de resolução guiada por nível de dificuldade."]
    ],
    quotes: [
      ["As turmas menores permitem levantar a mão e tirar dúvida na hora sem vergonha.", "Matheus Oliveira", "Aprovado UNICAMP"],
      ["Os simulados comentados me ensinaram a gerenciar o relógio na primeira fase.", "Bianca Souza", "Aprovada FUVEST"],
      ["A correção de redação mostrava exatamente qual parágrafo perdia nota.", "Gabriel Martins", "Cambuí"]
    ],
    faq: [
      ["Vocês garantem aprovação?", "Não fazemos promessas vazias. Oferecemos método, professores experientes e acompanhamento semanal."],
      ["Qual material didático é usado?", "Apostilas próprias atualizadas anualmente com foco em provas paulistas."],
      ["Existem bolsas por desempenho?", "Sim, aplicamos prova diagnóstica em janeiro para descontos parciais."],
      ["O aluno pode trocar de turno?", "Havendo vaga no horário desejado, a transferência é feita sem custo."]
    ]
  },
  {
    slug: "escola-fala",
    brand: "Escola Fala",
    mono: "EF",
    niche: "Idiomas",
    cat: "Educação",
    arch: "D",
    tagline: "Inglês e espanhol com foco real em conversa",
    blurb: "Turmas de até oito adultos, aulas online ou presenciais com objetivo definido no quadro.",
    price: "R$ 320 por mês",
    city: "Pinheiros, São Paulo",
    address: "Rua Cardeal Arcoverde, 1450",
    hours: "Segunda a sábado, 8h às 21h",
    phone: "(11) 3031 7420",
    lead: "Carla Monteiro",
    role: "Coordenadora pedagógica",
    cta: "Fazer nivelamento",
    facts: [["Turma", "Até 8 adultos"], ["Fala ativa", "70% da aula"], ["Idiomas", "Inglês e espanhol"]],
    items: [
      { group: "Turmas", title: "Inglês regular", price: "R$ 320", detail: "2x semana", desc: "Aulas de 60 minutos com leitura curta, áudio real e prática guiada." },
      { group: "Turmas", title: "Espanhol prático", price: "R$ 320", detail: "2x semana", desc: "Ênfase em vocabulário de viagem, trabalho e pronúncia clara." },
      { group: "Turmas", title: "Conversação livre", price: "R$ 240", detail: "1x semana", desc: "Debate de artigos atuais e situações reais para destravar quem já lê bem." },
      { group: "Individual", title: "Inglês executivo", price: "R$ 130", detail: "Por aula", desc: "Treino de apresentações, reuniões remotas e entrevistas em inglês." },
      { group: "Individual", title: "Preparação IELTS", price: "R$ 150", detail: "Por aula", desc: "Simulados de fala e escrita com correção detalhada." },
      { group: "Acesso", title: "Teste de nivelamento", price: "Gratuito", detail: "20 min", desc: "Conversa rápida por vídeo para alocar no nível correto." }
    ],
    schedule: [
      ["Manhã", "8h às 11h", "Turmas online e presenciais"],
      ["Almoço", "12h e 13h", "Conversação expressa"],
      ["Noite", "18h30 às 21h", "Grupos para quem trabalha"],
      ["Sábado", "9h às 12h", "Imersão semanal"]
    ],
    team: [
      ["Carla Monteiro", "Inglês", "Doze anos lecionando para adultos em empresas e turmas abertas."],
      ["Javier Morales", "Espanhol", "Natural de Montevidéu com foco em uso cotidiano e negócios."]
    ],
    quotes: [
      ["Em quatro meses perdi o medo de entrar em reunião com a equipe de fora.", "Renato Pires", "Analista de dados"],
      ["A turma é pequena, então não dá para passar a aula inteira escondido em silêncio.", "Ana Luísa", "Pinheiros"],
      ["O material usa notícias e podcasts recentes em vez de diálogos artificiais.", "Pedro Dias", "Vila Madalena"]
    ],
    faq: [
      ["Tem contrato de fidelidade anual?", "Não. Você pode pausar ou encerrar com aviso prévio de trinta dias."],
      ["Como funciona a reposição?", "Se faltar, você pode assistir à mesma aula em outra turma daquela semana."],
      ["Vocês cobram matrícula ou material?", "Sem taxa de matrícula. O material digital já está incluído na mensalidade."],
      ["Qual a idade mínima?", "Turmas voltadas exclusivamente para jovens adultos e adultos."]
    ]
  },
  {
    slug: "notas-escola",
    brand: "Notas",
    mono: "NO",
    niche: "Escola de música",
    cat: "Educação",
    arch: "F",
    tagline: "Instrumento, prática de banda e produção",
    blurb: "Aulas de violão, guitarra, teclado e bateria com ensaio mensal no estúdio da casa.",
    price: "R$ 240 por mês",
    city: "Vila Mariana, São Paulo",
    address: "Rua Sena Madureira, 420",
    hours: "Segunda a sábado, 9h às 21h",
    phone: "(11) 5084 9120",
    lead: "Henrique Matos",
    role: "Músico e diretor",
    cta: "Agendar aula teste",
    facts: [["Estúdio", "Sala tratada"], ["Ensaio", "Terceiro sábado"], ["Repertório", "MPB, rock e samba"]],
    items: [
      { group: "Instrumento", title: "Violão e guitarra", price: "R$ 240", detail: "1x semana", desc: "Aula individual ou dupla com foco em ritmo, acordes e repertório escolhido." },
      { group: "Instrumento", title: "Teclado e piano", price: "R$ 240", detail: "1x semana", desc: "Leitura prática, harmonia popular e acompanhamento." },
      { group: "Instrumento", title: "Bateria", price: "R$ 270", detail: "1x semana", desc: "Sala com duas baterias acústicas para tocar junto do professor." },
      { group: "Prática", title: "Banda de alunos", price: "R$ 160", detail: "Mensal", desc: "Encontros semanais para montar quatro músicas com apresentação no sábado." },
      { group: "Produção", title: "Gravação em casa", price: "R$ 310", detail: "Mensal", desc: "Fundamentos de interface, microfone, edição e mixagem limpa." },
      { group: "Crianças", title: "Musicalização", price: "R$ 220", detail: "5 a 9 anos", desc: "Percepção rítmica, voz e contato com instrumentos reais." }
    ],
    schedule: [
      ["Segunda a sexta", "9h às 21h", "Aulas individuais de 50 min"],
      ["Quarta e quinta", "19h30", "Prática de conjunto"],
      ["Sábado", "9h às 16h", "Aulas e estúdio aberto"],
      ["Terceiro sábado", "17h00", "Sarau com repertório real"]
    ],
    team: [
      ["Henrique Matos", "Guitarra e produção", "Gravou discos independentes em São Paulo nos últimos dez anos."],
      ["Juliana Bastos", "Piano e voz", "Formada em música popular com experiência em ensino para iniciantes."]
    ],
    quotes: [
      ["Sempre tive violão encostado e em três meses toquei minhas primeiras músicas no sarau.", "Marcos Vinícius", "Vila Mariana"],
      ["Tocar bateria em dupla com o professor acelera muito o senso de tempo.", "Rafael Lima", "Saúde"],
      ["Ambiente sem pressão de conservatório, mas com ensino técnico sério.", "Camila Duarte", "Ipiranga"]
    ],
    faq: [
      ["Preciso ter instrumento na primeira aula?", "Não. A escola empresta violão, guitarra, teclado e bateria durante a aula."],
      ["Aceitam adultos que nunca tocaram?", "Sim, mais da metade dos nossos alunos começou depois dos 25 anos."],
      ["O aluno escolhe o repertório?", "Sim, adaptamos as músicas que você gosta ao seu momento técnico."],
      ["O estúdio pode ser usado para treinar?", "Alunos matriculados têm uma hora semanal gratuita mediante agendamento."]
    ]
  },
  {
    slug: "linha-certa",
    brand: "Linha Certa",
    mono: "LC",
    niche: "Mentoria executiva",
    cat: "Educação",
    arch: "C",
    tagline: "Mentoria de carreira em grupos de seis pessoas",
    blurb: "Doze encontros em quatro meses com estudo de caso real, sem jargão de palco.",
    price: "R$ 4.800",
    city: "Online e São Paulo",
    address: "Rua Funchal, 418",
    hours: "Turmas trimestrais",
    phone: "(11) 3044 6812",
    lead: "Eduardo Nogueira",
    role: "Mentor e consultor",
    cta: "Candidatar a turma",
    facts: [["Turma", "6 mentorados"], ["Duração", "4 meses"], ["Encontros", "12 sessões"]],
    items: [
      { group: "Programa", title: "Grupo Executivo", price: "R$ 4.800", detail: "4 meses", desc: "Encontros semanais ao vivo de 90 minutos analisando decisões reais de gestão." },
      { group: "Programa", title: "Sessões individuais", price: "R$ 6.400", detail: "8 encontros", desc: "Acompanhamento privado para transição de cargo, liderança ou diretoria." },
      { group: "Temas", title: "Delegação e rotina", price: "Ciclo 1", detail: "3 semanas", desc: "Como sair do operacional sem perder qualidade na entrega do time." },
      { group: "Temas", title: "Negociação e orçamento", price: "Ciclo 2", detail: "3 semanas", desc: "Defesa de prioridades com números claros junto à diretoria." },
      { group: "Temas", title: "Conflitos e feedback", price: "Ciclo 3", detail: "3 semanas", desc: "Conversas diretas e acordos mensuráveis sem rodeios." },
      { group: "Temas", title: "Plano de 90 dias", price: "Ciclo 4", detail: "3 semanas", desc: "Entrega final com metas concretas revisadas pelo grupo." }
    ],
    schedule: [
      ["Turma terça", "19h às 20h30", "Online ao vivo"],
      ["Turma quinta", "8h às 9h30", "Online ao vivo"],
      ["Encontro presencial", "Encerramento", "Opcional em São Paulo"],
      ["Seleção", "Conversa de 20 min", "Alinhamento de expectativa"]
    ],
    team: [
      ["Eduardo Nogueira", "Mentor principal", "Quinze anos liderando operações e produto em empresas de tecnologia e varejo."],
      ["Cláudia Vieira", "Consultora de RH", "Apoia simulações de feedback e planos de carreira."]
    ],
    quotes: [
      ["Reduzi minha semana de reuniões improdutivas em seis horas já no segundo mês.", "Andréia Martins", "Gerente de operações"],
      ["O valor vem da troca com outros cinco gestores vivendo dilemas parecidos.", "Felipe Ramos", "Diretor comercial"],
      ["Direto, objetivo e sem slides motivacionais.", "Gustavo Prado", "Head de engenharia"]
    ],
    faq: [
      ["Qual o perfil indicado para a turma?", "Coordenadores, gerentes e sócios que já lideram pelo menos três pessoas."],
      ["Os encontros ficam gravados?", "Para preservar a confidencialidade dos casos, os encontros não são gravados."],
      ["Posso pagar pela empresa?", "Sim, emitimos nota fiscal de treinamento corporativo."],
      ["Como funciona a entrada?", "Preencha o formulário para agendar uma conversa de vinte minutos antes da confirmação."]
    ]
  },
  {
    slug: "atelie-sombra",
    brand: "Ateliê Sombra",
    mono: "AS",
    niche: "Pintura e aquarela",
    cat: "Educação",
    arch: "H",
    tagline: "Oficina de pintura a óleo e aquarela",
    blurb: "Aulas semanais de três horas em sala com luz natural e modelo vivo quinzenal.",
    price: "R$ 160 por mês",
    city: "Vila Madalena, São Paulo",
    address: "Rua Purpurina, 214",
    hours: "Terça a sábado, 9h às 20h",
    phone: "(11) 3034 1982",
    lead: "Inês Cavalcanti",
    role: "Artista plástica",
    cta: "Reservar cavalete",
    facts: [["Duração", "3 horas por aula"], ["Luz", "Janela voltada ao norte"], ["Turma", "8 cavaletes"]],
    items: [
      { group: "Cursos", title: "Aquarela básica", price: "R$ 160", detail: "Mensal", desc: "Controle de água, transparência, mistura de cor e composição em papel algodão." },
      { group: "Cursos", title: "Pintura a óleo", price: "R$ 240", detail: "Mensal", desc: "Estudo de luz e sombra, paleta limitada e tempo de secagem." },
      { group: "Cursos", title: "Desenho de observação", price: "R$ 160", detail: "Mensal", desc: "Proporção, perspectiva e traço em grafite e carvão." },
      { group: "Oficinas", title: "Sessão modelo vivo", price: "R$ 75", detail: "Avulsa", desc: "Poses curtas e longas em sábados alternados." },
      { group: "Oficinas", title: "Ateliê livre", price: "R$ 190", detail: "Mensal", desc: "Uso de cavalete e bancada para desenvolver projetos próprios." },
      { group: "Material", title: "Kit inicial emprestado", price: "Incluso", detail: "Primeiro mês", desc: "Permite começar antes de investir nos próprios pincéis e tintas." }
    ],
    schedule: [
      ["Terça e quarta", "14h às 17h", "Aquarela e desenho"],
      ["Quinta", "18h30 às 21h30", "Pintura a óleo"],
      ["Sábado", "9h às 12h", "Modelo vivo quinzenal"],
      ["Sábado", "14h às 17h", "Ateliê livre"]
    ],
    team: [
      ["Inês Cavalcanti", "Professora", "Formada em artes visuais com exposições individuais em São Paulo e Curitiba."],
      ["Tomás Ribeiro", "Desenho", "Conduz oficinas de anatomia artística e observação."]
    ],
    quotes: [
      ["Entrei sem saber misturar cor e em um semestre terminei três telas que realmente gostei.", "Mariana Rocha", "Vila Madalena"],
      ["Três horas inteiras sem olhar para o celular viraram o melhor momento da minha semana.", "Ricardo Alves", "Pinheiros"],
      ["A lista de materiais é honesta e você começa usando os pigmentos do próprio ateliê.", "Beatriz Dias", "Sumaré"]
    ],
    faq: [
      ["Preciso ter experiência com desenho?", "Não. Os exercícios começam da observação básica e evoluem no ritmo de cada aluno."],
      ["O que preciso comprar para começar?", "No primeiro mês emprestamos todo o material. Depois enviamos uma lista enxuta e acessível."],
      ["Quantos alunos por horário?", "No máximo oito cavaletes para que a professora acompanhe cada pintura."],
      ["Há exposição dos trabalhos?", "Organizamos uma mostra aberta todo mês de dezembro para convidados."]
    ]
  },
  {
    slug: "ana-veras",
    brand: "Ana Veras",
    mono: "AV",
    niche: "Fotógrafa",
    cat: "Portfólio",
    arch: "F",
    tagline: "Fotografia de retrato e ensaios autorais",
    blurb: "Retratos em estúdio com luz natural, séries editoriais e impressão em papel fine art.",
    price: "Sessão R$ 480",
    city: "Pinheiros, São Paulo",
    address: "Rua Lisboa, 312",
    hours: "Segunda a sábado com reserva",
    phone: "(11) 99124 8830",
    lead: "Ana Veras",
    role: "Fotógrafa",
    cta: "Agendar ensaio",
    facts: [["Entrega", "25 fotos editadas"], ["Prazo", "7 dias úteis"], ["Impressão", "Papel algodão"]],
    items: [
      { group: "Retratos", title: "Retrato profissional", price: "R$ 480", detail: "90 min", desc: "Ideal para arquitetos, médicos, autores e perfis executivos com duas trocas." },
      { group: "Retratos", title: "Ensaio autoral", price: "R$ 720", detail: "2h30", desc: "Luz natural no estúdio ou externa no bairro, com direção leve e natural." },
      { group: "Editorial", title: "Retrato de equipe", price: "R$ 1.400", detail: "Até 8 pessoas", desc: "Sessão na sede da empresa mantendo luz e enquadramento coerentes." },
      { group: "Editorial", title: "Catálogo de produto", price: "R$ 1.100", detail: "Meia diária", desc: "Cerâmica, moda, livros ou gastronomia com estilo limpo e sem excesso." },
      { group: "Impressão", title: "Cópia fine art 30x40", price: "R$ 220", detail: "Assinada", desc: "Impressão em pigmento mineral sobre papel algodão de museu." },
      { group: "Impressão", title: "Álbum editorial", price: "R$ 680", detail: "40 páginas", desc: "Diagramação limpa, capa em tecido e papel fosco de alta gramatura." }
    ],
    schedule: [
      ["Segunda a sexta", "9h às 17h", "Ensaios com luz natural"],
      ["Sábado", "9h às 13h", "Agenda limitada"],
      ["Galeria online", "3 dias úteis", "Seleção privada"],
      ["Entrega final", "7 dias úteis", "Alta e versão web"]
    ],
    team: [
      ["Ana Veras", "Fotógrafa", "Dez anos fazendo retratos editoriais para revistas e profissionais independentes."],
      ["Helena Souza", "Assistente e produção", "Cuida de luz, cenário e logística de impressão."]
    ],
    quotes: [
      ["Odeio posar para foto e acabei usando o retrato em todas as palestras do ano.", "Dra. Camila Mendes", "Médica"],
      ["A direção é calma e o resultado não parece foto artificial de banco de imagens.", "Bruno Tavares", "Arquiteto"],
      ["A impressão em papel algodão ficou incrível na sala da nossa casa.", "Patrícia e Leo", "Pinheiros"]
    ],
    faq: [
      ["Como escolher a roupa para o retrato?", "Envio um guia curto com cores e texturas que funcionam bem na luz do estúdio."],
      ["Você entrega fotos sem edição?", "Não. A entrega final reúne apenas as imagens selecionadas com cor e luz ajustadas."],
      ["Tem maquiadora no estúdio?", "Sim, podemos incluir uma profissional parceira sob consulta prévia."],
      ["Posso usar as fotos em imprensa e site?", "Sim, todos os ensaios incluem licença ampla de uso institucional e editorial."]
    ]
  },
  {
    slug: "bruno-lima",
    brand: "Bruno Lima",
    mono: "BL",
    niche: "Designer gráfico",
    cat: "Portfólio",
    arch: "F",
    tagline: "Identidade visual, editorial e direção de arte",
    blurb: "Projetos acompanhados do primeiro esboço à gráfica com sistemas limpos e duráveis.",
    price: "Projetos a partir de R$ 6.000",
    city: "São Paulo e remoto",
    address: "Estúdio independente",
    hours: "Agenda por trimestre",
    phone: "contato@brunolima.demo",
    lead: "Bruno Lima",
    role: "Designer gráfico",
    cta: "Iniciar conversa",
    facts: [["Projetos", "3 por trimestre"], ["Entrega", "Manual completo"], ["Atuação", "Marca e editorial"]],
    items: [
      { group: "Marcas", title: "Identidade visual", price: "R$ 6.000", detail: "5 semanas", desc: "Logotipo, paleta, tipografia, aplicações reais e manual objetivo de uso." },
      { group: "Marcas", title: "Sistema completo", price: "R$ 11.500", detail: "8 semanas", desc: "Inclui direção fotográfica, papelaria, embalagens e templates digitais." },
      { group: "Editorial", title: "Projeto de livro", price: "R$ 4.800", detail: "Por obra", desc: "Grid, capa, diagramação e fechamento de arquivo acompanhado na gráfica." },
      { group: "Editorial", title: "Relatório anual", price: "R$ 5.400", detail: "PDF e impresso", desc: "Organização de dados, tabelas legíveis e leitura fluida." },
      { group: "Embalagem", title: "Linha de rótulos", price: "R$ 4.200", detail: "Até 5 SKUs", desc: "Hierarquia clara para prateleira e conferência técnica de faca." },
      { group: "Consultoria", title: "Revisão de marca", price: "R$ 1.800", detail: "Diagnóstico", desc: "Análise crítica de legibilidade, coerência e próximos ajustes." }
    ],
    schedule: [
      ["Semana 1 e 2", "Imersão", "Pesquisa e direção visual"],
      ["Semana 3 e 4", "Desenvolvimento", "Sistema e aplicações"],
      ["Semana 5", "Fechamento", "Arquivos abertos e manual"],
      ["Disponibilidade", "2 vagas", "Próximo trimestre"]
    ],
    team: [
      ["Bruno Lima", "Direção e design", "Doze anos em estúdios de design editorial e projetos autorais."]
    ],
    quotes: [
      ["Nossa embalagem finalmente se destacou na prateleira sem parecer gritante.", "Lígia Carvalho", "Cacau Bravo"],
      ["O manual é simples e qualquer pessoa do time consegue aplicar corretamente.", "Marcos Alves", "Casa Boa"],
      ["Prazos cumpridos na risca e acompanhamento até o teste de impressão na gráfica.", "Editora Sol", "São Paulo"]
    ],
    faq: [
      ["Quantas opções de logo você apresenta?", "Apresento uma direção bem fundamentada com aplicações reais em vez de dez rascunhos soltos."],
      ["Os arquivos abertos estão inclusos?", "Sim, vetores, fontes licenciáveis e manuais são entregues ao final do projeto."],
      ["Você também produz o site?", "Trabalho em parceria com desenvolvedores front end quando o escopo inclui site."],
      ["Como é feito o pagamento?", "Metade na aprovação da proposta e metade na entrega final dos arquivos."]
    ]
  },
  {
    slug: "camila-rezende",
    brand: "Camila Rezende",
    mono: "CR",
    niche: "Desenvolvedora front end",
    cat: "Portfólio",
    arch: "G",
    tagline: "Front end, design systems e performance web",
    blurb: "Bibliotecas de componentes acessíveis, HTML semântico e carregamento enxuto.",
    price: "Projetos sob consulta",
    city: "Remoto",
    address: "Atendimento em todo o Brasil",
    hours: "Segunda a sexta, 9h às 18h",
    phone: "camila@rezende.demo",
    lead: "Camila Rezende",
    role: "Engenheira front end",
    cta: "Solicitar escopo",
    facts: [["Foco", "Web e sistemas"], ["Qualidade", "Acessibilidade AA"], ["Entrega", "Código documentado"]],
    items: [
      { group: "Engenharia", title: "Design system em código", price: "A partir de R$ 14.000", detail: "6 a 8 semanas", desc: "Componentes tipados, tokens de cor e documentação pronta para times de produto." },
      { group: "Engenharia", title: "Refatoração de performance", price: "A partir de R$ 6.500", detail: "3 semanas", desc: "Redução de bundle, carregamento de imagens e correção de travamentos." },
      { group: "Sites", title: "Site institucional", price: "A partir de R$ 8.000", detail: "4 semanas", desc: "Páginas leves, responsivas e fáceis de manter sem dependências pesadas." },
      { group: "Sites", title: "Auditoria de acessibilidade", price: "R$ 3.800", detail: "Relatório", desc: "Revisão de teclado, contraste, semântica e leitores de tela." },
      { group: "Apoio", title: "Mentoria para times", price: "R$ 2.600", detail: "Mensal", desc: "Revisão de código semanal e padronização de CSS moderno." },
      { group: "Apoio", title: "Prototipagem rápida", price: "Sob consulta", detail: "Sprint", desc: "Validação de fluxos complexos diretamente no navegador." }
    ],
    schedule: [
      ["Diagnóstico", "48 horas", "Leitura do repositório atual"],
      ["Execução", "Sprints semanais", "Entregas testáveis no ar"],
      ["Documentação", "Inclusa", "Guia de uso e manutenção"],
      ["Comunicação", "Assíncrona", "Sem reuniões desnecessárias"]
    ],
    team: [
      ["Camila Rezende", "Desenvolvedora", "Oito anos construindo interfaces para produtos B2B e publicações digitais."]
    ],
    quotes: [
      ["Reduzimos o carregamento da página principal pela metade sem perder nenhum recurso.", "CTO Nuvem", "Cliente"],
      ["Os componentes entregues seguem funcionando dois anos depois com pouca manutenção.", "Equipe Prisma", "São Paulo"],
      ["Código limpo, legível e revisado em navegadores móveis reais.", "Bruno Lima", "Parceiro"]
    ],
    faq: [
      ["Você trabalha com React, Vue ou HTML puro?", "Sim, escolho a pilha mais enxuta para o problema em vez de forçar a mesma receita."],
      ["Atende empresas de fora do Brasil?", "Sim, trabalho em português e inglês com faturamento internacional."],
      ["Faz manutenção mensal?", "Ofereço pacotes pequenos de horas para ajustes e evolução após a entrega."],
      ["Qual o prazo típico de resposta?", "Retorno mensagens em até um dia útil com próximos passos claros."]
    ]
  },
  {
    slug: "estudio-norte",
    brand: "Estúdio Norte",
    mono: "EN",
    niche: "Fotografia de casamento",
    cat: "Portfólio",
    arch: "H",
    tagline: "Cobertura documental de casamentos",
    blurb: "Dez horas de cobertura, dois fotógrafos e olhar discreto do preparo à festa.",
    price: "A partir de R$ 4.200",
    city: "Todo o Brasil",
    address: "Base em São Paulo",
    hours: "Agenda aberta 2027",
    phone: "(11) 98210 4490",
    lead: "Lucas e Sofia",
    role: "Fotógrafos documentais",
    cta: "Consultar data",
    facts: [["Equipe", "2 fotógrafos"], ["Cobertura", "10 horas"], ["Prévia", "40 fotos em 5 dias"]],
    items: [
      { group: "Cobertura", title: "Cerimônia íntima", price: "R$ 4.200", detail: "6 horas", desc: "Para celebrações com até 50 convidados em casa, restaurante ou cartório." },
      { group: "Cobertura", title: "Dia completo", price: "R$ 6.800", detail: "10 horas", desc: "Preparação, cerimônia e festa com dois fotógrafos do início ao fim." },
      { group: "Cobertura", title: "Fim de semana fora", price: "R$ 9.400", detail: "2 dias", desc: "Jantar de boas vindas na sexta e celebração principal no sábado." },
      { group: "Extras", title: "Ensaio pré casamento", price: "R$ 1.200", detail: "2 horas", desc: "Tarde tranquila em local significativo para o casal." },
      { group: "Extras", title: "Álbum de linho", price: "R$ 2.100", detail: "80 páginas", desc: "Encadernação artesanal em capa de tecido com caixa protetora." },
      { group: "Extras", title: "Hora adicional", price: "R$ 650", detail: "Na festa", desc: "Pode ser decidida diretamente na noite do evento." }
    ],
    schedule: [
      ["Prévia", "5 dias úteis", "40 imagens tratadas"],
      ["Galeria completa", "30 dias úteis", "Sem marca d'água"],
      ["Backup", "Duplo local", "Nuvem e HD físico"],
      ["Deslocamento", "Todo o país", "Orçamento de viagem claro"]
    ],
    team: [
      ["Lucas Andrade", "Fotógrafo", "Foca em momentos espontâneos, família e luz natural."],
      ["Sofia Duarte", "Fotógrafa", "Registra detalhes, atmosfera e retratos sem poses rígidas."]
    ],
    quotes: [
      ["Mal percebemos as câmeras na festa e recebemos fotos exatamente como vivemos o dia.", "Mariana e Pedro", "Campos do Jordão"],
      ["Nossa família ficou emocionada com os retratos dos avós na saída da igreja.", "Clara e Thiago", "São Paulo"],
      ["A prévia em cinco dias foi o melhor presente da lua de mel.", "Lívia e André", "Praia do Rosa"]
    ],
    faq: [
      ["Quantas fotos recebemos?", "Em coberturas de dez horas entregamos entre 600 e 800 fotos editadas."],
      ["Vocês fotografam em flash forte na pista?", "Usamos luz suave e natural sempre que possível para manter o clima real do lugar."],
      ["Como garantimos a reserva da data?", "Assinatura de contrato e sinal de 30 por cento. O saldo pode ser parcelado até o mês do casamento."],
      ["Vocês também fazem filme?", "Indicamos duas produtoras parceiras que compartilham o mesmo estilo discreto."]
    ]
  },
  {
    slug: "marina-tavares",
    brand: "Marina Tavares",
    mono: "MT",
    niche: "Arquiteta",
    cat: "Portfólio",
    arch: "A",
    tagline: "Arquitetura residencial e reformas bem planejadas",
    blurb: "Projetos de apartamentos, casas e retrofit com acompanhamento real de obra.",
    price: "Projeto a partir de R$ 8.500",
    city: "São Paulo",
    address: "Rua Mourato Coelho, 940",
    hours: "Segunda a sexta, 9h às 18h",
    phone: "(11) 3032 9012",
    lead: "Marina Tavares",
    role: "Arquiteta CAU SP",
    cta: "Conversar sobre o imóvel",
    facts: [["Escopo", "Planta à entrega"], ["Obra", "Visitas semanais"], ["Orçamento", "Comparado por item"]],
    items: [
      { group: "Projetos", title: "Apartamento até 70 m2", price: "R$ 8.500", detail: "45 dias", desc: "Estudo preliminar, planta executiva, iluminação e marcenaria detalhada." },
      { group: "Projetos", title: "Apartamento até 140 m2", price: "R$ 14.500", detail: "60 dias", desc: "Inclui hidráulica, elétrica, especificação de materiais e caderno de obra." },
      { group: "Projetos", title: "Casa e retrofit", price: "Sob consulta", detail: "Por m2", desc: "Reorganização estrutural, fachada, aberturas e ventilação cruzada." },
      { group: "Consultoria", title: "Visita antes da compra", price: "R$ 750", detail: "2 horas", desc: "Avalia potencial de reforma, insolação e custos prováveis antes de assinar." },
      { group: "Obra", title: "Acompanhamento mensal", price: "R$ 2.800", detail: "Por mês", desc: "Visitas semanais ao canteiro com relatório de fotos e conferência." },
      { group: "Interiores", title: "Curadoria de móveis", price: "R$ 4.200", detail: "Ambiente", desc: "Escolha de sofás, tapetes, luminárias e obras com orçamento definido." }
    ],
    schedule: [
      ["Fase 1", "Estudo", "Planta e referência de luz"],
      ["Fase 2", "Executivo", "Desenhos prontos para obra"],
      ["Fase 3", "Orçamentos", "Três cotações comparadas"],
      ["Fase 4", "Entrega", "Conferência de acabamento"]
    ],
    team: [
      ["Marina Tavares", "Arquiteta titular", "Onze anos reformando apartamentos antigos em Pinheiros e Higienópolis."],
      ["Gabriel Prado", "Engenheiro parceiro", "Responsável por laudos de reforma e reforço estrutural."]
    ],
    quotes: [
      ["Ganhamos luz natural na sala toda abrindo uma parede que ninguém tinha notado.", "Beatriz e Hugo", "Higienópolis"],
      ["O caderno de marcenaria evitou quase todos os erros comuns na execução.", "Renata Costa", "Pinheiros"],
      ["A visita antes da compra nos impediu de fechar um apartamento com infiltração séria.", "Eduardo Lima", "Perdizes"]
    ],
    faq: [
      ["O escritório indica empreiteira?", "Sim, indicamos equipes parceiras, mas você é livre para cotar com quem preferir."],
      ["Como são cobrados os honorários?", "Valor fixo por projeto calculado pela metragem e complexidade, nunca comissão escondida."],
      ["Atende fora de São Paulo?", "Projetos de arquitetura podem ser feitos remotamente para outras capitais."],
      ["Quanto tempo antes da obra devo contratar?", "Idealmente dois meses antes de pegar as chaves ou iniciar a demolição."]
    ]
  },
  {
    slug: "teo-martins",
    brand: "Teo Martins",
    mono: "TM",
    niche: "Produtor musical",
    cat: "Portfólio",
    arch: "F",
    tagline: "Produção musical, mixagem e masterização",
    blurb: "Estúdio de 40 m2 tratado acusticamente para bandas, cantores e podcasts narrativos.",
    price: "Master a partir de R$ 350",
    city: "Vila Leopoldina, São Paulo",
    address: "Rua Carlos Weber, 412",
    hours: "Segunda a sábado com reserva",
    phone: "(11) 97124 3090",
    lead: "Teo Martins",
    role: "Produtor e engenheiro de áudio",
    cta: "Agendar sessão",
    facts: [["Estúdio", "40 m2 tratados"], ["Referência", "Loudness LUFS"], ["Revisões", "2 inclusas"]],
    items: [
      { group: "Serviços", title: "Masterização estéreo", price: "R$ 350", detail: "Por faixa", desc: "Equilíbrio tonal, controle de dinâmica e exportação pronta para streaming e vinil." },
      { group: "Serviços", title: "Mixagem completa", price: "R$ 850", detail: "Por faixa", desc: "Edição, limpeza, espacialidade e duas rodadas de ajustes incluídas." },
      { group: "Serviços", title: "Produção de single", price: "R$ 2.800", detail: "Completo", desc: "Arranjo, captação de instrumentos, voz, mixagem e masterização." },
      { group: "Captação", title: "Diária de estúdio", price: "R$ 950", detail: "8 horas", desc: "Sala tratada, microfones de estúdio e engenheiro acompanhando a sessão." },
      { group: "Podcast", title: "Gravação e edição", price: "R$ 420", detail: "Por episódio", desc: "Até quatro vozes simultâneas com limpeza e nivelamento." },
      { group: "Pacotes", title: "EP de 4 faixas", price: "R$ 9.600", detail: "Projeto", desc: "Coerência sonora entre as músicas com cronograma combinado." }
    ],
    schedule: [
      ["Segunda a sexta", "10h às 20h", "Sessões de gravação"],
      ["Sábado", "10h às 18h", "Bandas completas"],
      ["Master remota", "48 horas", "Envio por link seguro"],
      ["Revisões", "Até 2 rodadas", "Inclusas no valor"]
    ],
    team: [
      ["Teo Martins", "Produtor", "Mais de 40 discos independentes e trilhas lançadas desde 2016."],
      ["Caio Pires", "Assistente técnico", "Responsável por afinação de bateria e organização de pistas."]
    ],
    quotes: [
      ["A bateria soou grande e orgânica sem parecer comprimida demais.", "Banda Farol", "EP 2026"],
      ["Recebi a master com volume exato para streaming e sem perder dinâmica no refrão.", "Marina Luz", "Cantora"],
      ["O estúdio é confortável para passar o dia inteiro gravando com calma.", "Pedro Alves", "Produtor"]
    ],
    faq: [
      ["Posso enviar as faixas pela internet?", "Sim, a maioria dos projetos de mixagem e masterização é feita remotamente."],
      ["Em qual formato devo exportar os stems?", "Arquivos WAV em 24 bits, sem limitador no canal mestre."],
      ["Você faz gravação de voz para audiolivro?", "Sim, trabalhamos com cabine vocal silenciosa e entrega dentro dos padrões técnicos."],
      ["Como funciona o sinal de reserva?", "Metade na reserva da data e metade na entrega final dos arquivos."]
    ]
  },
  {
    slug: "impulso-agencia",
    brand: "Impulso",
    mono: "IM",
    niche: "Agência de marketing",
    cat: "Serviços",
    arch: "G",
    tagline: "Tráfego pago e conteúdo para lojas virtuais",
    blurb: "Criativos novos toda semana e relatório objetivo toda segunda acompanhando margem real.",
    price: "A partir de R$ 4.500 por mês",
    city: "São Paulo e remoto",
    address: "Rua Gomes de Carvalho, 1306",
    hours: "Segunda a sexta, 9h às 18h",
    phone: "(11) 3045 8120",
    lead: "Marcelo Rocha",
    role: "Sócio e estrategista",
    cta: "Pedir análise da conta",
    facts: [["Relatório", "Toda segunda feira"], ["Contrato", "Sem fidelidade longa"], ["Foco", "CAC e margem"]],
    items: [
      { group: "Planos", title: "Gestão de Mídia", price: "R$ 4.500", detail: "Mensal", desc: "Campanhas em busca e redes sociais com revisão semanal de palavras e públicos." },
      { group: "Planos", title: "Mídia + Criativos", price: "R$ 7.200", detail: "Mensal", desc: "Inclui roteiro, edição de oito peças mensais e testes contínuos." },
      { group: "Planos", title: "Operação Completa", price: "R$ 10.800", detail: "Mensal", desc: "Mídia paga, e mail marketing de retenção e otimização de página." },
      { group: "Projetos", title: "Auditoria de conta", price: "R$ 1.900", detail: "Única", desc: "Mapa de desperdício de verba e ajustes imediatos em eventos de rastreio." },
      { group: "Projetos", title: "Configuração GA4", price: "R$ 2.400", detail: "Setup", desc: "Rastreamento limpo de compras, carrinhos e receita por canal." },
      { group: "Projetos", title: "Páginas de campanha", price: "R$ 3.600", detail: "Por página", desc: "Texto direto e carregamento rápido para melhorar conversão do clique." }
    ],
    schedule: [
      ["Segunda feira", "10h00", "Resumo de verba e receita"],
      ["Quarta feira", "Ajustes", "Pausa de anúncios ruins"],
      ["Sexta feira", "Criativos", "Novas peças para a semana"],
      ["Reunião mensal", "45 minutos", "Planejamento de estoque"]
    ],
    team: [
      ["Marcelo Rocha", "Mídia paga", "Gerenciou contas de varejo e moda com verbas de R$ 20 mil a R$ 400 mil."],
      ["Juliana Costa", "Conteúdo e copy", "Cria roteiros diretos sem exagero publicitário."]
    ],
    quotes: [
      ["Pela primeira vez entendi exatamente quanto cada campanha devolveu de lucro líquido.", "Diretoria Viva", "Moda"],
      ["Cortaram metade dos anúncios sem retorno logo na primeira semana.", "Carlos Eduardo", "Loja de calçados"],
      ["Relatório curto de uma página que realmente dá tempo de ler.", "Fernanda Alves", "Cosméticos"]
    ],
    faq: [
      ["A verba de anúncio está inclusa?", "Não. O investimento vai direto nas plataformas em nome da sua empresa."],
      ["Qual o investimento mínimo recomendado?", "Para gerar dados consistentes, recomendamos a partir de R$ 6.000 mensais em mídia."],
      ["Existe multa de saída?", "Aviso prévio simples de trinta dias para encerrar o trabalho organizado."],
      ["Vocês atendem negócios locais?", "Nosso foco principal é comércio eletrônico e produtos com entrega nacional."]
    ]
  },
  {
    slug: "nuvem-erp",
    brand: "Nuvem ERP",
    mono: "NE",
    niche: "SaaS de gestão",
    cat: "Tecnologia",
    arch: "G",
    tagline: "ERP enxuto para pequenas fábricas",
    blurb: "Controle de estoque, ordem de produção e nota fiscal com quatorze dias de teste real.",
    price: "R$ 89 por usuário",
    city: "Online",
    address: "Suporte em São Paulo",
    hours: "Suporte de segunda a sexta, 8h às 19h",
    phone: "(11) 4003 8210",
    lead: "Henrique Almeida",
    role: "Produto e engenharia",
    cta: "Testar por 14 dias",
    facts: [["Teste", "14 dias sem cartão"], ["Implantação", "Em 5 dias úteis"], ["Foco", "Pequenas indústrias"]],
    items: [
      { group: "Recursos", title: "Estoque e insumos", price: "Incluso", detail: "Tempo real", desc: "Baixa automática de matéria prima por lote e alerta de ponto de compra." },
      { group: "Recursos", title: "Ordem de produção", price: "Incluso", detail: "Por etapa", desc: "Acompanha corte, montagem, acabamento e custo real de cada lote." },
      { group: "Recursos", title: "Faturamento e NF e", price: "Incluso", detail: "Fiscal", desc: "Emissão direta com envio de XML para o contador sem planilhas manuais." },
      { group: "Planos", title: "Básico", price: "R$ 89", detail: "Por usuário/mês", desc: "Até cinco usuários, estoque, pedidos e emissão fiscal completa." },
      { group: "Planos", title: "Produção", price: "R$ 129", detail: "Por usuário/mês", desc: "Inclui ficha técnica, rastreio de lote e relatório de custo." },
      { group: "Planos", title: "Migração assistida", price: "R$ 950", detail: "Opcional", desc: "Importamos sua planilha de clientes, fornecedores e produtos." }
    ],
    schedule: [
      ["Dia 1", "Cadastro", "Produtos e fichas técnicas"],
      ["Dia 3", "Fiscal", "Testes de emissão de nota"],
      ["Dia 5", "Treinamento", "Equipe operando ao vivo"],
      ["Suporte", "Chat humano", "Tempo médio de 12 min"]
    ],
    team: [
      ["Henrique Almeida", "Cofundador", "Trabalhou em fábricas de móveis e confecção antes de criar o sistema."],
      ["Paula Mendes", "Implantação", "Acompanha os primeiros dias de uso de cada cliente."]
    ],
    quotes: [
      ["Antes fechávamos o custo de produção na cabeça. Hoje sabemos a margem exata de cada lote.", "Marcenaria Prado", "Sorocaba"],
      ["Em uma semana toda a equipe do galpão já usava sem precisar de manual gigante.", "Metalúrgica Norte", "Joinville"],
      ["Quando travou uma nota na sexta, uma pessoa real resolveu no chat em dez minutos.", "Confeitaria Boa", "Curitiba"]
    ],
    faq: [
      ["Preciso instalar algum programa no computador?", "Não. Funciona direto no navegador e também em tablets no chão de fábrica."],
      ["O que o sistema não faz?", "Não inclui folha de pagamento ou contabilidade fechada; exporta os arquivos para seu contador."],
      ["Consigo cancelar quando quiser?", "Sim, sem fidelidade anual e com exportação completa dos seus dados."],
      ["Funciona com leitor de código de barras?", "Sim, compatível com leitores USB simples."]
    ]
  },
  {
    slug: "blindar",
    brand: "Blindar",
    mono: "BL",
    niche: "Segurança da informação",
    cat: "Tecnologia",
    arch: "E",
    tagline: "Consultoria de segurança para pequenas empresas",
    blurb: "Auditoria de acessos, política de backup e plano prático de resposta a incidentes.",
    price: "A partir de R$ 12.000",
    city: "Remoto",
    address: "Equipe em São Paulo e BH",
    hours: "Segunda a sexta, 9h às 19h",
    phone: "contato@blindar.demo",
    lead: "Rafael Gusmão",
    role: "Engenheiro de segurança",
    cta: "Agendar diagnóstico",
    facts: [["Auditoria", "30 dias corridos"], ["Prioridade", "MFA e backup"], ["Entrega", "Plano de ação"]],
    items: [
      { group: "Serviços", title: "Auditoria de acessos", price: "R$ 12.000", detail: "Projeto", desc: "Revisão de contas administrativas, mínimo privilégio e uso obrigatório de MFA." },
      { group: "Serviços", title: "Teste de restauração", price: "R$ 8.500", detail: "Projeto", desc: "Valida se seus backups realmente voltam em caso de falha ou ataque." },
      { group: "Serviços", title: "Plano de resposta", price: "R$ 14.000", detail: "Manual prático", desc: "Passo a passo claro para agir nas primeiras horas de um incidente." },
      { group: "Recorrente", title: "Monitoramento contínuo", price: "R$ 3.900", detail: "Mensal", desc: "Checagem mensal de vulnerabilidades e alertas de exposição." },
      { group: "Equipe", title: "Treinamento prático", price: "R$ 3.200", detail: "Workshop", desc: "Ensina a reconhecer golpes de email e proteger senhas de trabalho." },
      { group: "Compliance", title: "Adequação LGPD", price: "R$ 16.000", detail: "Projeto", desc: "Mapeamento de dados reais, retenção e políticas compreensíveis." }
    ],
    schedule: [
      ["Semana 1", "Inventário", "Contas, servidores e nuvem"],
      ["Semana 2", "Testes", "Exposição e falhas críticas"],
      ["Semana 3", "Correção", "Apoio direto ao time técnico"],
      ["Semana 4", "Relatório", "Prioridades por risco real"]
    ],
    team: [
      ["Rafael Gusmão", "Líder técnico", "Doze anos protegendo startups, clínicas e escritórios contábeis."],
      ["Beatriz Ramos", "Governança", "Traduz requisitos legais e de segurança em tarefas executáveis."]
    ],
    quotes: [
      ["Descobrimos quatro ex funcionários ainda com acesso ao drive financeiro na primeira semana.", "Escritório Mendes", "São Paulo"],
      ["O teste mostrou que nosso backup antigo não restaurava uma pasta inteira.", "Clínica Alvorada", "BH"],
      ["Relatório curto ordenado por urgência, sem 200 páginas de jargão.", "CTO Raiz", "Remoto"]
    ],
    faq: [
      ["Minha empresa é pequena. Faz sentido contratar?", "Pequenas empresas são alvos frequentes justamente por não terem controles básicos."],
      ["Vocês substituem o time de TI?", "Não, trabalhamos junto com sua equipe para corrigir os pontos de maior risco."],
      ["Precisam de senha de administrador?", "Trabalhamos em chamadas acompanhadas ou com acesso temporário auditável."],
      ["Quanto tempo leva a auditoria inicial?", "Em média trinta dias do levantamento à reunião de fechamento."]
    ]
  },
  {
    slug: "raiz-financeiro",
    brand: "Raiz Financeiro",
    mono: "RF",
    niche: "App de finanças para casais",
    cat: "Tecnologia",
    arch: "G",
    tagline: "Controle de gastos feito para duas pessoas",
    blurb: "Contas compartilhadas, orçamento mensal simples e histórico sem planilhas confusas.",
    price: "Grátis até três contas",
    city: "Online",
    address: "Web, iOS e Android",
    hours: "Sincronização automática",
    phone: "oi@raizfinanceiro.demo",
    lead: "Carla e Bruno",
    role: "Fundadores",
    cta: "Criar conta grátis",
    facts: [["Contas", "3 grátis"], ["Casal", "Acesso duplo"], ["Privacidade", "Sem venda de dados"]],
    items: [
      { group: "Recursos", title: "Orçamento da casa", price: "Grátis", detail: "Até 3 contas", desc: "Separe despesas fixas, compras da semana e lazer em categorias simples." },
      { group: "Recursos", title: "Metas em conjunto", price: "Incluso", detail: "Ilimitadas", desc: "Acompanhe reserva de emergência, viagem ou entrada de apartamento." },
      { group: "Recursos", title: "Gastos individuais", price: "Incluso", detail: "Privacidade", desc: "Cada pessoa mantém sua própria conta separada do orçamento comum." },
      { group: "Planos", title: "Plano Raiz", price: "R$ 0", detail: "Para começar", desc: "Lançamento manual, metas compartilhadas e resumo mensal." },
      { group: "Planos", title: "Plano Casal", price: "R$ 24", detail: "Por mês", desc: "Contas ilimitadas, divisão proporcional à renda e exportação CSV." },
      { group: "Planos", title: "Plano Anual", price: "R$ 216", detail: "R$ 18/mês", desc: "Todos os recursos do casal com desconto de vinte e cinco por cento." }
    ],
    schedule: [
      ["Passo 1", "Cadastro", "Crie a casa em 2 minutos"],
      ["Passo 2", "Convite", "Envie link para o par"],
      ["Passo 3", "Limites", "Defina teto por categoria"],
      ["Passo 4", "Fechamento", "Resumo todo dia 1"]
    ],
    team: [
      ["Carla Mendes", "Produto", "Desenhou o fluxo para resolver a própria divisão de contas em casa."],
      ["Bruno Oliveira", "Engenharia", "Cuida da segurança e velocidade da sincronização móvel."]
    ],
    quotes: [
      ["Acabou aquela conversa difícil todo fim de mês para saber quem pagou o mercado.", "Ana e Marcos", "Curitiba"],
      ["A divisão proporcional à renda deixou o orçamento realmente justo para nós dois.", "Fernanda e Leo", "São Paulo"],
      ["Exporto tudo para planilha quando quero e não tem propaganda de empréstimo.", "Tiago e Júlia", "Recife"]
    ],
    faq: [
      ["O aplicativo pede senha do meu banco?", "Não. Você decide entre importar extrato OFX ou registrar gastos rapidamente."],
      ["Posso cancelar a assinatura quando quiser?", "Sim, em um clique nas configurações e sem perder o histórico."],
      ["Meus dados são compartilhados com anunciantes?", "Nunca. O aplicativo é sustentado apenas pelas assinaturas pagas."],
      ["Funciona para morar junto com amigos?", "Sim, qualquer dupla ou pequena república pode usar o mesmo controle."]
    ]
  },
  {
    slug: "viva-moda",
    brand: "Viva",
    mono: "VV",
    niche: "Loja de roupas",
    cat: "Varejo",
    arch: "D",
    tagline: "Moda autoral feita em pequenos lotes",
    blurb: "Tecidos naturais, modelagem ampla e produção local em oficinas de São Paulo.",
    price: "Camisa R$ 189",
    city: "Online",
    address: "Envio para todo o Brasil",
    hours: "Troca grátis em 30 dias",
    phone: "oi@vivamoda.demo",
    lead: "Beatriz Salles",
    role: "Estilista e fundadora",
    cta: "Ver coleção",
    facts: [["Lotes", "50 peças por cor"], ["Tecido", "Algodão e linho"], ["Troca", "Grátis em 30 dias"]],
    items: [
      { group: "Camisas", title: "Camisa ampla em linho", price: "R$ 189", detail: "P ao GG", desc: "Corte reto, botões de madrepérola e tecido pré lavado que não encolhe." },
      { group: "Camisas", title: "Regata de algodão", price: "R$ 118", detail: "P ao GG", desc: "Malha encorpada que não fica transparente nem torce na lavagem." },
      { group: "Calças", title: "Calça reta de sarja", price: "R$ 268", detail: "36 ao 46", desc: "Cintura média, bolsos fundos e barra com acabamento para dobrar." },
      { group: "Calças", title: "Bermuda em linho", price: "R$ 174", detail: "P ao GG", desc: "Elástico nas costas e caimento leve para dias quentes." },
      { group: "Vestidos", title: "Vestido midi reto", price: "R$ 289", detail: "P ao GG", desc: "Alças largas e bolsos laterais invisíveis em algodão macio." },
      { group: "Tamanhos", title: "Guia de medidas", price: "Online", detail: "Em cm", desc: "Largura, comprimento e cava de cada peça medidos na mesa." }
    ],
    schedule: [
      ["Postagem", "2 dias úteis", "Despacho direto de São Paulo"],
      ["Prazo SP", "1 a 2 dias", "Entrega expressa disponível"],
      ["Primeira troca", "Sem custo", "Código reverso no email"],
      ["Lotes", "Reposição mensal", "Sem queima de coleção"]
    ],
    team: [
      ["Beatriz Salles", "Criação", "Desenha modelagens duráveis que atravessam estações."],
      ["Helena Souza", "Produção", "Acompanha cada oficina parceira no Bom Retiro."]
    ],
    quotes: [
      ["A camisa de linho chegou com as medidas exatas da tabela e costuras bem limpas.", "Sofia Andrade", "Porto Alegre"],
      ["Lavei a regata várias vezes e continua reta sem deformar a gola.", "Camila Costa", "São Paulo"],
      ["Precisei trocar de tamanho e o código chegou no mesmo dia.", "Renata Dias", "Belo Horizonte"]
    ],
    faq: [
      ["Como escolher meu tamanho?", "Compare as medidas em centímetros de uma peça sua com nossa tabela."],
      ["O linho encolhe na primeira lavagem?", "Todas as peças passam por lavagem prévia antes de ir para o estoque."],
      ["Qual a política de devolução?", "Até trinta dias corridos com estorno integral após recebimento."],
      ["Vocês têm loja física?", "Operamos online e realizamos quatro feiras presenciais por ano em São Paulo."]
    ]
  },
  {
    slug: "linha-cinco",
    brand: "Linha Cinco",
    mono: "L5",
    niche: "Loja de tênis de corrida",
    cat: "Varejo",
    arch: "D",
    tagline: "Tênis de corrida com teste de pisada na loja",
    blurb: "Curadoria de quarenta modelos selecionados por uso, amortecimento e drop real.",
    price: "A partir de R$ 349",
    city: "Pinheiros e online",
    address: "Rua Mourato Coelho, 620",
    hours: "Segunda a sábado, 10h às 20h",
    phone: "(11) 3034 8920",
    lead: "Rodrigo Faria",
    role: "Corredor e fundador",
    cta: "Agendar teste",
    facts: [["Curadoria", "40 modelos"], ["Teste", "Esteira na loja"], ["Troca", "14 dias de uso"]],
    items: [
      { group: "Diário", title: "Rodagem neutra", price: "R$ 349", detail: "Drop 8 mm", desc: "Estabilidade equilibrada para treinos de 5 km a 15 km no asfalto." },
      { group: "Diário", title: "Amortecimento alto", price: "R$ 690", detail: "Drop 6 mm", desc: "Espuma macia indicada para dias de treino regenerativo e longões." },
      { group: "Velocidade", title: "Treino de tiro", price: "R$ 790", detail: "210 g", desc: "Resposta firme na ponta do pé para ritmos fortes e provas curtas." },
      { group: "Velocidade", title: "Placa de carbono", price: "R$ 1.390", detail: "Prova", desc: "Modelo leve para quem já mantém rotina estruturada de maratona." },
      { group: "Trilha", title: "Grip para terra", price: "R$ 640", detail: "Trava 4 mm", desc: "Solado aderente e cabedal reforçado para estradas de terra e pedra." },
      { group: "Acessórios", title: "Meia sem costura", price: "R$ 58", detail: "Par", desc: "Fio respirável que evita bolhas em treinos acima de uma hora." }
    ],
    schedule: [
      ["Segunda a sexta", "10h às 20h", "Teste de pisada livre"],
      ["Sábado", "9h às 18h", "Treino longo às 7h30"],
      ["Envio online", "Todo o Brasil", "Frete grátis acima de R$ 500"],
      ["Troca", "Até 14 dias", "Inclui teste curto"]
    ],
    team: [
      ["Rodrigo Faria", "Atendimento técnico", "Oito maratonas concluídas e formação em biomecânica de corrida."],
      ["Aline Lopes", "Curadoria", "Testa cada lançamento na rua antes de entrar na prateleira."]
    ],
    quotes: [
      ["Me impediram de comprar um tênis caro que não servia para minha largura de pé.", "Paulo Henrique", "Pinheiros"],
      ["O teste na esteira mostrou a diferença de drop na prática em cinco minutos.", "Marina Rocha", "Perdizes"],
      ["Atendimento de quem realmente corre, sem empurrar produto.", "Eduardo Costa", "Butantã"]
    ],
    faq: [
      ["O teste de pisada tem custo?", "Não, é gratuito para quem visita a loja mesmo sem fechar compra na hora."],
      ["Qual a diferença de drop no tênis?", "É a diferença de altura entre calcanhar e ponta do pé, que muda o foco entre panturrilha e joelho."],
      ["Quando devo trocar meu tênis?", "Em média entre 500 e 800 quilômetros, conforme peso, solo e desgaste da espuma."],
      ["Tem tamanho maior que 44?", "Mantemos estoque do 34 ao 46 nos principais modelos diários."]
    ]
  },
  {
    slug: "serena-cosmeticos",
    brand: "Serena",
    mono: "SC",
    niche: "Cosméticos botânicos",
    cat: "Varejo",
    arch: "C",
    tagline: "Cosméticos botânicos em lotes de duzentos",
    blurb: "Sabonetes, óleos vegetais e hidratantes com lista completa de ingredientes em português.",
    price: "Sabonete R$ 34",
    city: "Online e Perdizes",
    address: "Rua Cayowaá, 712",
    hours: "Terça a sábado, 10h às 18h30",
    phone: "(11) 3675 2190",
    lead: "Clara Albuquerque",
    role: "Formuladora",
    cta: "Ver produtos",
    facts: [["Lote", "200 unidades"], ["Rótulo", "Lista transparente"], ["Refil", "Disponível na loja"]],
    items: [
      { group: "Banho", title: "Sabonete de aveia", price: "R$ 34", detail: "120 g", desc: "Feito a frio com azeite, manteiga de karité e aveia coloidal sem perfume." },
      { group: "Banho", title: "Sabonete de argila verde", price: "R$ 36", detail: "120 g", desc: "Limpeza equilibrada com óleo essencial de alecrim e hortelã." },
      { group: "Rosto", title: "Óleo facial de rosa mosqueta", price: "R$ 92", detail: "30 ml", desc: "Prensado a frio para peles secas ou sensíveis à noite." },
      { group: "Rosto", title: "Sérum hidratante", price: "R$ 86", detail: "30 ml", desc: "Toque seco com ácido hialurônico e extrato de camomila." },
      { group: "Corpo", title: "Hidratante de murumuru", price: "R$ 74", detail: "250 ml", desc: "Rápida absorção para mãos, cotovelos e pernas sem deixar filme oleoso." },
      { group: "Casa", title: "Spray de ambiente", price: "R$ 68", detail: "200 ml", desc: "Capim limão, cedro e lavanda em frasco de vidro reutilizável." }
    ],
    schedule: [
      ["Terça a sexta", "10h às 18h30", "Loja e ponto de refil"],
      ["Sábado", "10h às 16h", "Amostras abertas"],
      ["Envio", "Até 48 horas", "Caixa sem plástico"],
      ["Validade", "12 meses", "Data do lote no frasco"]
    ],
    team: [
      ["Clara Albuquerque", "Farmacêutica", "Formula cada lote respeitando estabilidade e baixa irritação."],
      ["Natália Gomes", "Produção", "Cuida de envase, rotulagem e logística de refis."]
    ],
    quotes: [
      ["O sabonete de aveia foi o único que não deixou minha pele repuxando no inverno.", "Fernanda Lima", "Perdizes"],
      ["Levar o frasco de volta para refil com desconto faz sentido de verdade.", "Juliana Ribeiro", "Pompeia"],
      ["Aroma leve de planta mesmo, sem cheiro sintético enjoativo.", "Beatriz Castro", "Pinheiros"]
    ],
    faq: [
      ["Os produtos são testados em animais?", "Não. Nenhum ingrediente ou fórmula passa por teste animal."],
      ["Como funciona o desconto de refil?", "Traga seu frasco vazio limpo na loja de Perdizes e receba 15 por cento de desconto."],
      ["Peles sensíveis podem usar?", "Sim, temos linha sem fragrância nem óleos essenciais."],
      ["Vocês enviam amostras?", "Todo pedido online acompanha uma amostra de outro item da linha."]
    ]
  },
  {
    slug: "bouquet",
    brand: "Bouquet",
    mono: "BQ",
    niche: "Florista",
    cat: "Varejo",
    arch: "H",
    tagline: "Flores de corte sazonais com entrega no dia",
    blurb: "Arranjos montados na manhã com espécies frescas como tulipa, ranúnculo e astrantia.",
    price: "Arranjo a partir de R$ 150",
    city: "Pinheiros, São Paulo",
    address: "Rua dos Pinheiros, 610",
    hours: "Segunda a sábado, 9h às 19h",
    phone: "(11) 3082 5540",
    lead: "Renata Prado",
    role: "Florista",
    cta: "Encomendar arranjo",
    facts: [["Entrega", "Mesmo dia SP"], ["Flores", "Colhidas na manhã"], ["Assinatura", "Semanal ou quinzenal"]],
    items: [
      { group: "Arranjos", title: "Buquê de estação", price: "R$ 150", detail: "Pequeno", desc: "Combinação fresca do dia embrulhada em papel kraft com cartão escrito à mão." },
      { group: "Arranjos", title: "Buquê mesa cheia", price: "R$ 240", detail: "Médio", desc: "Ideal para aniversários, agradecimento ou centro de mesa em jantar." },
      { group: "Arranjos", title: "Vaso cerâmica pronto", price: "R$ 320", detail: "Completo", desc: "Arranjo já montado em água com vaso artesanal reutilizável." },
      { group: "Assinatura", title: "Flores quinzenais", price: "R$ 280", detail: "Mensal", desc: "Duas entregas por mês para casa ou recepção de escritório." },
      { group: "Assinatura", title: "Flores semanais", price: "R$ 520", detail: "Mensal", desc: "Quatro trocas frescas por mês com retirada das flores antigas." },
      { group: "Eventos", title: "Jantar íntimo", price: "Sob consulta", detail: "Até 40 lugares", desc: "Composição baixa para não atrapalhar a conversa na mesa." }
    ],
    schedule: [
      ["Pedidos até 12h", "Entrega no dia", "Tarde em São Paulo"],
      ["Segunda a sábado", "9h às 19h", "Retirada na loja"],
      ["Terça e sexta", "Chegada de lotes", "Variedade máxima"],
      ["Cartão", "Escrito à mão", "Incluso em todo arranjo"]
    ],
    team: [
      ["Renata Prado", "Florista chefe", "Seleciona hastes direto com produtores de Holambra e Atibaia."],
      ["Gabriel Dias", "Logística", "Cuida do transporte protegido contra sol e vento."]
    ],
    quotes: [
      ["As flores duraram dez dias firmes na mesa e chegaram exatamente como pedi.", "Mariana Alves", "Pinheiros"],
      ["A assinatura quinzenal mudou o ambiente do nosso consultório.", "Clínica Serena", "Jardins"],
      ["O cartão manuscrito com letra caprichada fez toda a diferença no presente.", "Pedro Rocha", "Vila Madalena"]
    ],
    faq: [
      ["Posso escolher uma flor específica?", "Se estiver na estação e disponível na manhã, montamos com ela. Caso contrário, sugerimos equivalente."],
      ["Qual a durabilidade média?", "De sete a dez dias cortando dois centímetros da haste e trocando a água a cada dois dias."],
      ["Vocês atendem entregas aos domingos?", "Para ocasiões especiais mediante agendamento até sexta feira."],
      ["Como envio a mensagem do cartão?", "No campo de observações do pedido ou formulário abaixo."]
    ]
  },
  {
    slug: "brilho-joias",
    brand: "Brilho",
    mono: "BJ",
    niche: "Joalheria",
    cat: "Varejo",
    arch: "H",
    tagline: "Joias em ouro 18 quilates com garantia clara",
    blurb: "Desenho autoral, pedras certificadas e manutenção anual gratuita na oficina.",
    price: "Anel a partir de R$ 2.400",
    city: "Jardins, São Paulo",
    address: "Rua Oscar Freire, 1180",
    hours: "Segunda a sábado, 10h às 19h",
    phone: "(11) 3064 9120",
    lead: "Cristina Barros",
    role: "Ourives e diretora",
    cta: "Agendar atendimento",
    facts: [["Metal", "Ouro 18k certificado"], ["Garantia", "5 anos"], ["Manutenção", "Polimento anual"]],
    items: [
      { group: "Alianças", title: "Par de alianças fio", price: "R$ 4.600", detail: "Ouro 18k", desc: "Perfil anatômico, gravação interna inclusa e ajuste de numeração." },
      { group: "Alianças", title: "Solitário fino", price: "R$ 3.800", detail: "Diamante 15 pt", desc: "Cravação baixa segura para uso diário sem enroscar em tecidos." },
      { group: "Autorais", title: "Anel linha limpa", price: "R$ 2.400", detail: "Ouro amarelo", desc: "Superfície escovada à mão com espessura firme." },
      { group: "Autorais", title: "Brincos de argola", price: "R$ 2.900", detail: "Par", desc: "Fecho de clique reforçado e peso leve para o dia inteiro." },
      { group: "Sob medida", title: "Reaproveitamento de ouro", price: "Sob avaliação", detail: "Oficina", desc: "Transformamos joias de família em uma peça nova mantendo o valor sentimental." },
      { group: "Oficina", title: "Ajuste e limpeza", price: "Gratuito", detail: "Clientes", desc: "Polimento anual e conferência das garras de todas as pedras." }
    ],
    schedule: [
      ["Segunda a sexta", "10h às 19h", "Atendimento privado"],
      ["Sábado", "10h às 17h", "Com hora marcada"],
      ["Prazo sob medida", "20 dias úteis", "Da prova em cera à entrega"],
      ["Certificado", "Impresso", "Peso e origem da pedra"]
    ],
    team: [
      ["Cristina Barros", "Ourives", "Dezoito anos desenhando e executando joalheria fina em bancada própria."],
      ["Roberto Lima", "Cravador", "Especialista em fixação de pedras naturais e acabamento manual."]
    ],
    quotes: [
      ["Trouxe uma aliança antiga da minha avó e criaram duas peças novas com acabamento impecável.", "Fernanda Prado", "Jardins"],
      ["O atendimento explica gramatura e qualidade da pedra sem pressionar a compra.", "Lucas e Sofia", "Pinheiros"],
      ["Voltei após um ano para polir as alianças e saiu tudo como novo sem cobrança.", "André Costa", "Moema"]
    ],
    faq: [
      ["Como confirmar o tamanho do anel?", "Enviamos medidor físico sem custo ou fazemos a medida na hora na loja."],
      ["É possível escolher ouro branco ou rosé?", "Sim, todas as peças são produzidas nas três ligas de ouro 18k."],
      ["Aceitam troca de aliança após o casamento?", "Ajustamos até duas numerações sem cobrança no primeiro ano."],
      ["Os diamantes têm origem verificada?", "Sim, trabalhamos apenas com fornecedores certificados e nota fiscal."]
    ]
  },
  {
    slug: "madeira-viva",
    brand: "Madeira Viva",
    mono: "MV",
    niche: "Marcenaria sob medida",
    cat: "Construção",
    arch: "C",
    tagline: "Móveis sob medida em madeira maciça",
    blurb: "Desenho técnico, fabricação em oficina própria e instalação pela mesma equipe.",
    price: "Móvel a partir de R$ 2.800",
    city: "Santo Amaro, São Paulo",
    address: "Rua Castro Verde, 310",
    hours: "Segunda a sexta, 8h às 17h30",
    phone: "(11) 5681 4412",
    lead: "Sérgio Mendes",
    role: "Marceneiro mestre",
    cta: "Solicitar orçamento",
    facts: [["Madeira", "Jequitibá e freijó"], ["Prazo", "35 a 45 dias"], ["Ferragens", "Amortecedor incluso"]],
    items: [
      { group: "Móveis", title: "Estante de piso ao teto", price: "R$ 6.800", detail: "A partir de", desc: "Prateleiras estruturadas sem empenamento e passagem oculta de fios." },
      { group: "Móveis", title: "Mesa de jantar 8 lugares", price: "R$ 5.400", detail: "2,40 x 1,00 m", desc: "Tampo maciço com encaixe de espiga e acabamento em óleo natural." },
      { group: "Móveis", title: "Aparador baixo", price: "R$ 2.800", detail: "1,60 m", desc: "Portas ripadas ou lisas com corrediças invisíveis." },
      { group: "Ambientes", title: "Cozinha completa", price: "Sob planta", detail: "Itemizado", desc: "Compensado naval nas áreas úmidas e frentes em freijó selecionado." },
      { group: "Ambientes", title: "Escrivaninha sob medida", price: "R$ 3.100", detail: "Com calha", desc: "Canaleta traseira de energia e gavetas com fechamento suave." },
      { group: "Manutenção", title: "Restauro de tampo", price: "R$ 850", detail: "No local", desc: "Lixamento fino e nova camada de proteção fosca." }
    ],
    schedule: [
      ["Orçamento", "5 dias úteis", "Baseado em foto ou planta"],
      ["Medição final", "Após aprovação", "Fio a fio na parede"],
      ["Produção", "35 a 45 dias", "Envio de fotos do progresso"],
      ["Instalação", "1 a 2 dias", "Equipe própria limpa"]
    ],
    team: [
      ["Sérgio Mendes", "Marcenaria", "Vinte e dois anos trabalhando com madeiras certificadas e encaixes tradicionais."],
      ["Bruno Mendes", "Projeto técnico", "Desenha cada peça em corte antes de entrar na serra."]
    ],
    quotes: [
      ["A estante encaixou no milímetro mesmo com a parede antiga levemente fora de esquadro.", "Marina Tavares", "Arquiteta"],
      ["A mesa de jantar virou o ponto central da casa e não risca com qualquer copo.", "Paulo e Júlia", "Santo Amaro"],
      ["Entregaram no dia exato prometido e deixaram a sala limpa ao sair.", "Roberto Lima", "Brooklin"]
    ],
    faq: [
      ["A madeira é certificada?", "Sim, toda peça sai com nota de madeira manejada de origem legal."],
      ["Qual a diferença para móveis de MDF simples?", "A madeira maciça pode ser lixada, restaurada e atravessa décadas sem esfarelar."],
      ["Vocês atendem projetos de arquitetos?", "Sim, cerca de metade da oficina produz projetos assinados por escritórios."],
      ["Como faço para pedir orçamento?", "Envie medidas aproximadas e foto do ambiente pelo formulário abaixo."]
    ]
  },
  {
    slug: "estudio-pedra",
    brand: "Estúdio Pedra",
    mono: "EP",
    niche: "Arquitetura e interiores",
    cat: "Construção",
    arch: "A",
    tagline: "Interiores residenciais e corporativos com método",
    blurb: "Escopo escrito, fases definidas, entregáveis claros e honorários sem surpresas.",
    price: "Projeto a partir de R$ 9.000",
    city: "São Paulo",
    address: "Rua Haddock Lobo, 840",
    hours: "Segunda a sexta, 9h às 18h",
    phone: "(11) 3063 2210",
    lead: "Felipe e Helena",
    role: "Arquitetos sócios",
    cta: "Agendar reunião",
    facts: [["Fases", "4 entregáveis"], ["Prazo", "60 dias úteis"], ["Escopo", "Residencial e loja"]],
    items: [
      { group: "Residencial", title: "Projeto de interiores", price: "R$ 9.000", detail: "A partir de", desc: "Layout, iluminação, revestimentos, marcenaria e lista de compras." },
      { group: "Residencial", title: "Reforma integral", price: "R$ 15.000", detail: "A partir de", desc: "Projeto executivo completo para demolir, construir e entregar mobiliado." },
      { group: "Corporativo", title: "Escritório até 120 m2", price: "R$ 14.000", detail: "Projeto", desc: "Acústica de salas, ergonomia, iluminação de tela e recepção." },
      { group: "Corporativo", title: "Loja e café", price: "R$ 16.500", detail: "Projeto", desc: "Fluxo de atendimento, balcão técnico e identidade espacial." },
      { group: "Obra", title: "Gestão semanal", price: "R$ 3.200", detail: "Mensal", desc: "Conferência de prumo, elétrica, pintura e compras." },
      { group: "Consultoria", title: "Estudo de viabilidade", price: "R$ 1.500", detail: "Única", desc: "Ideal antes de assinar aluguel comercial ou comprar imóvel antigo." }
    ],
    schedule: [
      ["Semana 1 a 2", "Conceito", "Necessidades e planta"],
      ["Semana 3 a 5", "Detalhamento", "Pranchas executivas"],
      ["Semana 6 a 8", "Cotações", "Equalização de propostas"],
      ["Obra", "Cronograma", "Reunião toda sexta"]
    ],
    team: [
      ["Felipe Araújo", "Arquitetura", "Foco em layout comercial, acústica e detalhamento construtivo."],
      ["Helena Lopes", "Interiores", "Especialista em iluminação residencial e pedras naturais."]
    ],
    quotes: [
      ["A loja abriu no prazo certo porque nenhum detalhe de balcão ficou para improvisar na obra.", "Ponto Três", "Pinheiros"],
      ["Todas as cotações vieram comparadas lado a lado e economizamos na compra de pisos.", "Marcos e Bia", "Moema"],
      ["Equipe técnica séria, fácil de falar e muito organizada nas entregas.", "Almeida Advogados", "Paulista"]
    ],
    faq: [
      ["Qual a diferença entre estudo e projeto executivo?", "O estudo define a ideia e o layout. O executivo traz todas as medidas para o pedreiro e marceneiro executarem sem erro."],
      ["Vocês cobram comissão de loja?", "Não. Trabalhamos exclusivamente com honorários contratados de forma transparente."],
      ["Fazem aprovação em condomínio?", "Sim, fornecemos ART ou RRT e caderno exigido pela administração."],
      ["Atendem projetos fora da capital?", "Sim, com visitas combinadas ou gestão online com obra local."]
    ]
  },
  {
    slug: "alto-reformas",
    brand: "Alto",
    mono: "AR",
    niche: "Construção e reformas",
    cat: "Construção",
    arch: "E",
    tagline: "Reforma com orçamento itemizado e data de início",
    blurb: "Cada serviço listado por unidade, cronograma semanal entregue e canteiro limpo.",
    price: "Visita técnica grátis",
    city: "São Paulo",
    address: "Rua Teodoro Sampaio, 2140",
    hours: "Segunda a sexta, 8h às 18h",
    phone: "(11) 3034 9901",
    lead: "Eng. Marcos Souza",
    role: "Engenheiro civil CREA SP",
    cta: "Agendar visita grátis",
    facts: [["Início", "15 dias úteis"], ["Orçamento", "Por item"], ["Garantia", "5 anos estrutural"]],
    items: [
      { group: "Serviços", title: "Visita técnica e medição", price: "Grátis", detail: "São Paulo", desc: "Levantamento de medidas e escuta do objetivo antes de montar proposta." },
      { group: "Serviços", title: "Reforma de banheiro", price: "R$ 12.500", detail: "Mão de obra", desc: "Demolição, impermeabilização, hidráulica, revestimento e louças." },
      { group: "Serviços", title: "Reforma de cozinha", price: "R$ 16.000", detail: "Mão de obra", desc: "Pontos de gás e elétrica, nivelamento de piso e assentamento." },
      { group: "Serviços", title: "Elétrica completa", price: "R$ 7.800", detail: "Até 80 m2", desc: "Quadro novo, aterramento, disjuntores identificados e circuitos separados." },
      { group: "Serviços", title: "Pintura interna", price: "R$ 4.900", detail: "Até 80 m2", desc: "Proteção total de piso, correção de massa e duas demãos limpas." },
      { group: "Comercial", title: "Adequação de sala", price: "Sob planta", detail: "Rápida", desc: "Divisórias em drywall, forro, iluminação e pintura fora do horário." }
    ],
    schedule: [
      ["Dia 1", "Visita", "Escopo e prioridades"],
      ["Dia 5", "Proposta", "Planilha itemizada"],
      ["Dia 15 útil", "Início", "Canteiro protegido"],
      ["Toda sexta", "Boletim", "Fotos e avanço real"]
    ],
    team: [
      ["Marcos Souza", "Engenheiro civil", "Quinze anos executando reformas residenciais e comerciais."],
      ["Carlos Alberto", "Mestre de obras", "Coordena equipes próprias de hidráulica, elétrica e acabamento."]
    ],
    quotes: [
      ["Não houve nenhum aditivo surpresa no meio da obra porque o escopo já nasceu claro.", "Juliana Alves", "Vila Mariana"],
      ["O boletim de sexta com fotos me permitiu acompanhar a reforma mesmo viajando.", "Rodrigo Dias", "Moema"],
      ["Entregaram o apartamento três dias antes do prazo e limpo para mudança.", "Camila Prado", "Pinheiros"]
    ],
    faq: [
      ["O orçamento inclui materiais de acabamento?", "Mão de obra e materiais brutos vão separados dos acabamentos escolhidos pelo cliente."],
      ["A equipe tem registro e seguro?", "Sim, todos os profissionais seguem normas de condomínio e seguro de responsabilidade."],
      ["Vocês emitem ART para o síndico?", "Sim, toda obra sai com ART assinada pelo engenheiro responsável."],
      ["Como funciona o pagamento?", "Parcelas vinculadas à conclusão real de cada etapa medida."]
    ]
  },
  {
    slug: "saraiva-prado",
    brand: "Saraiva & Prado",
    mono: "SP",
    niche: "Advocacia",
    cat: "Serviços",
    arch: "C",
    tagline: "Advocacia trabalhista com análise clara de riscos",
    blurb: "Consulta inicial com leitura de documentos, estimativa realista e honorários em contrato.",
    price: "Consulta R$ 300",
    city: "Centro, São Paulo",
    address: "Praça da Sé, 240, 11º andar",
    hours: "Segunda a sexta, 9h às 18h",
    phone: "(11) 3104 7720",
    lead: "Dra. Cláudia Saraiva",
    role: "Advogada OAB SP",
    cta: "Agendar consulta",
    facts: [["Atuação", "Trabalhista"], ["Honorários", "Claros em contrato"], ["Atendimento", "Presencial ou vídeo"]],
    items: [
      { group: "Pessoas", title: "Consulta de revisão", price: "R$ 300", detail: "50 min", desc: "Análise de rescisão, férias, horas extras e documentos de vínculo." },
      { group: "Pessoas", title: "Acidente de trabalho", price: "Sob análise", detail: "Individual", desc: "Orientação sobre estabilidade, afastamento previdenciário e direitos." },
      { group: "Pessoas", title: "Reconhecimento de vínculo", price: "Sob análise", detail: "Individual", desc: "Avaliação técnica de provas antes de recomendar qualquer medida judicial." },
      { group: "Empresas", title: "Parecer preventivo", price: "R$ 1.800", detail: "Escrito", desc: "Revisão de contratos, expediente e rotinas para evitar passivos." },
      { group: "Empresas", title: "Assessoria mensal", price: "R$ 2.900", detail: "PME", desc: "Consultas rápidas para RH e acompanhamento de negociações." },
      { group: "Empresas", title: "Defesa trabalhista", price: "Sob consulta", detail: "Processo", desc: "Atuação em todas as instâncias com relatórios objetivos." }
    ],
    schedule: [
      ["Segunda a sexta", "9h às 18h", "Consultas agendadas"],
      ["Documentos", "Envio prévio", "Leitura antes da conversa"],
      ["Atualizações", "Mensal", "Andamento sem jargão"],
      ["Sigilo", "Absoluto", "Atendimento privado"]
    ],
    team: [
      ["Cláudia Saraiva", "Sócia", "Dezessete anos atuando em direito individual e coletivo do trabalho."],
      ["Henrique Prado", "Sócio", "Foco em consultoria preventiva e audiências trabalhistas."]
    ],
    quotes: [
      ["Me falaram claramente quando um pedido não tinha chance de ganho em vez de prometer milagre.", "Eduardo Almeida", "São Paulo"],
      ["Recebia atualização mensal escrita em português simples.", "Patrícia Gomes", "Santo André"],
      ["Revisaram todos os nossos contratos de prestação em uma semana.", "Empresa Kairós", "Centro"]
    ],
    faq: [
      ["Vocês garantem vitória no processo?", "Não. A advocacia séria avalia provas, riscos e alternativas antes de decidir o melhor caminho."],
      ["O valor da consulta é abatido se fechar contrato?", "Sim, quando o atendimento evolui para representação formal."],
      ["Atendem clientes de outras cidades?", "Sim, quase todos os processos tramitam digitalmente com audiências por vídeo."],
      ["Quais documentos devo separar?", "Carteira de trabalho, holerites recentes e termo de rescisão se já houver desligamento."]
    ]
  },
  {
    slug: "casa-vento",
    brand: "Casa Vento",
    mono: "CV",
    niche: "Pousada",
    cat: "Turismo",
    arch: "H",
    tagline: "Seis suítes a quatro minutos a pé da praia",
    blurb: "Pousada tocada pelos próprios donos, café da manhã caseiro às sete e silêncio à noite.",
    price: "Diária a partir de R$ 520",
    city: "Praia do Rosa, Santa Catarina",
    address: "Caminho do Rei, 145",
    hours: "Recepção das 7h às 22h",
    phone: "(48) 3355 8810",
    lead: "Inês e Marcos",
    role: "Proprietários",
    cta: "Consultar datas",
    facts: [["Suítes", "6 independentes"], ["Praia", "400 metros"], ["Café", "Incluso das 7h às 10h"]],
    items: [
      { group: "Suítes", title: "Suíte Jardim", price: "R$ 520", detail: "Casal", desc: "Térrea com rede na varanda, ar condicionado, cama queen e ducha quente." },
      { group: "Suítes", title: "Suíte Varanda Alta", price: "R$ 640", detail: "Casal", desc: "Piso superior com vista para a mata nativa e mesa para café." },
      { group: "Suítes", title: "Casa da Família", price: "R$ 890", detail: "Até 4 pessoas", desc: "Dois ambientes, pequena cozinha equipada e entrada independente." },
      { group: "Incluso", title: "Café da manhã", price: "Incluso", detail: "7h às 10h", desc: "Pão assado na casa, frutas locais, ovos caipiras e café coado." },
      { group: "Incluso", title: "Kit de praia", price: "Incluso", detail: "Por suíte", desc: "Cadeiras leves, guarda sol e toalhas grandes trocadas diariamente." },
      { group: "Dicas", title: "Empréstimo de prancha", price: "Gratuito", detail: "Hóspedes", desc: "Duas pranchas para iniciantes e mapa das trilhas menos cheias." }
    ],
    schedule: [
      ["Check in", "14h00", "Malas podem chegar antes"],
      ["Check out", "12h00", "Ducha externa após praia"],
      ["Café da manhã", "7h às 10h", "Sem pressa no terraço"],
      ["Baixa temporada", "Maio a setembro", "Valores reduzidos"]
    ],
    team: [
      ["Inês Rocha", "Cozinha e hospedagem", "Prepara bolos, pães e o roteiro de praias da região."],
      ["Marcos Rocha", "Manutenção e trilhas", "Acompanha previsões de vento e condições de estrada."]
    ],
    quotes: [
      ["Ficamos longe do barulho do centrinho e íamos andando para a praia de chinelo.", "Ana e Diego", "Curitiba"],
      ["O pão de milho quente no café da manhã vale a viagem inteira.", "Mariana Dias", "Porto Alegre"],
      ["Wi fi funcionou bem para trabalhar dois dias antes do feriado.", "Rafael Costa", "São Paulo"]
    ],
    faq: [
      ["Vocês aceitam animais?", "Sim, recebemos cães de pequeno porte nas suítes térreas mediante aviso prévio."],
      ["Tem estacionamento dentro da pousada?", "Sim, uma vaga coberta por suíte sem custo adicional."],
      ["Qual a política de cancelamento?", "Cancelamento gratuito até quatorze dias antes da data de chegada."],
      ["A estrada de acesso é boa?", "Sim, apenas os últimos 200 metros são em chão batido bem conservado."]
    ]
  }
];
