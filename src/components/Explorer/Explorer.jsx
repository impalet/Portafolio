import "./Explorer.css";

import reactIcon from "../assets/icons/react.svg";
import componentIcon from "../assets/icons/component.svg";
import folderIcon from "../assets/icons/folder.svg";
import mailIcon from "../assets/icons/mail.svg";
import rayoIcon from "../assets/icons/rayo.svg";
import fileIcon from "../assets/icons/descarga.svg";


export default function Explorer({ openFile }) {
  const files = [
    "README.md",
    "inicio.jsx",
    "sobre-mi.jsx",
    "proyectos.jsx",
    "habilidades.jsx",
    "contacto.jsx",
  ];

  const getIcon = (file) => {
    if (file === "README.md") return fileIcon;
    if (file === "contacto.jsx") return mailIcon;
    if (file === "inicio.jsx") return componentIcon;
    if (file === "habilidades.jsx") return rayoIcon;
    if (file === "proyectos.jsx") return folderIcon;
    if (file.endsWith(".jsx")) return reactIcon;
    return componentIcon;
  };

  return (
    <div className="explorer">
      <h4 className="explorer-title">PORTAFOLIO</h4>

      {files.map((file) => (
        <div
          key={file}
          className="explorer-item"
          onClick={() => openFile(file)}
        >
          <img src={getIcon(file)} alt="" className="explorer-icon" />
          <span>{file}</span>
        </div>
      ))}
    </div>
  );
}
