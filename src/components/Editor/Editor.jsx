import Readme from "../../pages/Readme";
import Inicio from "../../pages/Inicio";
import SobreMi from "../../pages/SobreMi";
import Proyectos from "../../pages/Proyectos";
import Habilidades from "../../pages/Habilidades";
import Contacto from "../../pages/Contacto";

import "./Editor.css";

export default function Editor({ activeTab }) {
  const renderContent = () => {
    switch (activeTab) {
      case "README.md":
        return <Readme />;

      case "inicio.jsx":
        return <Inicio />;

      case "sobre-mi.jsx":
        return <SobreMi />;

      case "proyectos.jsx":
        return <Proyectos />;

      case "habilidades.jsx":
        return <Habilidades />;

      case "contacto.jsx":
        return <Contacto />;

      default:
        return (
          <div className="editor__empty">
            <p>Abre un archivo desde el Explorador.</p>
          </div>
        );
    }
  };

  return <div className="editor">{renderContent()}</div>;
}
