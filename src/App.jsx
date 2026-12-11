import { useEffect, useRef, useState } from "react";
import {
  Disc3,
  ExternalLink,
  Guitar,
  Heart,
  Music,
  Pause,
  Play,
  X,
} from "lucide-react";
import { CONFIG } from "./data/aniversarioConfig";

/**
 * Calcula los meses, días, horas, minutos y segundos transcurridos
 * desde una fecha de inicio hasta el momento actual.
 */
function calcularTiempoJuntos(fechaInicioStr) {
  const inicio = new Date(fechaInicioStr);
  const ahora = new Date();

  if (Number.isNaN(inicio.getTime()) || ahora < inicio) {
    return { meses: 0, dias: 0, horas: 0, minutos: 0, segundos: 0 };
  }

  let meses =
    (ahora.getFullYear() - inicio.getFullYear()) * 12 +
    (ahora.getMonth() - inicio.getMonth());

  const fechaAncla = new Date(inicio);
  fechaAncla.setMonth(inicio.getMonth() + meses);

  if (fechaAncla > ahora) {
    meses -= 1;
    fechaAncla.setMonth(inicio.getMonth() + meses);
  }

  let diffMs = ahora - fechaAncla;
  const dias = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  diffMs -= dias * (1000 * 60 * 60 * 24);
  const horas = Math.floor(diffMs / (1000 * 60 * 60));
  diffMs -= horas * (1000 * 60 * 60);
  const minutos = Math.floor(diffMs / (1000 * 60));
  diffMs -= minutos * (1000 * 60);
  const segundos = Math.floor(diffMs / 1000);

  return { meses, dias, horas, minutos, segundos };
}

export function App() {
  const [tiempo, setTiempo] = useState(() =>
    calcularTiempoJuntos(CONFIG.fechaInicio)
  );
  const [cartaAbierta, setCartaAbierta] = useState(false);
  const [fotoAmpliada, setFotoAmpliada] = useState(null);

  // Canción activa en el mini-reproductor (por defecto la marcada como principal)
  const cancionInicial =
    CONFIG.canciones.lista.find((c) => c.esPrincipal) ||
    CONFIG.canciones.lista[0];
  const [cancionActiva, setCancionActiva] = useState(cancionInicial);
  const [reproduciendo, setReproduciendo] = useState(false);
  const audioRef = useRef(null);

  // Actualizar contador cada segundo
  useEffect(() => {
    const intervalo = setInterval(() => {
      setTiempo(calcularTiempoJuntos(CONFIG.fechaInicio));
    }, 1000);
    return () => clearInterval(intervalo);
  }, []);

  // Controlar reproducción de audio si la canción tiene audioUrl
  const toggleCancion = (cancion) => {
    const esMisma = cancionActiva?.id === cancion.id;
    if (esMisma) {
      const nuevoEstado = !reproduciendo;
      setReproduciendo(nuevoEstado);
      if (audioRef.current && cancion.audioUrl) {
        if (!audioRef.current.getAttribute("src")) {
          audioRef.current.src = cancion.audioUrl;
        }
        nuevoEstado
          ? audioRef.current.play().catch(() => {})
          : audioRef.current.pause();
      }
      return;
    }

    setCancionActiva(cancion);
    setReproduciendo(true);
    if (audioRef.current) {
      audioRef.current.pause();
      if (cancion.audioUrl) {
        audioRef.current.src = cancion.audioUrl;
        audioRef.current.play().catch(() => {});
      } else {
        audioRef.current.removeAttribute("src");
      }
    }
  };

  return (
    <main className="scrapbook-container">
      {/* Audio oculto para canciones con archivo .mp3 local opcional */}
      <audio ref={audioRef} onEnded={() => setReproduciendo(false)} />

      {/* 1. HERO / PASE VIP O TICKET DE CONCIERTO */}
      <header className="vip-ticket">
        <span className="vip-badge">{CONFIG.hero.etiquetaSuperior}</span>

        <h1 className="vip-title">{CONFIG.hero.titulo}</h1>

        <div className="vip-icons" aria-hidden="true">
          <Guitar size={20} strokeWidth={2} />
          <Heart size={20} fill="currentColor" />
          <Disc3 size={20} strokeWidth={2} />
        </div>

        <p className="vip-subtitle">{CONFIG.hero.subtitulo}</p>

        <div className="vip-stub">{CONFIG.hero.codigoTicket}</div>
      </header>

      {/* 2. CONTADOR EN VIVO ("NUESTRO TIEMPO JUNTOS") */}
      <section aria-labelledby="titulo-contador">
        <div className="section-header">
          <h2 id="titulo-contador" className="section-title">
            {CONFIG.contador.titulo}
          </h2>
        </div>

        <div className="counter-card">
          {/* Cinta adhesiva y chincheta decorativas */}
          <div
            className="washi-tape washi-dorado"
            style={{ top: "-11px", left: "20px", transform: "rotate(-6deg)" }}
          />
          <div className="pushpin" aria-hidden="true" />

          <div className="counter-grid">
            <div className="counter-box">
              <span className="counter-number">{tiempo.meses}</span>
              <span className="counter-label">Meses</span>
            </div>
            <div className="counter-box">
              <span className="counter-number">{tiempo.dias}</span>
              <span className="counter-label">Días</span>
            </div>
            <div className="counter-box">
              <span className="counter-number">
                {String(tiempo.horas).padStart(2, "0")}
              </span>
              <span className="counter-label">Horas</span>
            </div>
            <div className="counter-box">
              <span className="counter-number">
                {String(tiempo.minutos).padStart(2, "0")}
              </span>
              <span className="counter-label">Min</span>
            </div>
            <div className="counter-box">
              <span className="counter-number">
                {String(tiempo.segundos).padStart(2, "0")}
              </span>
              <span className="counter-label">Seg</span>
            </div>
          </div>

          <p className="counter-quote">“{CONFIG.contador.fraseRomantica}”</p>
        </div>
      </section>

      {/* 3. SOBRE INTERACTIVO Y CARTA */}
      <section aria-labelledby="titulo-carta">
        <div className="section-header">
          <h2 id="titulo-carta" className="section-title">
            {CONFIG.carta.tituloSeccion}
          </h2>
        </div>

        <div
          className="envelope-wrapper"
          role="button"
          tabIndex={0}
          onClick={() => setCartaAbierta(true)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") setCartaAbierta(true);
          }}
        >
          <div className="envelope-card">
            <div className="envelope-flap" />
            <div className="envelope-seal" aria-hidden="true">
              <Heart size={20} fill="#8b1e24" color="#8b1e24" />
            </div>
            <span className="envelope-hint">{CONFIG.carta.textoSobre}</span>
          </div>
        </div>
      </section>

      {/* 4. CANCIONES QUE TE HE DEDICADO (ESTILO VINILOS) */}
      <section aria-labelledby="titulo-canciones">
        <div className="section-header">
          <h2 id="titulo-canciones" className="section-title">
            {CONFIG.canciones.tituloSeccion}
          </h2>
          <p className="section-subtitle">{CONFIG.canciones.subtitulo}</p>
        </div>

        <div className="songs-list">
          {CONFIG.canciones.lista.map((cancion) => {
            const estaSonando =
              reproduciendo && cancionActiva?.id === cancion.id;

            return (
              <article key={cancion.id} className="vinyl-card">
                <div className="vinyl-art-wrap">
                  <div
                    className={`vinyl-disc ${estaSonando ? "spinning" : ""}`}
                    aria-hidden="true"
                  />
                  <img
                    src={cancion.portada}
                    alt={`Portada de ${cancion.titulo}`}
                    className="vinyl-cover"
                    loading="lazy"
                  />
                </div>

                <div className="vinyl-info">
                  <h3 className="vinyl-title">{cancion.titulo}</h3>
                  <p className="vinyl-artist">{cancion.artista}</p>
                  <p className="vinyl-note">“{cancion.dedicatoria}”</p>

                  <div className="vinyl-actions">
                    <button
                      type="button"
                      className="btn-rock btn-rock-primary"
                      onClick={() => toggleCancion(cancion)}
                    >
                      {estaSonando ? <Pause size={13} /> : <Play size={13} />}
                      {estaSonando ? "Pausar vinilo" : "Girar vinilo"}
                    </button>

                    {cancion.enlaceExterno && (
                      <a
                        href={cancion.enlaceExterno}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-rock btn-rock-outline"
                      >
                        <Music size={13} />
                        {cancion.plataforma || "Escuchar"}
                        <ExternalLink size={11} />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. GALERÍA "NUESTROS RECUERDOS" (POLAROIDS) */}
      <section aria-labelledby="titulo-recuerdos">
        <div className="section-header">
          <h2 id="titulo-recuerdos" className="section-title">
            {CONFIG.recuerdos.tituloSeccion}
          </h2>
          <p className="section-subtitle">{CONFIG.recuerdos.subtitulo}</p>
        </div>

        <div className="polaroid-grid">
          {CONFIG.recuerdos.fotos.map((foto) => (
            <div key={foto.id} className="polaroid-hang-wrap">
              <div
                className="polaroid-string"
                style={{ height: foto.largoHilo || "28px" }}
                aria-hidden="true"
              />
              <div className="binder-clip" aria-hidden="true" />
              <div
                className="polaroid-card"
                style={{ transform: `rotate(${foto.inclinacion})` }}
                onClick={() => setFotoAmpliada(foto)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setFotoAmpliada(foto);
                }}
              >
                <img
                  src={foto.imagen}
                  alt={foto.descripcion || `Recuerdo ${foto.id}`}
                  className="polaroid-img"
                  loading="lazy"
                />
                {foto.descripcion && (
                  <p className="polaroid-caption">{foto.descripcion}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. NOTAS ADHESIVAS ("DETALLITOS QUE AMO DE TI") */}
      <section aria-labelledby="titulo-detallitos">
        <div className="section-header">
          <h2 id="titulo-detallitos" className="section-title">
            {CONFIG.detallitos.tituloSeccion}
          </h2>
          <p className="section-subtitle">{CONFIG.detallitos.subtitulo}</p>
        </div>

        <div className="notes-grid">
          {CONFIG.detallitos.notas.map((nota, idx) => (
            <div
              key={idx}
              className={`sticky-note note-${nota.color}`}
              style={{ transform: `rotate(${nota.inclinacion})` }}
            >
              <div
                className="washi-tape washi-crema"
                style={{
                  top: "-9px",
                  left: "50%",
                  width: "62px",
                  height: "18px",
                  transform: "translateX(-50%)",
                }}
              />
              <p>{nota.texto}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer-text">{CONFIG.footer.texto}</footer>

      {/* MINI-REPRODUCTOR FLOTANTE INFERIOR */}
      {cancionActiva && (
        <aside className="mini-player" aria-label="Mini reproductor de música">
          <img
            src={cancionActiva.portada}
            alt={cancionActiva.titulo}
            className={`mini-disc ${reproduciendo ? "spinning" : ""}`}
          />
          <div className="mini-info">
            <div className="mini-title">{cancionActiva.titulo}</div>
            <div className="mini-artist">{cancionActiva.artista}</div>
          </div>
          {cancionActiva.enlaceExterno && (
            <a
              href={cancionActiva.enlaceExterno}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-rock btn-rock-outline"
              style={{ padding: "5px 10px", fontSize: "0.7rem" }}
            >
              Abrir
            </a>
          )}
          <button
            type="button"
            className="mini-play-btn"
            onClick={() => toggleCancion(cancionActiva)}
            aria-label={reproduciendo ? "Pausar" : "Reproducir"}
          >
            {reproduciendo ? <Pause size={16} /> : <Play size={16} />}
          </button>
        </aside>
      )}

      {/* MODAL DE LA CARTA (HOJA DE CUADERNO RAYADA) */}
      {cartaAbierta && (
        <div
          className="modal-backdrop"
          onClick={() => setCartaAbierta(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Carta de aniversario"
        >
          <div className="letter-paper" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setCartaAbierta(false)}
              aria-label="Cerrar carta"
            >
              <X size={18} />
            </button>

            <h3 className="letter-heading">{CONFIG.carta.encabezadoCarta}</h3>
            <p className="letter-date">{CONFIG.carta.fechaCarta}</p>

            <div className="letter-body">
              {CONFIG.carta.parrafos.map((parrafo, i) => (
                <p key={i}>{parrafo}</p>
              ))}
            </div>

            <div className="letter-sign">
              <div>{CONFIG.carta.despedida}</div>
              <div>{CONFIG.carta.firma}</div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL DE POLAROID AMPLIADA */}
      {fotoAmpliada && (
        <div
          className="modal-backdrop"
          onClick={() => setFotoAmpliada(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Foto ampliada"
        >
          <div
            className="polaroid-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="modal-close-btn"
              onClick={() => setFotoAmpliada(null)}
              aria-label="Cerrar foto"
              style={{ position: "absolute", top: "-12px", right: "-12px" }}
            >
              <X size={18} />
            </button>
            <img
              src={fotoAmpliada.imagen}
              alt={fotoAmpliada.descripcion}
              className="polaroid-modal-img"
            />
            <p className="polaroid-caption" style={{ fontSize: "1.35rem" }}>
              {fotoAmpliada.descripcion}
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

export default App;
