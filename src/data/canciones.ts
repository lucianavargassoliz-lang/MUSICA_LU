export type Cancion = {
  id: string; // también es el nombre de sus archivos: public/audio/canciones/<id>.mp3 y public/portadas/<id>.jpg
  titulo: string;
  artistaSlug: string; // coincide con el slug de data/artistas.ts
  anio: number;
  precio: number; // en bolivianos (números de ejemplo: cámbialos)
  audio?: string; // nombre del archivo de audio, si no coincide con <id>.mp3
};

export const CANCIONES: Cancion[] = [
  { id: "thank-u-next", titulo: "thank u, next", artistaSlug: "ariana-grande", anio: 2018, precio: 0},
  { id: "7-rings", titulo: "7 rings", artistaSlug: "ariana-grande", anio: 2019, precio: 0, audio:"ARIANA.mp4" },
  { id: "we-cant-be-friends", titulo: "we can't be friends (wait for your love)", artistaSlug: "ariana-grande", anio:2024, precio: 0 },

  { id: "bad-guy", titulo: "bad guy", artistaSlug: "billie-eilish", anio: 2019, precio: 0 },
  { id: "wildflower", titulo: "WILDFLOWER", artistaSlug: "billie-eilish", anio: 2024, precio: 0, audio:"BILLIE.ogg" },
  { id: "what-was-i-made-for", titulo: "What Was I Made For?", artistaSlug: "billie-eilish", anio: 2023, precio: 0 },

  { id: "livin-on-a-prayer", titulo: "Livin' on a Prayer", artistaSlug: "bon-jovi", anio: 1986, precio: 0 },
  { id: "you-give-love-a-bad-name", titulo: "You Give Love a Bad Name", artistaSlug: "bon-jovi", anio: 1986, precio: 0 },
  { id: "its-my-life", titulo: "It's My Life", artistaSlug: "bon-jovi", anio: 2000, precio: 0, audio:"Bon Jovi - It's My Life (Official Music Video).mp3" },

  { id: "yellow", titulo: "Yellow", artistaSlug: "coldplay", anio: 2000, precio: 0 },
  { id: "fix-you", titulo: "Fix You", artistaSlug: "coldplay", anio: 2005, precio: 0 },
  { id: "viva-la-vida", titulo: "Viva la Vida", artistaSlug: "coldplay", anio: 2008, precio: 0 },

  { id: "shape-of-you", titulo: "Shape of You", artistaSlug: "ed-sheeran", anio: 2017, precio: 0 },
  { id: "perfect", titulo: "Perfect", artistaSlug: "ed-sheeran", anio: 2017, precio: 0 },
  { id: "thinking-out-loud", titulo: "Thinking Out Loud", artistaSlug: "ed-sheeran", anio: 2014, precio: 0 },

  { id: "baby", titulo: "Baby", artistaSlug: "justin-bieber", anio: 2010, precio:0 },
  { id: "sorry", titulo: "Sorry", artistaSlug: "justin-bieber", anio: 2015, precio: 0 },
  { id: "peaches", titulo: "Peaches", artistaSlug: "justin-bieber", anio: 2021, precio: 0 , audio: "EenieMeenie.mp3"},

  { id: "in-the-end", titulo: "In the End", artistaSlug: "linkin-park", anio: 2001, precio: 0 },
  { id: "numb", titulo: "Numb", artistaSlug: "linkin-park", anio: 2003, precio: 0, },
  { id: "faint", titulo: "Faint", artistaSlug: "linkin-park", anio: 2003, precio: 0 },

  { id: "clavado-en-un-bar", titulo: "Clavado en un bar", artistaSlug: "mana", anio: 1997, precio: 0 },
  { id: "oye-mi-amor", titulo: "Oye mi amor", artistaSlug: "mana", anio: 1992, precio: 0 , audio:"MANA.mp4"},
  { id: "corazon-espinado", titulo: "Corazón espinado", artistaSlug: "mana", anio: 1999, precio: 0 },

  { id: "bohemian-rhapsody", titulo: "Bohemian Rhapsody", artistaSlug: "queen", anio: 1975, precio: 0 },
  { id: "we-will-rock-you", titulo: "We Will Rock You", artistaSlug: "queen", anio: 1977, precio:0 },
  { id: "dont-stop-me-now", titulo: "Don't Stop Me Now", artistaSlug: "queen", anio: 1978, precio: 0 },

  { id: "hey-jude", titulo: "Hey Jude", artistaSlug: "the-beatles", anio: 1968, precio: 0 },
  { id: "let-it-be", titulo: "Let It Be", artistaSlug: "the-beatles", anio: 1970, precio: 0 },
  { id: "yesterday", titulo: "Yesterday", artistaSlug: "the-beatles", anio: 1965, precio: 0 },

  { id: "billie-jean", titulo: "Billie Jean", artistaSlug: "michael-jackson", anio: 1982, precio: 0 },
  { id: "thriller", titulo: "Thriller", artistaSlug: "michael-jackson", anio: 1982, precio: 0 },
  { id: "beat-it", titulo: "Beat It", artistaSlug: "michael-jackson", anio: 1982, precio: 0 },

  { id: "hips-dont-lie", titulo: "Hips Don't Lie", artistaSlug: "shakira", anio: 2006, precio: 0 },
  { id: "waka-waka", titulo: "Waka Waka (Esto es África)", artistaSlug: "shakira", anio: 2010, precio: 0 },
  { id: "whenever-wherever", titulo: "Whenever, Wherever", artistaSlug: "shakira", anio: 2001, precio: 0 },

  { id: "de-musica-ligera", titulo: "De música ligera", artistaSlug: "soda-stereo", anio: 1990, precio: 0 },
  { id: "persiana-americana", titulo: "Persiana americana", artistaSlug: "soda-stereo", anio: 1986, precio: 0 },
  { id: "cuando-pase-el-temblor", titulo: "Cuando pase el temblor", artistaSlug: "soda-stereo", anio: 1985, precio: 0 },

  { id: "wake-me-up", titulo: "Wake Me Up", artistaSlug: "avicii", anio: 2013, precio: 0, audio: "Wake Me Up - Avicii.mp3" },
  { id: "levels", titulo: "Levels", artistaSlug: "avicii", anio: 2011, precio: 0 },
  { id: "the-nights", titulo: "The Nights", artistaSlug: "avicii", anio: 2014, precio: 0 },

  { id: "come-as-you-are", titulo: "Come As You Are", artistaSlug: "nirvana", anio: 1991, precio: 0, audio: "nirvanaa.ogg" },
  { id: "smells-like-teen-spirit", titulo: "Smells Like Teen Spirit", artistaSlug: "nirvana", anio: 1991, precio: 0 },
  { id: "heart-shaped-box", titulo: "Heart-Shaped Box", artistaSlug: "nirvana", anio: 1993, precio: 0 },
];