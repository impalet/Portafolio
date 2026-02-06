export default function Habilidades() {

  const frontend = [
    "HTML5",
    "CSS3",
    "JavaScript",
    "React",
    "Angular",
    "TailwindCSS",
    "Bootstrap",
    "Vite"
  ];

  const backend = [
    "Java",
    "Spring Boot",
    "Node.js",
    "Express",
    "C#",
    "ASP.NET",
    "Python",
    "API REST",
    "JWT",
    "MongoDB",
    "MySQL",
    "SQL Server"
  ];

  const herramientas = [
    "Git",
    "GitHub",
    "VS Code",
    "IntelliJ IDEA",
    "Android Studio",
    "Postman",
    "Docker",
    "Render",
    "Vercel",
    "Figma",
    "Canva"
  ];

  return (
    <section className="habilidades">

      <h2>Frontend</h2>
      <div className="grid">
        {frontend.map((h, i) => (
          <span key={i} className="tag">{h}</span>
        ))}
      </div>

      <h2>Backend</h2>
      <div className="grid">
        {backend.map((h, i) => (
          <span key={i} className="tag">{h}</span>
        ))}
      </div>

      <h2>Herramientas</h2>
      <div className="grid">
        {herramientas.map((h, i) => (
          <span key={i} className="tag">{h}</span>
        ))}
      </div>

    </section>
  );
}
