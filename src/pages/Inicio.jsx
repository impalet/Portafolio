import "./inicio.css";
import foto from "../components/assets/icons/foto.jpg";


export default function Inicio() {
  const desarrollador = {
    nombre: "Jean Carlos Jesus Sanchez Velayarce",
    titulo: "Desarrollador(a) Full Stack",
    ubicacion: "Lima, Perú",
    disponible: true,
    github: "https://github.com/tuuser",
    linkedin: "https://linkedin.com/in/tuuser",
    foto,// <-- pon tu foto aquí (public/assets/foto.jpg)
  };

  return (
    <section className="inicio">
      {/* “Editor” top area con ejemplo de código */}
      <div className="inicio__editor">
        <div className="inicio__editorInner">
          <div className="inicio__avatarWrap">
            <img className="inicio__avatar" src={desarrollador.foto} alt="Foto" />
          </div>

          <pre className="inicio__code">
{`const desarrollador = {
  nombre: "${desarrollador.nombre}",
  titulo: "${desarrollador.titulo}",
  ubicacion: "${desarrollador.ubicacion}",
  disponible: ${desarrollador.disponible},
}`}
          </pre>
        </div>
      </div>

      {/* Tarjeta principal */}
      <div className="inicio__card">
        <h2 className="inicio__title">{desarrollador.titulo}</h2>

        <p className="inicio__desc">
          Soy desarrollador(a) apasionado(a) enfocado(a) en crear aplicaciones web modernas y eficientes.
          Con experiencia en React, TypeScript y desarrollo backend, me encanta transformar ideas en
          productos funcionales. Siempre estoy dispuesto(a) a aprender nuevas tecnologías y colaborar
          con equipos talentosos.
        </p>

        <div className="inicio__buttons">
          <a className="btn btn--ghost" href={desarrollador.github} target="_blank" rel="noreferrer">
            <span className="btn__icon">⌂</span> GitHub
          </a>

          <a className="btn btn--primary" href={desarrollador.linkedin} target="_blank" rel="noreferrer">
            <span className="btn__icon">in</span> LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
