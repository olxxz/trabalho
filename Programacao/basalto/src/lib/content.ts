// Fictional company. All names, numbers and projects are mock content.

export const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}`;

export const IMAGES = {
  hero: unsplash("1429497419816-9ca5cfb4571a"),
  zoom: unsplash("1600585154340-be6161a56a0c"),
  residencial: unsplash("1600607687939-ce8a6c25118c"),
  retrofit: unsplash("1517581177682-a085bb7ffb15"),
};

export const PROJECTS = [
  {
    name: "Residência Alto da Serra",
    place: "Nova Lima, MG",
    year: "2025",
    type: "Residencial",
    image: unsplash("1600566753190-17f0baa2a6c3"),
  },
  {
    name: "Centro Cultural Margem",
    place: "Porto Alegre, RS",
    year: "2024",
    type: "Institucional",
    image: unsplash("1487958449943-2429e8be8625"),
  },
  {
    name: "Torre Paulista 1800",
    place: "São Paulo, SP",
    year: "2024",
    type: "Corporativo",
    image: unsplash("1511818966892-d7d671e672a2"),
  },
  {
    name: "Sede Grupo Ferraz",
    place: "Curitiba, PR",
    year: "2023",
    type: "Retrofit",
    image: unsplash("1497366216548-37526070297c"),
  },
  {
    name: "Edifício Jacarandá",
    place: "Campinas, SP",
    year: "2023",
    type: "Multifamiliar",
    image: unsplash("1574362848149-11496d93a7c7"),
  },
  {
    name: "Complexo Atlântico",
    place: "Recife, PE",
    year: "2022",
    type: "Corporativo",
    image: unsplash("1486406146926-c627a92ad1ab"),
  },
];

export const STEPS = [
  {
    title: "Estudo de viabilidade",
    body: "Antes de qualquer desenho, analisamos terreno, legislação e custo real. Você decide com números na mesa, não com estimativas otimistas.",
    image: unsplash("1503387762-592deb58ef4e"),
  },
  {
    title: "Projeto executivo",
    body: "Arquitetura, estrutura e instalações compatibilizadas em BIM. Os conflitos aparecem na tela, onde corrigir custa pouco.",
    image: unsplash("1541888946425-d81bb19240f5"),
  },
  {
    title: "Obra",
    body: "Equipe própria, canteiro organizado e relatório semanal com fotos, cronograma e medição. Sem surpresas no fim do mês.",
    image: unsplash("1504307651254-35680f356dfd"),
  },
  {
    title: "Entrega e pós-obra",
    body: "Vistoria conjunta, manual do proprietário e cinco anos de assistência técnica com atendimento em até 48 horas.",
    image: unsplash("1600607687939-ce8a6c25118c"),
  },
];

export const STATS = [
  { value: 312, decimals: 0, suffix: "", label: "obras entregues" },
  { value: 1.8, decimals: 1, suffix: " mi", label: "m² construídos" },
  { value: 27, decimals: 0, suffix: "", label: "anos de operação" },
  { value: 94.6, decimals: 1, suffix: "%", label: "das obras entregues no prazo" },
];
