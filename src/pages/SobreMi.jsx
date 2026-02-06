import descargaIcon from "../components/assets/icons/descarga.svg";
import "./sobre-mi.css";

export default function SobreMi() {
  return (
    <section className="sobreMi">

      {/* FORMACION */}
      <div className="sobreMi__card">
        <h3 className="sobreMi__title green">Formación</h3>

        <ul>
          <li>Tecnicatura en Programación Informática</li>
          <li>Desarrollo Web Full Stack</li>
          <li>Backend con Node.js, Express y MongoDB</li>
          <li>Frontend con React, Vite y TypeScript</li>
        </ul>
      </div>

      {/* EXPERIENCIA */}
      <div className="sobreMi__card">
        <h3 className="sobreMi__title blue">Experiencia</h3>

        <p><strong>Desarrollador(a) Full Stack (en progreso)</strong></p>

        <p>
          Experiencia práctica desarrollando proyectos propios, trabajos académicos
          y aplicaciones reales utilizando tecnologías modernas.
        </p>

        <p>
          He trabajado en sistemas web, aplicaciones móviles, chatbots, APIs REST
          y plataformas con autenticación.
        </p>

        <p>
          Muchas horas resolviendo errores, aprendiendo buenas prácticas y mejorando
          la calidad del código 😄
        </p>
      </div>

      {/* INTERESES */}
      <div className="sobreMi__card">
        <h3 className="sobreMi__title purple">Intereses</h3>

        <p>
          Backend, APIs, arquitectura de software, buenas prácticas,
          optimización de rendimiento y aprendizaje continuo.
        </p>
      </div>

      {/* CV */}
      <div className="sobreMi__card">
        <p className="sobreMi__cvText">
          Si quieres conocer más sobre mi experiencia y formación:
        </p>

        <a className="cvBtn" href="/cv/CV.pdf" download>
          <img src={descargaIcon} className="cvBtn__icon" alt="descargar" />
          Descargar CV
        </a>
      </div>

    </section>
  );
}



