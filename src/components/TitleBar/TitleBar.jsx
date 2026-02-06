import "./TitleBar.css";

export default function TitleBar() {
  return (
    <div className="titlebar">
      <div className="titlebar-left">
        <span className="titlebar-project">PORTAFOLIO</span>
        <span className="titlebar-separator">—</span>
        <span className="titlebar-name">JEAN SANCHEZ DEV.</span>
      </div>

      <div className="titlebar-right">
        <button className="titlebar-btn">─</button>
        <button className="titlebar-btn">□</button>
        <button className="titlebar-btn close">×</button>
      </div>
    </div>
  );
}
