export default function Proyectos() {

  const proyectos = [
    {
      nombre: "Chatbot Venta WhatsApp",
      descripcion: "Chatbot conectado a WhatsApp Business con catálogo, respuestas automáticas e integración con Google Sheets.",
      tecnologias: ["Node.js", "Express", "OpenAI API", "Google Sheets", "Render"]
    },
    {
      nombre: "CarpinteríaProyect",
      descripcion: "Sistema web de venta de muebles con catálogo, categorías, carrito y panel administrativo.",
      tecnologias: ["Spring Boot", "Angular", "MySQL", "TailwindCSS"]
    },
    {
      nombre: "Clínica Citas App",
      descripcion: "Aplicación móvil Android para registrar pacientes y gestionar citas médicas.",
      tecnologias: ["Java", "Android Studio", "SQLite"]
    },
    {
      nombre: "Grupo Da’Vinci Web",
      descripcion: "Landing page informativa para academia educativa con formulario de contacto.",
      tecnologias: ["React", "Vite", "CSS"]
    },
    {
      nombre: "Sistema CRUD Académico",
      descripcion: "Sistema CRUD con autenticación y roles.",
      tecnologias: ["C#", "SQL Server"]
    }
  ];

  return (
    <section className="proyectos">

      {proyectos.map((p, i) => (
        <div key={i} className="proyecto-card">

          <h3>{p.nombre}</h3>

          <p>{p.descripcion}</p>

          <div className="tecs">
            {p.tecnologias.map((t, j) => (
              <span key={j} className="tag">{t}</span>
            ))}
          </div>

        </div>
      ))}

    </section>
  );
}
