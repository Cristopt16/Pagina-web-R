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
  fechaInicio: "2026-11-18T20:00:00",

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
      "Cada segundo contigo es un regalo, cada minuto es un recuerdo que atesoro, cada hora es una oportunidad de compartir y amarte más. Gracias por ser mi compañera de vida y por llenar mis días de amor y felicidad. Espero seguir creando más recuerdos a tu lado y probar nuevas experiencias juntos, Te amo mucho mi cafecito con leche.",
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
    firma: "Tu Gordito y chichon favorito ❤️",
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
          "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80",
        dedicatoria:
          "Porque desde que llegaste, todo en mi vida brilla con una luz distinta.",
        enlaceExterno: "https://open.spotify.com/track/3AJwUDP919kvQ9QcozQPxg",
        plataforma: "Spotify",
        esPrincipal: true, // Aparecerá por defecto en el mini-reproductor inferior
      },
      {
        id: 2,
        titulo: "Sweet Child O' Mine",
        artista: "Guns N' Roses",
        portada:
          "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=400&q=80",
        dedicatoria:
          "Ese riff inicial siempre me recuerda la primera vez que vi tu sonrisa.",
        enlaceExterno: "https://open.spotify.com/track/7snQQk1zcKl8gZ92AnueZW",
        plataforma: "Spotify",
        esPrincipal: false,
      },
      {
        id: 3,
        titulo: "Chasing Cars",
        artista: "Snow Patrol",
        portada:
          "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80",
        dedicatoria:
          "Para esos días en los que solo quiero acostarme contigo y olvidarnos del mundo.",
        enlaceExterno: "https://open.spotify.com/track/11bD1JtSjlIGKgZG2134DZ",
        plataforma: "Spotify",
        esPrincipal: false,
      },
      {
        id: 4,
        titulo: "I Wanna Be Yours",
        artista: "Arctic Monkeys",
        portada:
          "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=400&q=80",
        dedicatoria:
          "La definición exacta de lo que siento: quiero ser tuyo en cada detalle.",
        enlaceExterno: "https://open.spotify.com/track/5XeFesFbtLpXzIVDNQP22n",
        plataforma: "Spotify",
        esPrincipal: false,
      },
    ],
  },

  // 6. GALERÍA "NUESTROS RECUERDOS" (POLAROIDS)
  // Puedes reemplazar las URLs por rutas locales como "/fotos/foto1.jpg" (guardándolas en la carpeta public/fotos/)
  recuerdos: {
    tituloSeccion: "Nuestros Recuerdos",
    subtitulo: "Toca cualquier Polaroid para verla más de cerca",
    fotos: [
      {
        id: 1,
        imagen:
          "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=600&q=80",
        descripcion: "Nuestro primer atardecer juntos ❤️",
        inclinacion: "-2.5deg",
        cintaColor: "vino", // Opciones: "vino", "dorado", "crema"
      },
      {
        id: 2,
        imagen:
          "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=600&q=80",
        descripcion: "Risas que no se me olvidan nunca",
        inclinacion: "2deg",
        cintaColor: "dorado",
      },
      {
        id: 3,
        imagen:
          "https://images.unsplash.com/photo-1501901609772-df0848060b33?auto=format&fit=crop&w=600&q=80",
        descripcion: "Caminando sin rumbo, pero contigo",
        inclinacion: "-1.5deg",
        cintaColor: "crema",
      },
      {
        id: 4,
        imagen:
          "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80",
        descripcion: "Mi lugar favorito siempre eres tú",
        inclinacion: "2.5deg",
        cintaColor: "vino",
      },
    ],
  },

  // 7. NOTAS ADHESIVAS ("DETALLITOS QUE AMO DE TI")
  detallitos: {
    tituloSeccion: "Detallitos que Amo de Ti",
    subtitulo: "Pequeñas notas pegadas con todo mi cariño",
    notas: [
      {
        texto: "Tu risa contagiosa cuando algo te da mucha gracia.",
        color: "amarillo", // amarillo | rosa | durazno | lavanda
        inclinacion: "-1.5deg",
      },
      {
        texto: "Cómo me miras cuando estás emocionada contándome algo.",
        color: "rosa",
        inclinacion: "1.8deg",
      },
      {
        texto: "Que siempre tienes la canción perfecta para cada momento.",
        color: "durazno",
        inclinacion: "-1deg",
      },
      {
        texto: "Tus abrazos que reinician mi día por completo.",
        color: "lavanda",
        inclinacion: "1.5deg",
      },
      {
        texto: "La paz que siento cada vez que me tomas de la mano.",
        color: "amarillo",
        inclinacion: "2deg",
      },
      {
        texto: "Tu forma tan única y hermosa de ver la vida.",
        color: "rosa",
        inclinacion: "-2deg",
      },
    ],
  },

  // 8. PIE DE PÁGINA
  footer: {
    texto: "Hecho con amor, música y papel digital • Feliz Aniversario",
  },
};
