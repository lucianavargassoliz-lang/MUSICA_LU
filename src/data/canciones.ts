export type Cancion = {
  id: string;
  titulo: string;
  artistaSlug: string; 
  imagen: string; 
  anio: number;
  precio: number; 
  audio?: string; 
};

export const CANCIONES: Cancion[] = [
  { id: "thank-u-next", titulo: "thank u, next", artistaSlug: "ariana-grande", imagen: "/img/can1.png", anio: 2018, precio: 0},
  { id: "7-rings", titulo: "7 rings", artistaSlug: "ariana-grande", imagen: "/img/images2can.png", anio: 2019, precio: 0, audio:"ARIANA.mp4" },
  { id: "we-cant-be-friends", titulo: "we can't be friends (wait for your love)", artistaSlug: "ariana-grande", imagen: "/img/weCant.png", anio:2024, precio: 0 },

  { id: "bad-guy", titulo: "bad guy", artistaSlug: "billie-eilish", imagen: "/img/billie-eilish.jpg", anio: 2019, precio: 0 },
  { id: "wildflower", titulo: "WILDFLOWER", artistaSlug: "billie-eilish", imagen: "/img/billie.png", anio: 2024, precio: 0, audio:"BILLIE.ogg" },
  { id: "what-was-i-made-for", titulo: "What Was I Made For?", artistaSlug: "billie-eilish", imagen: "/img/222.png", anio: 2023, precio: 0 },

  { id: "livin-on-a-prayer", titulo: "Livin' on a Prayer", artistaSlug: "bon-jovi", imagen: "/img/bon-jovi.jpg", anio: 1986, precio: 0 },
  { id: "you-give-love-a-bad-name", titulo: "You Give Love a Bad Name", artistaSlug: "bon-jovi", imagen: "/img/bon-jovi.jpg", anio: 1986, precio: 0 },
  { id: "its-my-life", titulo: "It's My Life", artistaSlug: "bon-jovi", imagen: "/img/bon-jovi.jpg", anio: 2000, precio: 0, audio:"Bon Jovi - It's My Life (Official Music Video).mp3" },

  { id: "yellow", titulo: "Yellow", artistaSlug: "coldplay", imagen: "/img/coldplay.jpg", anio: 2000, precio: 0 },
  { id: "fix-you", titulo: "Fix You", artistaSlug: "coldplay", imagen: "/img/coldplay.jpg", anio: 2005, precio: 0 },
  { id: "viva-la-vida", titulo: "Viva la Vida", artistaSlug: "coldplay", imagen: "/img/coldplay.jpg", anio: 2008, precio: 0 },

  { id: "shape-of-you", titulo: "Shape of You", artistaSlug: "ed-sheeran", imagen: "/img/ed-sheeran.jpg", anio: 2017, precio: 0 },
  { id: "perfect", titulo: "Perfect", artistaSlug: "ed-sheeran", imagen: "/img/ed-sheeran.jpg", anio: 2017, precio: 0 },
  { id: "thinking-out-loud", titulo: "Thinking Out Loud", artistaSlug: "ed-sheeran", imagen: "/img/ed-sheeran.jpg", anio: 2014, precio: 0 },

  { id: "baby", titulo: "Baby", artistaSlug: "justin-bieber", imagen: "/img/justin-bieber.jpg", anio: 2010, precio:0 },
  { id: "sorry", titulo: "Sorry", artistaSlug: "justin-bieber", imagen: "/img/justin-bieber.jpg", anio: 2015, precio: 0 },
  { id: "peaches", titulo: "Peaches", artistaSlug: "justin-bieber", imagen: "/img/justin-bieber.jpg", anio: 2021, precio: 0 , audio: "EenieMeenie.mp3"},

  { id: "in-the-end", titulo: "In the End", artistaSlug: "linkin-park", imagen: "/img/linkin-park.jpg", anio: 2001, precio: 0 },
  { id: "numb", titulo: "Numb", artistaSlug: "linkin-park", imagen: "/img/linkin-park.jpg", anio: 2003, precio: 0, },
  { id: "faint", titulo: "Faint", artistaSlug: "linkin-park", imagen: "/img/linkin-park.jpg", anio: 2003, precio: 0 },

  { id: "clavado-en-un-bar", titulo: "Clavado en un bar", artistaSlug: "mana", imagen: "/img/mana.jpg", anio: 1997, precio: 0 },
  { id: "oye-mi-amor", titulo: "Oye mi amor", artistaSlug: "mana", imagen: "/img/mana.jpg", anio: 1992, precio: 0 , audio:"MANA.mp4"},
  { id: "corazon-espinado", titulo: "Corazón espinado", artistaSlug: "mana", imagen: "/img/mana.jpg", anio: 1999, precio: 0 },

  { id: "bohemian-rhapsody", titulo: "Bohemian Rhapsody", artistaSlug: "queen", imagen: "/img/queen.jpg", anio: 1975, precio: 0 },
  { id: "we-will-rock-you", titulo: "We Will Rock You", artistaSlug: "queen", imagen: "/img/queen.jpg", anio: 1977, precio:0 },
  { id: "dont-stop-me-now", titulo: "Don't Stop Me Now", artistaSlug: "queen", imagen: "/img/queen.jpg", anio: 1978, precio: 0 },

  { id: "hey-jude", titulo: "Hey Jude", artistaSlug: "the-beatles", imagen: "/img/the-beatles.jpg", anio: 1968, precio: 0 },
  { id: "let-it-be", titulo: "Let It Be", artistaSlug: "the-beatles", imagen: "/img/the-beatles.jpg", anio: 1970, precio: 0 },
  { id: "yesterday", titulo: "Yesterday", artistaSlug: "the-beatles", imagen: "/img/the-beatles.jpg", anio: 1965, precio: 0 },

  { id: "billie-jean", titulo: "Billie Jean", artistaSlug: "michael-jackson", imagen: "/img/michael-jackson.jpg", anio: 1982, precio: 0 },
  { id: "thriller", titulo: "Thriller", artistaSlug: "michael-jackson",imagen:"", anio: 1982, precio: 0 },
  { id: "beat-it", titulo: "Beat It", artistaSlug: "michael-jackson",imagen:"", anio: 1982, precio: 0 },

  { id: "hips-dont-lie", titulo: "Hips Don't Lie", artistaSlug: "shakira",imagen:"", anio: 2006, precio: 0 },
  { id: "waka-waka", titulo: "Waka Waka (Esto es África)", artistaSlug: "shakira", imagen:"",anio: 2010, precio: 0 },
  { id: "whenever-wherever", titulo: "Whenever, Wherever", artistaSlug: "shakira", imagen:"",anio: 2001, precio: 0 },

  { id: "de-musica-ligera", titulo: "De música ligera", artistaSlug: "soda-stereo",imagen:"", anio: 1990, precio: 0 },
  { id: "persiana-americana", titulo: "Persiana americana", artistaSlug: "soda-stereo", imagen:"", anio: 1986, precio: 0 },
  { id: "cuando-pase-el-temblor", titulo: "Cuando pase el temblor", artistaSlug: "soda-stereo", imagen:"", anio: 1985, precio: 0 },

  { id: "wake-me-up", titulo: "Wake Me Up", artistaSlug: "avicii", imagen: "/img/avicii.jpg", anio: 2013, precio: 0, audio: "Wake Me Up - Avicii.mp3" },
  { id: "levels", titulo: "Levels", artistaSlug: "avicii", imagen: "/img/avicii.jpg", anio: 2011, precio: 0 },
  { id: "the-nights", titulo: "The Nights", artistaSlug: "avicii", imagen: "/img/avicii.jpg", anio: 2014, precio: 0 },

  { id: "come-as-you-are", titulo: "Come As You Are", artistaSlug: "nirvana", imagen: "/img/nirvana.jpg", anio: 1991, precio: 0, audio: "nirvanaa.ogg" },
  { id: "smells-like-teen-spirit", titulo: "Smells Like Teen Spirit", artistaSlug: "nirvana", imagen: "/img/nirvana.jpg", anio: 1991, precio: 0 },
  { id: "heart-shaped-box", titulo: "Heart-Shaped Box", artistaSlug: "nirvana", imagen: "/img/nirvana.jpg", anio: 1993, precio: 0 },
];