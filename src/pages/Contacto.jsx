import Card from "../components/Cards/Card";

export default function Contacto() {
  return (
    <div>
      <h2>Contacto</h2>

      <Card title="Enviame un mensaje">
        <form>
          <input type="text" placeholder="Nombre" />
          <br /><br />
          <input type="email" placeholder="Correo electrónico" />
          <br /><br />
          <textarea placeholder="Mensaje"></textarea>
          <br /><br />
          <button type="button">Enviar mensaje</button>
        </form>
      </Card>

      <Card title="Contacto directo">
        <p>Email: impalet@gmail.com</p>
        <p>Teléfono: 910 682 773</p>
      </Card>
    </div>
  );
}
