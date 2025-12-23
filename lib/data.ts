export interface Episode {
  id: string
  title: string
  date: string
  description: string
  coverImage: string
  gallery?: string[]
}

export interface Season {
  title: string
  episodes: Episode[]
}

export const seasons: Season[] = [
  {
    title: "Temporada 1 — Como tudo começou",
    episodes: [
      {
        id: "ep1",
        title: "O Primeiro Olhar",
        date: "25/10/2025",
        description:
          "Foi num dia comum que nossos olhos se cruzaram pela primeira vez. Não sabíamos ainda, mas aquele momento mudaria tudo. O ar parecia diferente, o tempo passou devagar, e algo dentro de nós sabia que aquilo era especial.",
        coverImage: "/romantic-couple-first-meeting-sunset.jpg",
        gallery: ["/couple-smiling-at-each-other.jpg", "/romantic-sunset-moment.jpg"],
      },
      {
        id: "ep2",
        title: "O Primeiro Encontro",
        date: "28/10/2025",
        description:
          "Três dias depois, nos encontramos de novo. Conversamos por horas, rimos como crianças, e descobrimos que tínhamos muito mais em comum do que imaginávamos. Naquele dia, uma conexão profunda começou a se formar.",
        coverImage: "/couple-having-coffee-laughing-together.jpg",
        gallery: ["/couple-at-cafe-smiling.jpg"],
      },
      {
        id: "ep3",
        title: "A Primeira Aventura",
        date: "05/11/2025",
        description:
          "Decidimos fugir da rotina e fazer algo diferente. Uma viagem espontânea que nos levou a lugares incríveis e nos fez perceber que juntos, qualquer lugar se torna especial. Foi quando percebemos que isso era mais do que passageiro.",
        coverImage: "/couple-adventure-hiking-mountain.jpg",
      },
    ],
  },
  {
    title: "Temporada 2 — Momentos inesquecíveis",
    episodes: [
      {
        id: "ep4",
        title: "A Confissão",
        date: "20/11/2025",
        description:
          "Debaixo de um céu estrelado, as palavras finalmente saíram. 'Eu te amo' nunca soou tão verdadeiro. Naquele momento, o mundo parou e só existíamos nós dois, nossos corações batendo no mesmo ritmo.",
        coverImage: "/couple-under-stars-romantic-night.jpg",
        gallery: ["/starry-night-romantic-couple.jpg", "/couple-hugging-night-sky.jpg"],
      },
      {
        id: "ep5",
        title: "O Aniversário Surpresa",
        date: "15/12/2025",
        description:
          "Planejei durante semanas para fazer deste dia algo inesquecível. Ver o sorriso no teu rosto quando percebeste a surpresa valeu cada segundo de preparação. Foi um dia cheio de alegria, amor e cumplicidade.",
        coverImage: "/birthday-celebration-couple-surprise.jpg",
      },
      {
        id: "ep6",
        title: "Primeira Viagem Juntos",
        date: "28/12/2025",
        description:
          "Nossa primeira grande aventura como casal. Descobrimos novos lugares, criamos memórias incríveis e percebemos que juntos podemos enfrentar qualquer desafio. Cada momento foi mágico.",
        coverImage: "/couple-traveling-beach-sunset.jpg",
        gallery: ["/beach-romantic-couple.jpg", "/couple-exploring-city.jpg", "/couple-sunset-ocean.jpg"],
      },
    ],
  },
  {
    title: "Temporada 3 — Nossa vida juntos",
    episodes: [
      {
        id: "ep7",
        title: "Nosso Primeiro Lar",
        date: "15/01/2026",
        description:
          "Construir um lar juntos foi um dos momentos mais especiais da nossa história. Cada móvel escolhido, cada canto decorado, tudo carrega um pedaço de nós. Este é o nosso refúgio, onde criamos nossa própria felicidade.",
        coverImage: "/couple-new-home-happy-together.jpg",
      },
      {
        id: "ep8",
        title: "O Desafio Superado",
        date: "03/02/2026",
        description:
          "Nem tudo são flores, e enfrentamos nosso primeiro grande desafio. Mas em vez de nos afastar, isso nos aproximou ainda mais. Aprendemos que o amor verdadeiro se fortalece nas dificuldades.",
        coverImage: "/placeholder.svg?height=300&width=500",
      },
      {
        id: "ep9",
        title: "Celebrando Nós",
        date: "25/03/2026",
        description:
          "Comemoramos nossos meses juntos e percebemos o quanto crescemos. Cada dia ao teu lado é uma aventura nova, e mal posso esperar pelos próximos capítulos desta história que ainda estamos escrevendo.",
        coverImage: "/placeholder.svg?height=300&width=500",
        gallery: ["/placeholder.svg?height=600&width=800"],
      },
    ],
  },
]

export const photoGallery = [
  "/placeholder.svg?height=400&width=400",
  "/placeholder.svg?height=400&width=400",
  "/placeholder.svg?height=400&width=400",
  "/placeholder.svg?height=400&width=400",
  "/placeholder.svg?height=400&width=400",
  "/placeholder.svg?height=400&width=400",
  "/placeholder.svg?height=400&width=400",
  "/placeholder.svg?height=400&width=400",
]
