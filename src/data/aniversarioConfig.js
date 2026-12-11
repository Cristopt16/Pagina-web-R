/**
 * ============================================================================
 * CONFIGURACIÓN CENTRALIZADA - SCRAPBOOK DIGITAL ROCK & ROMANCE
 * ============================================================================
 * Edita únicamente este archivo para personalizar toda tu página de aniversario:
 * textos, fechas, carta, canciones dedicadas, fotos Polaroid y notas adhesivas.
 * No necesitas tocar ningún otro archivo para cambiar el contenido.
 * ============================================================================
 */

export const CONFIG = {
  // 1. FECHA DE INICIO DE LA RELACIÓN (Formato: YYYY-MM-DDTHH:MM:SS)
  // Ejemplo: "2023-11-18T19:30:00"
  fechaInicio: "2026-09-11T20:20:00-05:00",

  // 2. ENCABEZADO / PASE VIP (HERO)
  hero: {
    etiquetaSuperior: "DESDE EL 11 DE NOVIEMBRE • EDICIÓN ESPECIAL",
    titulo: "¡Feliz aniversario, amor!",
    subtitulo:
      "Una pequeña página hecha a mano con nuestros recuerdos y todo lo que siento por ti.",
    codigoTicket: "VIP-001 • ACCESO ILIMITADO A MI CORAZÓN",
  },

  // 3. CONTADOR EN VIVO
  contador: {
    titulo: "Nuestro Tiempo Juntos",
    fraseRomantica:
      "Cada segundo contigo es un regalo, cada minuto es un recuerdo que guardo, cada hora es una oportunidad de compartir y amarte muchísimo más. Gracias por querer ser mi compañera de vida y por llenar mis días de amor y felicidad. Espero seguir creando más recuerdos, momentos a tu lado y probar nuevas cosas y experiencias juntos, Te amo mucho mi cafecito con leche.",
  },

  // 4. SOBRE INTERACTIVO Y CARTA LARGA
  carta: {
    tituloSeccion: "Una Carta Para Ti",
    textoSobre: "Toca el sobre para leer la carta completa",
    encabezadoCarta: "Para el amor de mi vida y para la vida,",
    fechaCarta: "Escrito con el corazón en la mano",
    parrafos: [
      "Esta es una nueva carta mi amor, pero con la misma intención, recordarte lo mucho que te amo y lo agradecido que estoy por tenerte en mi vida. Gracias por todos los momentos que hemos compartido, por tu paciencia, tu amor y tu apoyo. Cada día contigo es mi alegría diaria incluso cuando no podemos estar juntos escucharte o verte me alegra el dia.",
      "Mi negrita hermosa, desde que te conoci no has dejado de darle color y vueltas a mi mundo, has sido lo mas bonito y especial que Dios ha puesto en mi vida, Quiero que me acompañes el resto de mi vida, casarme contigo y seguir compartiendo a tu lado.",
      "Gracias por ser mi compañera de vida, mi confidente y mi mejor amiga. No puedo esperar a seguir construyendo recuerdos juntos y a enfrentar todos los desafíos que la vida nos presente, siempre tomados de la mano de Dios.",
      "Te amo con todo mi corazón y lo seguire haciendo. Eres mi princesita bella, mi razón de querer ser mejor cada dia, mi admiración y mi mayor alegria. Gracias por ser tú, por amarme y por hacerme sentir amado cada día.",
    ],
    despedida: "Con todo mi amor, por siempre tuyo.",
    firma: "Tu Gordito favorito ❤️",
  },

  // 5. CANCIONES QUE TE HE DEDICADO (ESTILO VINILOS)
  // Puedes usar enlaces de Spotify, YouTube o archivos de audio (.mp3) en /public/audio/
  // Si pones audioUrl (ej. "/audio/cancion.mp3"), se reproducirá directamente en el mini-reproductor.
  // Si usas enlaceExterno (Spotify/YouTube), el botón abrirá la canción en esa plataforma.
  canciones: {
    tituloSeccion: "Canciones que te he dedicado y que te quiero dedicar (No son muchas espero poder ampliarlas)",
    subtitulo:
      "Cada acorde me recuerda a ti. Dale play al vinilo.",
    lista: [
      {
        id: 1,
        titulo: "Yellow",
        artista: "Coldplay",
        portada:
          "/portadas/Yellow.jpg",
        dedicatoria:
          "Por ti cruzaría cualquier distancia sin pensarlo dos veces y iluminas mi vida.",
        audioUrl: "/audio/Yellow.mp3",
        enlaceExterno:
          "https://open.spotify.com/intl-es/track/3AJwUDP919kvQ9QcozQPxg?si=5d142fa6f1a1474a",
        plataforma: "Spotify",
        esPrincipal: true, // Aparecerá por defecto en el mini-reproductor inferior
      },
      {
        id: 2,
        titulo: "I Was Made For Lovin' You",
        artista: "KISS",
        portada:
          "/portadas/I was made.jpg",
        dedicatoria:
          "Esa sensación de estar hechos el uno para el otro.",
        audioUrl: "/audio/I Was Made For Lovin' You.mp3",
        enlaceExterno:
          "https://open.spotify.com/intl-es/track/5w0VUEJkROEEcuq3g8xrkw?si=86b3417020464e1a",
        plataforma: "Spotify",
        esPrincipal: false,
      },
      {
        id: 3,
        titulo: "Ella, qué cosa más bella",
        artista: "Darviin",
        portada:
          "/portadas/cosa mas bella.jpg",
        dedicatoria:
          "Porque de todas las cosas bonitas que existen en el mundo, tú sigues siendo la más bella.",
        audioUrl: "/audio/Ella, qué cosa más bella.mp3",
        enlaceExterno:
          "https://open.spotify.com/intl-es/track/7qxe8oMXM2PsSWjE2NGzzO?si=d1bf357e6cc14dc9",
        plataforma: "Spotify",
        esPrincipal: false,
      },
      {
        id: 4,
        titulo: "Quiero",
        artista: "Darviin",
        portada:
          "/portadas/quiero.jpg",
        dedicatoria:
          "Contigo no quiero solo un rato, lo quiero todo: tomar tu mano, contar cada minuto a tu lado y llegar juntos a viejitos.",
        audioUrl: "/audio/Quiero.mp3",
        enlaceExterno:
          "https://open.spotify.com/intl-es/track/2mtF79jVM9RYMB4xLw4ib7?si=8726e74c23dc4ae2",
        plataforma: "Spotify",
        esPrincipal: false,
      },
      {
        id: 5,
        titulo: "Bésame (Cnt. 1:1)",
        artista: "Darviin",
        portada:
          "/portadas/Besame.jpg",
        dedicatoria: "Eres el regalo más bonito de mi vida, y tus besos son mi parte favorita de cada día.",
        audioUrl: "/audio/Bésame.mp3",
        enlaceExterno:
          "https://open.spotify.com/intl-es/track/1nRRT4Tx2LTuDlyqut5h1C?si=5bd6f10375f349bd",
        plataforma: "Spotify",
        esPrincipal: false,
      },
      {
        id: 6,
        titulo: "que la luna sepa",
        artista: "solamentedan",
        portada:
          "/portadas/luna.jpg",
        dedicatoria:
          "Tu sonrisa ilumina todo mi paisaje y no puedo imaginarlo sin tu a mi lado.",
        audioUrl: "/audio/luna sepa.mp3",
        enlaceExterno:
          "https://open.spotify.com/intl-es/track/16kwDZZazxZ2ifwhcpylW7?si=898bf2737f804bbf",
        plataforma: "Spotify",
        esPrincipal: false,
      },
      {
        id: 7,
        titulo: "Tu Amor Por Siempre",
        artista: "Axel",
        portada:
          "/portadas/Tu.jpg",
        dedicatoria: "siempre escucharas de mi boca que quiero ser tu amor por siempre, hoy y en cada etapa de nuestras vidas.",
        audioUrl: "/audio/Tu Amor Por Siempre.mp3",
        enlaceExterno:
          "https://open.spotify.com/intl-es/track/0eysATEW8dvlfHhDe1JMha?si=c9405b004f074058",
        plataforma: "Spotify",
        esPrincipal: false,
      },
      {
        id: 8,
        titulo: "Just the Way You Are",
        artista: "Bruno Mars",
        portada:
          "/portadas/just the way.jpg",
        dedicatoria:
          "Ojalá pudieras verte a través de mis ojos, para que entendieras por qué me gusta todo de ti: tu risa, tu mirada y tu forma de ser.",
        audioUrl: "/audio/Just the Way You Are.mp3",
        enlaceExterno:
          "https://open.spotify.com/intl-es/track/7BqBn9nzAq8spo5e7cZ0dJ?si=6552fbb54c4b4019",
        plataforma: "Spotify",
        esPrincipal: false,
      },
    ],
  },

  // 6. GALERÍA "NUESTROS RECUERDOS" (POLAROIDS)
  // Puedes reemplazar las URLs por rutas locales como "/fotos/foto1.jpg" (guardándolas en la carpeta public/fotos/)
  recuerdos: {
    tituloSeccion: "Nuestros Recuerdos",
    subtitulo: "Toca cualquier foto para verla más de cerca",
    fotos: [
      { id: 1, imagen: "/fotos/Foto1.jpg", inclinacion: "-2.5deg", largoHilo: "28px" },
      { id: 2, imagen: "/fotos/Foto2.jpg", inclinacion: "3deg", largoHilo: "52px" },
      { id: 3, imagen: "/fotos/Foto3.jpg", inclinacion: "-1.5deg", largoHilo: "22px" },
      { id: 4, imagen: "/fotos/Foto 4.jpg", inclinacion: "2deg", largoHilo: "44px" },
      { id: 5, imagen: "/fotos/Foto5.jpg", inclinacion: "-3deg", largoHilo: "36px" },
      { id: 6, imagen: "/fotos/Foto 6.jpg", inclinacion: "1.8deg", largoHilo: "18px" },
      { id: 7, imagen: "/fotos/Foto7.jpg", inclinacion: "-2deg", largoHilo: "48px" },
      { id: 8, imagen: "/fotos/Foto8.jpg", inclinacion: "2.5deg", largoHilo: "26px" },
      { id: 9, imagen: "/fotos/Foto 9.jpg", inclinacion: "-1.8deg", largoHilo: "40px" },
      { id: 10, imagen: "/fotos/Foto10.jpg", inclinacion: "3deg", largoHilo: "20px" },
      { id: 11, imagen: "/fotos/Foto 11.jpg", inclinacion: "-2.2deg", largoHilo: "46px" },
      { id: 12, imagen: "/fotos/Foto12.jpg", inclinacion: "1.5deg", largoHilo: "30px" },
    ],
  },

  // 7. NOTAS ADHESIVAS ("DETALLITOS QUE AMO DE TI")
  detallitos: {
    tituloSeccion: "Detallitos que Amo de Ti",
    subtitulo: "Pequeñas notas pegadas con todo mi cariño",
    notas: [
      {
        texto: "Tu risa contagiosa",
        color: "amarillo", // amarillo | rosa | durazno | lavanda
        inclinacion: "-1.5deg",
      },
      {
        texto: "Cómo me miras cuando estás emocionada contándome algo.",
        color: "rosa",
        inclinacion: "1.8deg",
      },
      {
        texto: "Lo mucho que te esfuerzas cada dia y lo dedicada que eres.",
        color: "durazno",
        inclinacion: "-1deg",
      },
      {
        texto: "Tus abrazos y besos que mejoran mi día.",
        color: "lavanda",
        inclinacion: "1.5deg",
      },
      {
        texto: "Lo hermosa que te ves cuando duermes.",
        color: "amarillo",
        inclinacion: "2deg",
      },
      {
        texto: "La paz que siento cuando estoy contigo.",
        color: "amarillo",
        inclinacion: "2deg",
      },
      {
        texto: "Tu forma tan única y hermosa de ser.",
        color: "rosa",
        inclinacion: "-2deg",
      },
      {
        texto: "Lo hermosa que eres, eres bellísima, preciosa, la mas linda, quiero verte a ti y solo ti.",
        color: "rosa",
        inclinacion: "-2deg",
      },
    ],
  },

  // 8. PIE DE PÁGINA
  footer: {
    texto: "Hecho con amor de tu ingeniero favorito, Feliz Aniversario mi amor",
  },
};
