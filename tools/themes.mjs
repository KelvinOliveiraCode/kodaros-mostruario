// Motor de identidades unicas para os 100 subsites do mostruario Kodaros.
// Cada negocio recebe:
//  - paleta propria (clara ou escura, hex unicos sem repeticao)
//  - par tipografico proprio (20 combinacoes Google Fonts)
//  - linguagem visual propria (8 estilos: editorial, capsule, brutalist, swiss, organic, gallery, atelier, modular)
//  - fotografia editorial semanticamente coerente com o nicho real
//  - ordem de secoes e titulos adaptados a funcao real do negocio

export const FONT_PAIRINGS = [
  { display: "Fraunces", body: "Plus Jakarta Sans", mono: "IBM Plex Mono", dW: "600;700", bW: "400;500;600;700", mW: "400;500;600" },
  { display: "Playfair Display", body: "Inter", mono: "Space Mono", dW: "600;700", bW: "400;500;600;700", mW: "400;700" },
  { display: "DM Serif Display", body: "DM Sans", mono: "DM Mono", dW: "400", bW: "400;500;600;700", mW: "400;500" },
  { display: "Cormorant Garamond", body: "Work Sans", mono: "JetBrains Mono", dW: "600;700", bW: "400;500;600;700", mW: "400;500;600" },
  { display: "Space Grotesk", body: "Inter", mono: "Space Mono", dW: "500;600;700", bW: "400;500;600;700", mW: "400;700" },
  { display: "Bricolage Grotesque", body: "DM Sans", mono: "Azeret Mono", dW: "600;700", bW: "400;500;600;700", mW: "400;500;600" },
  { display: "Syne", body: "Manrope", mono: "IBM Plex Mono", dW: "600;700", bW: "400;500;600;700", mW: "400;500;600" },
  { display: "Newsreader", body: "Figtree", mono: "JetBrains Mono", dW: "500;600;700", bW: "400;500;600;700", mW: "400;500;600" },
  { display: "Lora", body: "Source Sans 3", mono: "IBM Plex Mono", dW: "600;700", bW: "400;500;600;700", mW: "400;500;600" },
  { display: "Libre Baskerville", body: "Public Sans", mono: "DM Mono", dW: "400;700", bW: "400;500;600;700", mW: "400;500" },
  { display: "Outfit", body: "Plus Jakarta Sans", mono: "Space Mono", dW: "500;600;700", bW: "400;500;600;700", mW: "400;700" },
  { display: "Sora", body: "Inter", mono: "Azeret Mono", dW: "600;700", bW: "400;500;600;700", mW: "400;500;600" },
  { display: "Archivo", body: "Albert Sans", mono: "JetBrains Mono", dW: "600;700", bW: "400;500;600;700", mW: "400;500;600" },
  { display: "Epilogue", body: "Work Sans", mono: "IBM Plex Mono", dW: "600;700", bW: "400;500;600;700", mW: "400;500;600" },
  { display: "Red Hat Display", body: "Manrope", mono: "DM Mono", dW: "600;700", bW: "400;500;600;700", mW: "400;500" },
  { display: "Schibsted Grotesk", body: "Figtree", mono: "Space Mono", dW: "600;700", bW: "400;500;600;700", mW: "400;700" },
  { display: "Merriweather", body: "Nunito Sans", mono: "IBM Plex Mono", dW: "400;700", bW: "400;500;600;700", mW: "400;500;600" },
  { display: "Crimson Pro", body: "DM Sans", mono: "JetBrains Mono", dW: "600;700", bW: "400;500;600;700", mW: "400;500;600" },
  { display: "Rubik", body: "Plus Jakarta Sans", mono: "Azeret Mono", dW: "500;600;700", bW: "400;500;600;700", mW: "400;500;600" },
  { display: "Bodoni Moda", body: "Outfit", mono: "DM Mono", dW: "600;700", bW: "400;500;600;700", mW: "400;500" }
];

export const STYLES = [
  "editorial",
  "capsule",
  "brutalist",
  "swiss",
  "organic",
  "gallery",
  "atelier",
  "modular"
];

// Estrutura e nomenclatura reais segundo o nicho/funcao de cada negocio
export const NICHE_BLUEPRINTS = {
  "Alimentação": {
    order: ["catalog", "schedule", "quotes", "team", "faq", "contact"],
    nav: { catalog: "Cardápio", schedule: "Horários", team: "Cozinha", faq: "Dúvidas" },
    catalog: { eye: "Cardápio", title: "Pratos, bebidas e valores da casa" },
    schedule: { eye: "Abertura", title: "Horários de salão e retirada" },
    team: { eye: "Cozinha", title: "Quem assina o preparo diário" },
    quotes: { eye: "Clientes", title: "Quem já sentou à mesa" },
    faq: { eye: "Informações", title: "Reservas, alergênicos e entrega" }
  },
  "Saúde": {
    order: ["team", "catalog", "faq", "schedule", "quotes", "contact"],
    nav: { catalog: "Especialidades", schedule: "Agenda", team: "Corpo clínico", faq: "Dúvidas" },
    catalog: { eye: "Especialidades", title: "Consultas, exames e valores" },
    schedule: { eye: "Agenda clínica", title: "Dias de atendimento e retorno" },
    team: { eye: "Corpo clínico", title: "Profissionais responsáveis pelo cuidado" },
    quotes: { eye: "Pacientes", title: "Relatos de acompanhamento" },
    faq: { eye: "Antes da consulta", title: "Convênios, preparo e reembolso" }
  },
  "Beleza": {
    order: ["catalog", "quotes", "team", "schedule", "faq", "contact"],
    nav: { catalog: "Serviços", schedule: "Horários", team: "Equipe", faq: "Cuidados" },
    catalog: { eye: "Procedimentos", title: "Serviços, tempo e tabela clara" },
    schedule: { eye: "Atendimento", title: "Dias, encaixes e duração" },
    team: { eye: "Especialistas", title: "Quem atende na cadeira" },
    quotes: { eye: "Avaliações", title: "Resultados percebidos na rotina" },
    faq: { eye: "Cuidados", title: "Manutenção, reagendamento e produtos" }
  },
  "Fitness": {
    order: ["schedule", "catalog", "team", "quotes", "faq", "contact"],
    nav: { catalog: "Planos", schedule: "Grade", team: "Treinadores", faq: "Dúvidas" },
    catalog: { eye: "Planos e aulas", title: "Formatos e mensalidades abertas" },
    schedule: { eye: "Grade horária", title: "Turmas da semana e frequência" },
    team: { eye: "Equipe técnica", title: "Treinadores que acompanham o treino" },
    quotes: { eye: "Alunos", title: "Evolução com consistência" },
    faq: { eye: "Perguntas", title: "Nível inicial, avaliação e reposição" }
  },
  "Pets": {
    order: ["catalog", "schedule", "team", "faq", "quotes", "contact"],
    nav: { catalog: "Cuidados", schedule: "Horários", team: "Equipe", faq: "Tutores" },
    catalog: { eye: "Cuidados", title: "Consultas, banho e acompanhamento" },
    schedule: { eye: "Rotina", title: "Janelas de atendimento e plantão" },
    team: { eye: "Equipe pet", title: "Profissionais que recebem seu animal" },
    quotes: { eye: "Tutores", title: "Experiência de famílias atendidas" },
    faq: { eye: "Guia do tutor", title: "Vacinas, transporte e adaptação" }
  },
  "Educação": {
    order: ["catalog", "schedule", "team", "quotes", "faq", "contact"],
    nav: { catalog: "Cursos", schedule: "Calendário", team: "Docentes", faq: "Dúvidas" },
    catalog: { eye: "Programas", title: "Turmas, conteúdo e investimento" },
    schedule: { eye: "Calendário", title: "Turnos, encontros e ritmo" },
    team: { eye: "Docentes", title: "Professores e mentores da casa" },
    quotes: { eye: "Ex-alunos", title: "Quem concluiu o programa" },
    faq: { eye: "Matrícula", title: "Material, reposição e certificação" }
  },
  "Portfólio": {
    order: ["catalog", "team", "quotes", "schedule", "faq", "contact"],
    nav: { catalog: "Projetos", schedule: "Processo", team: "Estúdio", faq: "Dúvidas" },
    catalog: { eye: "Trabalhos e formatos", title: "Escopos recorrentes e entregas" },
    schedule: { eye: "Fluxo de projeto", title: "Etapas, revisão e prazo médio" },
    team: { eye: "Estúdio", title: "Quem lidera criação e entrega" },
    quotes: { eye: "Clientes", title: "Avaliação de projetos concluídos" },
    faq: { eye: "Contratação", title: "Direitos de uso, prazo e pagamento" }
  },
  "Tecnologia": {
    order: ["catalog", "schedule", "faq", "team", "quotes", "contact"],
    nav: { catalog: "Planos", schedule: "Implantação", team: "Equipe", faq: "Técnico" },
    catalog: { eye: "Recursos e planos", title: "Módulos, licenças e faixa de preço" },
    schedule: { eye: "Implantação e SLA", title: "Prazos de setup e suporte ativo" },
    team: { eye: "Produto e engenharia", title: "Quem sustenta a operação" },
    quotes: { eye: "Empresas", title: "Resultados em uso diário" },
    faq: { eye: "Dúvidas técnicas", title: "Integração, segurança e migração" }
  },
  "Serviços": {
    order: ["catalog", "schedule", "team", "faq", "quotes", "contact"],
    nav: { catalog: "Escopos", schedule: "Etapas", team: "Sócios", faq: "Dúvidas" },
    catalog: { eye: "Escopo de atuação", title: "Frentes atendidas e honorários" },
    schedule: { eye: "Como funciona", title: "Etapas e prazos de resposta" },
    team: { eye: "Liderança", title: "Sócios e responsáveis diretos" },
    quotes: { eye: "Clientes", title: "Parcerias construídas com método" },
    faq: { eye: "Perguntas", title: "Contrato, documentos e atendimento" }
  },
  "Varejo": {
    order: ["catalog", "quotes", "schedule", "team", "faq", "contact"],
    nav: { catalog: "Coleção", schedule: "Loja", team: "Curadoria", faq: "Trocas" },
    catalog: { eye: "Coleção", title: "Peças selecionadas e valores" },
    schedule: { eye: "Loja e envios", title: "Retirada, entrega e funcionamento" },
    team: { eye: "Curadoria", title: "Quem escolhe cada item da prateleira" },
    quotes: { eye: "Clientes", title: "Relatos de quem comprou" },
    faq: { eye: "Trocas e envios", title: "Garantia, embalagem e prazo" }
  },
  "Construção": {
    order: ["catalog", "schedule", "team", "quotes", "faq", "contact"],
    nav: { catalog: "Soluções", schedule: "Etapas", team: "Técnica", faq: "Dúvidas" },
    catalog: { eye: "Escopo técnico", title: "Tipos de obra, projeto e valores" },
    schedule: { eye: "Cronograma", title: "Fases de levantamento e entrega" },
    team: { eye: "Equipe técnica", title: "Engenheiros, arquitetos e mestres" },
    quotes: { eye: "Obras entregues", title: "Relatos de proprietários e parceiros" },
    faq: { eye: "Orçamento", title: "Materiais, prazo e acompanhamento" }
  },
  "Turismo": {
    order: ["catalog", "schedule", "quotes", "faq", "team", "contact"],
    nav: { catalog: "Roteiros", schedule: "Saídas", team: "Anfitriões", faq: "Dúvidas" },
    catalog: { eye: "Acomodações e passeios", title: "Experiências disponíveis e diárias" },
    schedule: { eye: "Horários e saídas", title: "Check-in, passeios e temporada" },
    team: { eye: "Anfitriões", title: "Quem recebe e conduz sua estadia" },
    quotes: { eye: "Hóspedes", title: "Histórias de quem viajou conosco" },
    faq: { eye: "Planejamento", title: "Cancelamento, clima e acesso" }
  },
  "Automotivo": {
    order: ["catalog", "schedule", "team", "faq", "quotes", "contact"],
    nav: { catalog: "Serviços", schedule: "Boxes", team: "Mecânica", faq: "Dúvidas" },
    catalog: { eye: "Serviços automotivos", title: "Revisão, estética e diagnósticos" },
    schedule: { eye: "Agenda de box", title: "Recebimento, diagnóstico e retirada" },
    team: { eye: "Especialistas", title: "Técnicos responsáveis pelo seu carro" },
    quotes: { eye: "Avaliações", title: "Proprietários que voltam sempre" },
    faq: { eye: "Garantia", title: "Peças, orçamento e prazo" }
  },
  "Eventos": {
    order: ["catalog", "schedule", "quotes", "team", "faq", "contact"],
    nav: { catalog: "Formatos", schedule: "Montagem", team: "Produção", faq: "Dúvidas" },
    catalog: { eye: "Formatos e estrutura", title: "Pacotes, capacidades e valores" },
    schedule: { eye: "Logística", title: "Visitas técnicas, montagem e desmontagem" },
    team: { eye: "Produção", title: "Quem coordena cada evento" },
    quotes: { eye: "Organizadores", title: "Eventos realizados sem imprevistos" },
    faq: { eye: "Reserva de data", title: "Sinal, horários e fornecedores" }
  },
  "Imóveis": {
    order: ["catalog", "schedule", "team", "faq", "quotes", "contact"],
    nav: { catalog: "Imóveis", schedule: "Visitas", team: "Corretores", faq: "Dúvidas" },
    catalog: { eye: "Carteira selecionada", title: "Unidades, áreas e faixas de valor" },
    schedule: { eye: "Atendimento", title: "Agenda de visitas e análise" },
    team: { eye: "Assessoria", title: "Corretores que conhecem cada rua" },
    quotes: { eye: "Compradores", title: "Relatos de fechamento seguro" },
    faq: { eye: "Documentação", title: "Financiamento, vistoria e taxas" }
  }
};

// Mapeamento semantico exato por slug (para que nenhuma foto fuja do nicho real!)
const SLUG_PHOTO = {
  // Beleza
  "atelie-lumina": "salon.jpg",
  "spa-betel": "clinic.jpg",
  "nail-theory": "atelier.jpg",
  "barba-de-ferro": "salon.jpg",
  "fio-de-seda": "salon.jpg",
  "studio-cacho": "salon.jpg",
  "pele-livre-estetica": "clinic.jpg",
  "botanica-cabelo": "atelier.jpg",
  // Fitness
  "studio-vivo": "gym.jpg",
  "box-forte": "gym.jpg",
  "personal-rafael": "gym.jpg",
  "nova-luz-yoga": "clinic.jpg",
  "foco-natacao": "travel.jpg",
  "pulso-corrida": "gym.jpg",
  "arte-suave-bjj": "gym.jpg",
  // Alimentação
  "casa-boa": "orange.jpg",
  "forno-lento": "pizza.jpg",
  "ponto-tres": "cafe.jpg",
  "massa-fina": "cafe.jpg",
  "aperitivo-nove": "wine.jpg",
  "brasa-livre": "burger.jpg",
  "boa-mesa": "wine.jpg",
  "cantinho-do-vinho": "wine.jpg",
  "cacau-bravo": "cafe.jpg",
  "mar-aberto": "travel.jpg",
  "sabor-do-norte": "orange.jpg",
  "gelato-rua": "gelato.jpg",
  // Saúde
  "dente-novo": "dental.jpg",
  "vitalis-clinica": "clinic.jpg",
  "serena-psicologia": "desk.jpg",
  "movimento-fisio": "gym.jpg",
  "plenitude-nutricao": "cafe.jpg",
  "olhar-claro": "clinic.jpg",
  "pele-calma": "atelier.jpg",
  "ouvir-bem": "clinic.jpg",
  "corpo-ativo-orto": "clinic.jpg",
  "sono-sereno": "green.jpg",
  // Pets
  "clinica-pata": "pets.jpg",
  "tamandua": "pets.jpg",
  "casa-do-gato": "pets.jpg",
  "passo-firme-adestra": "pets.jpg",
  // Educação
  "escola-cedro": "desk.jpg",
  "prisma-curso": "tech.jpg",
  "alvorada": "desk.jpg",
  "escola-fala": "desk.jpg",
  "notas-escola": "violet.jpg",
  "linha-certa": "desk.jpg",
  "atelie-sombra": "atelier.jpg",
  "codigo-pratico": "tech.jpg",
  "oficina-texto": "desk.jpg",
  // Portfólio
  "ana-veras": "violet.jpg",
  "bruno-lima": "desk.jpg",
  "camila-rezende": "tech.jpg",
  "estudio-norte": "wine.jpg",
  "marina-tavares": "workshop.jpg",
  "teo-martins": "teal.jpg",
  "lucas-farias-video": "auto.jpg",
  "clara-mendes-ilustra": "atelier.jpg",
  "helena-costa-ux": "tech.jpg",
  // Serviços
  "impulso-agencia": "tech.jpg",
  "saraiva-prado": "desk.jpg",
  "vereda-contabil": "desk.jpg",
  "claro-seguros": "desk.jpg",
  "norte-rh": "desk.jpg",
  "texto-exato": "desk.jpg",
  "muda-facil": "workshop.jpg",
  "limpa-brilho": "clinic.jpg",
  // Tecnologia
  "nuvem-erp": "tech.jpg",
  "blindar": "teal.jpg",
  "raiz-financeiro": "tech.jpg",
  "fluxo-pdv": "tech.jpg",
  "agenda-clinica-pro": "tech.jpg",
  "rota-log": "tech.jpg",
  "medida-analytics": "teal.jpg",
  // Varejo
  "viva-moda": "atelier.jpg",
  "linha-cinco": "gym.jpg",
  "serena-cosmeticos": "atelier.jpg",
  "bouquet": "florist.jpg",
  "brilho-joias": "jewelry.jpg",
  "papel-do-bairro": "desk.jpg",
  "som-de-vinil": "wine.jpg",
  // Construção
  "madeira-viva": "workshop.jpg",
  "estudio-pedra": "yellow.jpg",
  "alto-reformas": "workshop.jpg",
  "vidro-fino": "clinic.jpg",
  "jardim-plano": "green.jpg",
  // Turismo
  "casa-vento": "travel.jpg",
  "trilha-serra": "green.jpg",
  "rota-vinho-sul": "wine.jpg",
  "vela-solta": "travel.jpg",
  // Automotivo
  "garagem-oitenta": "auto.jpg",
  "brilho-auto": "auto.jpg",
  "eixo-certo": "auto.jpg",
  "chave-mestra-auto": "auto.jpg",
  // Eventos
  "casa-das-flores-ev": "wine.jpg",
  "som-no-salao": "violet.jpg",
  "mesa-posta-loc": "wine.jpg",
  // Imóveis
  "chave-bela": "clinic.jpg",
  "morada-curta": "travel.jpg",
  "lote-norte": "yellow.jpg"
};

const PHOTO_DEFAULT_LIGHT = new Set([
  "cafe.jpg", "clinic.jpg", "gym.jpg", "atelier.jpg", "workshop.jpg", "desk.jpg", "pets.jpg", "travel.jpg", "salon.jpg",
  "gelato.jpg", "florist.jpg", "jewelry.jpg", "dental.jpg"
]);

const LIGHT_ARCHETYPES = [
  { name: "linho", bg: "#f6f1e8", sfc: "#ede5d7", sfc2: "#e4d9c7", fg: "#231c16", muted: "#635548", line: "#d5c7b2", acc: "#b54b2c", acc2: "#2f6b55", ink: "#faf6f0" },
  { name: "porcelana", bg: "#f3f6fa", sfc: "#e8eef6", sfc2: "#dce5f1", fg: "#142033", muted: "#52627a", line: "#c8d4e5", acc: "#1f56b8", acc2: "#c26d27", ink: "#f5f8fc" },
  { name: "salvia", bg: "#f0f4f0", sfc: "#e3ebe2", sfc2: "#d5e0d4", fg: "#19261b", muted: "#4e6150", line: "#bfd0be", acc: "#2a6f4b", acc2: "#a86431", ink: "#f4f8f4" },
  { name: "areia", bg: "#f5f2e9", sfc: "#eae4d5", sfc2: "#dfd7c3", fg: "#26231a", muted: "#625c48", line: "#cfc5aa", acc: "#666b27", acc2: "#a44b2c", ink: "#faf8f2" },
  { name: "alabastro", bg: "#f9f3f3", sfc: "#f0e5e5", sfc2: "#e6d6d6", fg: "#2a1619", muted: "#6f4e53", line: "#d9c2c5", acc: "#8f2438", acc2: "#2f6b5a", ink: "#fcf6f6" },
  { name: "creme", bg: "#faf5eb", sfc: "#f1e8d6", sfc2: "#e8dcc3", fg: "#282014", muted: "#6a5a42", line: "#d8c8a9", acc: "#a86416", acc2: "#2c5f72", ink: "#fcf8f1" },
  { name: "giz", bg: "#f4f4f2", sfc: "#e9e9e5", sfc2: "#deded8", fg: "#1c1e21", muted: "#585d63", line: "#cbcdc7", acc: "#c94333", acc2: "#235c69", ink: "#fafaf8" },
  { name: "bruma", bg: "#eff5f6", sfc: "#e1ecee", sfc2: "#d3e2e5", fg: "#122428", muted: "#496369", line: "#bacfd4", acc: "#0f6e7c", acc2: "#b85d38", ink: "#f2f8f9" },
  { name: "pergaminho", bg: "#f4f0e6", sfc: "#e9e2d2", sfc2: "#ddd4be", fg: "#1c2230", muted: "#5b5d63", line: "#ccc2ac", acc: "#263f73", acc2: "#a8442a", ink: "#f8f6f0" },
  { name: "rosaseco", bg: "#f8f2f4", sfc: "#eee3e7", sfc2: "#e4d4da", fg: "#2c1922", muted: "#6e515e", line: "#d7bfc8", acc: "#7a355b", acc2: "#3b6e5c", ink: "#fbf7f9" },
  { name: "papel", bg: "#f4f3f8", sfc: "#e7e5f0", sfc2: "#dbd8e8", fg: "#1c192e", muted: "#565170", line: "#c8c3dc", acc: "#4638a6", acc2: "#a65928", ink: "#f7f6fb" },
  { name: "menta", bg: "#f1f7f5", sfc: "#e2efeb", sfc2: "#d4e5e0", fg: "#142420", muted: "#4b635d", line: "#bbd1cb", acc: "#18735b", acc2: "#b34d3d", ink: "#f5faf8" }
];

const DARK_ARCHETYPES = [
  { name: "floresta", bg: "#101a16", sfc: "#17251f", sfc2: "#1f322a", fg: "#ebf1ec", muted: "#9ab0a3", line: "#2b4238", acc: "#d8a85c", acc2: "#6ec49c", ink: "#121a16" },
  { name: "marinho", bg: "#0f1624", sfc: "#162033", sfc2: "#1e2b42", fg: "#ecf0f6", muted: "#96a6be", line: "#2b3b57", acc: "#eb785c", acc2: "#68b5e8", ink: "#101724" },
  { name: "espresso", bg: "#181310", sfc: "#231c17", sfc2: "#2f251e", fg: "#f3ece4", muted: "#b5a393", line: "#3f3228", acc: "#e09f52", acc2: "#8cb89c", ink: "#18120e" },
  { name: "vinho", bg: "#1a1014", sfc: "#26171d", sfc2: "#331f27", fg: "#f4ebee", muted: "#b89aa4", line: "#452b35", acc: "#e29886", acc2: "#d8be7d", ink: "#1b1014" },
  { name: "petroleo", bg: "#0d191e", sfc: "#14252c", sfc2: "#1c333c", fg: "#e9f2f4", muted: "#91adb5", line: "#28434e", acc: "#52c4be", acc2: "#e8b468", ink: "#0d1a1f" },
  { name: "berinjela", bg: "#16121e", sfc: "#201b2b", sfc2: "#2c243a", fg: "#f1edf6", muted: "#aca2bd", line: "#3b324d", acc: "#c792ea", acc2: "#7cc8a8", ink: "#17121f" },
  { name: "vulcao", bg: "#171514", sfc: "#221f1d", sfc2: "#2e2926", fg: "#f2eee9", muted: "#aba199", line: "#3e3733", acc: "#e07046", acc2: "#7eb0bd", ink: "#181412" },
  { name: "ardosia", bg: "#14181c", sfc: "#1d2329", sfc2: "#262f36", fg: "#edf1f4", muted: "#99a6b2", line: "#34404b", acc: "#a8cf68", acc2: "#6eb5c9", ink: "#121712" },
  { name: "musgo", bg: "#151912", sfc: "#1f241b", sfc2: "#293024", fg: "#eef2e8", muted: "#a2ad95", line: "#374030", acc: "#d9b45b", acc2: "#85bf8b", ink: "#161a12" },
  { name: "carbono", bg: "#12141a", sfc: "#1b1e26", sfc2: "#242934", fg: "#eef0f5", muted: "#99a1b3", line: "#313746", acc: "#59a8e8", acc2: "#e88b6b", ink: "#10141c" }
];

function hexToHsl(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h = 0, s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }
  return [h * 360, s * 100, l * 100];
}

function hslToHex(h, s, l) {
  h = ((h % 360) + 360) % 360;
  s = Math.max(0, Math.min(100, s)) / 100;
  l = Math.max(0, Math.min(100, l)) / 100;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color).toString(16).padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}

function shiftHex(hex, dh, ds, dl, minL = 0, maxL = 100) {
  const [h, s, l] = hexToHsl(hex);
  return hslToHex(h + dh, s + ds, Math.max(minL, Math.min(maxL, l + dl)));
}

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function buildSiteTheme(site, index) {
  const h = hashStr(site.slug);
  const srcPhoto = SLUG_PHOTO[site.slug] || "desk.jpg";
  const photoIsLight = PHOTO_DEFAULT_LIGHT.has(srcPhoto);

  // Coerencia visual: fotos claras geralmente combinam com temas claros;
  // ainda permitimos ~25% de contraste editorial proposital para riqueza no grid.
  const isLight = photoIsLight ? (h % 4 !== 0) : (h % 5 === 0);

  const archList = isLight ? LIGHT_ARCHETYPES : DARK_ARCHETYPES;
  const base = archList[(index + (h % archList.length)) % archList.length];

  // Deslocamento deterministico unico por site para 100 paletas distintas
  const dhBg = ((index * 11 + (h % 17)) % 28) - 14;
  const dlBg = isLight ? (((h >> 3) % 5) - 2) * 0.7 : (((h >> 3) % 5) - 2) * 0.75;
  const dhAcc = ((index * 23 + (h % 31)) % 56) - 28;
  const dsAcc = ((h >> 5) % 14) - 7;

  const bg = shiftHex(base.bg, dhBg, 0, dlBg, isLight ? 89 : 5, isLight ? 97 : 15);
  const sfc = shiftHex(base.sfc, dhBg, 0, dlBg, isLight ? 84 : 9, isLight ? 93 : 20);
  const sfc2 = shiftHex(base.sfc2, dhBg, 0, dlBg, isLight ? 78 : 13, isLight ? 89 : 25);
  const line = shiftHex(base.line, dhBg, 0, dlBg, isLight ? 68 : 20, isLight ? 84 : 36);
  const acc = shiftHex(base.acc, dhAcc, dsAcc, 0, isLight ? 28 : 56, isLight ? 43 : 74);
  const acc2 = shiftHex(base.acc2, -dhAcc * 0.65, dsAcc * 0.5, 0, isLight ? 28 : 55, isLight ? 43 : 74);

  const rgbMatch = bg.match(/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i);
  const r = parseInt(rgbMatch[1], 16);
  const g = parseInt(rgbMatch[2], 16);
  const b = parseInt(rgbMatch[3], 16);
  const hdr = `rgba(${r}, ${g}, ${b}, ${isLight ? "0.92" : "0.88"})`;

  const fonts = FONT_PAIRINGS[(index * 3 + (h % FONT_PAIRINGS.length)) % FONT_PAIRINGS.length];
  const style = STYLES[(index + Math.floor(h / 7)) % STYLES.length];
  const blueprint = NICHE_BLUEPRINTS[site.cat] || NICHE_BLUEPRINTS["Serviços"];

  // Enquadramento e grade sutil exclusivos para cada sites/<slug>/hero.jpg
  const cropBias = ["center", "northwest", "northeast", "southwest", "southeast", "west", "east"][(index + h) % 7];
  const flip = ((h >> 4) % 2) === 1;
  const brightness = 96 + ((h >> 6) % 9); // 96..104
  const saturation = 90 + ((h >> 8) % 22); // 90..111
  const hueShift = 96 + ((h >> 10) % 9); // 96..104

  return {
    mode: isLight ? "light" : "dark",
    style,
    blueprint,
    pal: {
      bg,
      sfc,
      sfc2,
      fg: base.fg,
      muted: base.muted,
      line,
      acc,
      acc2,
      ink: base.ink,
      hdr,
      art: sfc2
    },
    fonts,
    photo: {
      src: srcPhoto,
      cropBias,
      flip,
      brightness,
      saturation,
      hueShift
    }
  };
}

export function googleFontsUrl(fonts) {
  const f = (name, weights) => `family=${encodeURIComponent(name).replace(/%20/g, "+")}:wght@${weights}`;
  const seen = new Set();
  const parts = [];
  for (const [name, weights] of [
    [fonts.display, fonts.dW],
    [fonts.body, fonts.bW],
    [fonts.mono, fonts.mW]
  ]) {
    if (seen.has(name)) continue;
    seen.add(name);
    parts.push(f(name, weights));
  }
  return `https://fonts.googleapis.com/css2?${parts.join("&")}&display=swap`;
}
