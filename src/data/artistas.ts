export type Artista = {
  slug: string;
  nombre: string;
  genero: string;
  origen: string;
  primerAlbum: number;
  historia: string;
  colores: [string, string]; // degradado de la tarjeta
  imagen: string; // nombre del archivo de imagen, si no coincide con <slug>.jpg
};

// Textos escritos de forma general: revísalos y cámbialos por los tuyos.
// Si quieres foto, ponla en public/artistas/<slug>.jpg (por ejemplo ariana-grande.jpg).
export const ARTISTAS: Artista[] = [
  {
    slug: "ariana-grande",
    nombre: "Ariana Grande",
    genero: "Pop y R&B",
    origen: "Boca Ratón, EE. UU.",
    primerAlbum: 2013,
    
    historia:
      "Empezó muy joven en el teatro musical y llegó a Broadway con «13» en 2008. Después se hizo conocida en televisión con «Victorious» y «Sam & Cat». Su álbum debut, «Yours Truly», salió en 2013 y la lanzó al pop. Con «thank u, next» (2018) y «7 rings» (2019) alcanzó el éxito mundial, y en 2024 interpretó a Glinda en la película «Wicked».",
    colores: ["#e8479a", "#7c3aed"],
    imagen: "ariana-grande.jpg",
  },
  {
    slug: "billie-eilish",
    nombre: "Billie Eilish",
    genero: "Pop alternativo",
    origen: "Los Ángeles, EE. UU.",
    primerAlbum: 2019,
    historia:
      "Empezó a publicar música siendo adolescente y creció junto a su hermano Finneas, que escribe y produce sus canciones. Su álbum debut, «When We All Fall Asleep, Where Do We Go?» (2019), incluyó «bad guy». En los Grammy de 2020, con 18 años, ganó los cuatro premios principales, y más tarde ganó dos premios Óscar por canciones originales.",
    colores: ["#0f2d1b", "#7ccf2b"],
    imagen: "bilieelichs.jpg",
  },
  {
    slug: "bon-jovi",
    nombre: "Bon Jovi",
    genero: "Rock",
    origen: "Nueva Jersey, EE. UU.",
    primerAlbum: 1984,
    historia:
      "Nació en Nueva Jersey en 1983 de la mano de Jon Bon Jovi. Su álbum «Slippery When Wet» (1986) los hizo famosos en todo el mundo con «You Give Love a Bad Name» y «Livin' on a Prayer». Décadas después siguen llenando estadios, con himnos como «It's My Life» (2000), y en 2018 entraron al Salón de la Fama del Rock and Roll.",
    colores: ["#b91c1c", "#111827"],
    imagen: "bon-jovi.jpg",
  },
  {
    slug: "coldplay",
    nombre: "Coldplay",
    genero: "Rock alternativo",
    origen: "Londres, Reino Unido",
    primerAlbum: 2000,
    historia:
      "Se formó en Londres a fines de los años 90, cuando Chris Martin y Jonny Buckland se conocieron en la universidad; después se sumaron Guy Berryman y Will Champion. Su álbum debut, «Parachutes» (2000), incluyó «Yellow». Con «Fix You» (2005) y «Viva la Vida» (2008) se convirtieron en una de las bandas más grandes del mundo, famosa por sus conciertos llenos de luz y color.",
    colores: ["#f59e0b", "#ec4899"],
    imagen: "coldplay.jpg",
  },
  {
    slug: "ed-sheeran",
    nombre: "Ed Sheeran",
    genero: "Pop y folk",
    origen: "Halifax, Reino Unido",
    primerAlbum: 2011,
    historia:
      "Empezó a tocar la guitarra de niño y a los 16 años se fue a Londres a probar suerte con la música. Tocaba en pequeños locales, solo con su guitarra y un pedal de loops. Su álbum debut, «+», salió en 2011, y con «÷» (2017) llegó a la cima con «Shape of You» y «Perfect».",
    colores: ["#f97316", "#b45309"],
    imagen: "ed sherean.jpg",
  },
  {
    slug: "justin-bieber",
    nombre: "Justin Bieber",
    genero: "Pop",
    origen: "Ontario, Canadá",
    primerAlbum: 2009,
    historia:
      "Lo descubrieron por los videos que subía a YouTube cuando era un niño en Canadá, y el empresario Scooter Braun lo llevó a la industria musical. Su primer disco, «My World» (2009), fue seguido por «My World 2.0» (2010), que incluía «Baby». Años después sacó «Purpose» (2015), con «Sorry», y «Justice» (2021), con «Peaches».",
    colores: ["#2563eb", "#38bdf8"],
    imagen: "justinbieber.jpg",
  },
  {
    slug: "linkin-park",
    nombre: "Linkin Park",
    genero: "Nu metal y rock alternativo",
    origen: "California, EE. UU.",
    primerAlbum: 2000,
    historia:
      "Se formó en California en 1996 y mezcló rock, rap y sonidos electrónicos. Su álbum debut, «Hybrid Theory» (2000), incluyó «In the End» y los convirtió en una de las bandas más escuchadas de su generación. En 2017 murió su cantante Chester Bennington, y en 2024 el grupo volvió a los escenarios con una nueva formación y el álbum «From Zero».",
    colores: ["#334155", "#ef4444"],
    imagen: "linkin-park.jpg",
  },
  {
    slug: "mana",
    nombre: "Maná",
    genero: "Rock en español",
    origen: "Guadalajara, México",
    primerAlbum: 1987,
    historia:
      "Nació en Guadalajara en los años 80 y es una de las bandas más importantes del rock en español. Su disco «¿Dónde jugarán los niños?» (1992) los hizo conocidos en toda Latinoamérica, y «Clavado en un bar» (1997) los consolidó. Han ganado varios premios Grammy y Latin Grammy, y son conocidos también por su fundación a favor del medio ambiente, Selva Negra.",
    colores: ["#0d9488", "#facc15"],
    imagen: "mana.jpg",
  },
  {
    slug: "queen",
    nombre: "Queen",
    genero: "Rock",
    origen: "Londres, Reino Unido",
    primerAlbum: 1973,
    historia:
      "Se formó en Londres en 1970 con Freddie Mercury, Brian May y Roger Taylor, y en 1971 se sumó John Deacon. Su primer álbum, «Queen», salió en 1973. En 1975 lanzaron «Bohemian Rhapsody», una canción de casi seis minutos que mezcla balada, ópera y rock. Su actuación en el concierto Live Aid de 1985 es recordada como una de las mejores de la historia. Freddie Mercury murió en 1991, pero sus canciones siguen sonando en todo el mundo.",
    colores: ["#1e3a8a", "#f43f5e"],
    imagen: "Queen.jpg",
  },
  {
    slug: "the-beatles",
    nombre: "The Beatles",
    genero: "Rock y pop",
    origen: "Liverpool, Reino Unido",
    primerAlbum: 1963,
    historia:
      "John Lennon, Paul McCartney, George Harrison y Ringo Starr formaron en Liverpool la banda más influyente de la música popular. Su primer álbum, «Please Please Me», salió en 1963 y desató la «beatlemanía». En pocos años pasaron de canciones pop sencillas a discos experimentales como «Sgt. Pepper's Lonely Hearts Club Band» (1967). Se separaron en 1970, pero siguen siendo la banda con más discos vendidos de la historia.",
    colores: ["#1e3a8a", "#f43f5e"],
    imagen: "The-Beatles.jpg",
  },
  {
    slug: "michael-jackson",
    nombre: "Michael Jackson",
    genero: "Pop",
    origen: "Gary, Indiana, EE. UU.",
    primerAlbum: 1972,
    historia:
      "Empezó a cantar de niño con sus hermanos en The Jackson 5. Su primer álbum como solista, «Got to Be There», salió en 1972. En 1982 lanzó «Thriller», que se convirtió en el álbum más vendido de todos los tiempos, con «Billie Jean» y «Beat It». Sus videos y su forma de bailar, como el famoso «moonwalk», cambiaron la música pop para siempre. Por eso lo llaman el Rey del Pop.",
    colores: ["#111827", "#dc2626"],
    imagen: "michael-jackson.jpg",
  },
  {
    slug: "shakira",
    nombre: "Shakira",
    genero: "Pop latino",
    origen: "Barranquilla, Colombia",
    primerAlbum: 1991,
    historia:
      "Escribió su primera canción a los 8 años y grabó su primer álbum, «Magia», en 1991, cuando tenía apenas 14. Con «Pies descalzos» (1995) se hizo famosa en toda Latinoamérica. Su disco «Laundry Service» (2001), con «Whenever, Wherever», la llevó al mundo entero. Después llegaron «Hips Don't Lie» (2006) y «Waka Waka» (2010), la canción del Mundial de Sudáfrica.",
    colores: ["#ea580c", "#eab308"],
    imagen: "shakira.jpg",
  },
  {
    slug: "soda-stereo",
    nombre: "Soda Stereo",
    genero: "Rock en español",
    origen: "Buenos Aires, Argentina",
    primerAlbum: 1984,
    historia:
      "Gustavo Cerati, Zeta Bosio y Charly Alberti formaron la banda en Buenos Aires en 1982. Su primer álbum, «Soda Stereo», salió en 1984, y con «Nada personal» (1985) y «Signos» (1986) recorrieron toda Latinoamérica. «Canción animal» (1990), con «De música ligera», es uno de los discos más importantes del rock en español. Se despidieron en 1997 con un concierto en el estadio de River Plate, donde Cerati dijo su famoso «¡Gracias totales!», y en 2007 volvieron con la gira «Me verás volver».",
    colores: ["#1e1b4b", "#e11d48"],
    imagen: "sodastereo.jpg",
  },
  {
    slug: "avicii",
    nombre: "Avicii",
    genero: "Música electrónica",
    origen: "Estocolmo, Suecia",
    primerAlbum: 2013,
    historia:
      "Tim Bergling empezó a crear música en su habitación cuando era adolescente y eligió el nombre Avicii para sus canciones. En 2011 se hizo famoso en todo el mundo con «Levels». Su primer álbum, «True» (2013), mezcló la música electrónica con guitarras y sonidos folk en «Wake Me Up», una de las canciones más escuchadas de esa década. Murió en 2018, y su familia creó una fundación para cuidar la salud mental de los jóvenes.",
    colores: ["#0f172a", "#06b6d4"],
    imagen: "avicii.jpg",
  },
  {
    slug: "nirvana",
    nombre: "Nirvana",
    genero: "Grunge y rock alternativo",
    origen: "Aberdeen, Washington, EE. UU.",
    primerAlbum: 1989,
    historia:
      "Kurt Cobain y Krist Novoselic formaron la banda en 1987, y en 1990 se sumó el baterista Dave Grohl. Su primer álbum, «Bleach», salió en 1989. Con «Nevermind» (1991) y canciones como «Smells Like Teen Spirit» y «Come As You Are» llevaron el grunge de Seattle al mundo entero. La banda terminó en 1994, tras la muerte de Kurt Cobain, pero sigue siendo una de las más influyentes del rock.",
    colores: ["#1c1917", "#eab308"],
    imagen: "nirvana.jpg",
  },
];