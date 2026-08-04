import { useState } from "react";
import "./profe.css";

const ESTADO_INICIAL = {
  usuario: "",
  contrasena: "",
  edad: "",
  telefono: "",
  ciudad: "",
  interes: "",
  expectativas: "",
};

const INTERESES = [
  "Cálculo diferencial",
  "Álgebra lineal",
  "Física mecánica",
  "Programación (Python / Java)",
  "Química general",
  "Método de estudio",
];

const MAX_EXPECTATIVAS = 300;

export function Registro({ onRegistro }) {
  const [datos, setDatos] = useState(ESTADO_INICIAL);
  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);
  const [verClave, setVerClave] = useState(false);

  function manejarCambio(evento) {
    const { name, value } = evento.target;
    setDatos((previo) => ({ ...previo, [name]: value }));
    setErrores((previo) => ({ ...previo, [name]: undefined }));
    setEnviado(false);
  }

  function validar(valores) {
    const nuevos = {};

    if (valores.usuario.trim().length < 4) {
      nuevos.usuario = "Usa al menos 4 caracteres, sin espacios.";
    } else if (/\s/.test(valores.usuario)) {
      nuevos.usuario = "El nombre de usuario no lleva espacios.";
    }

    if (valores.contrasena.length < 8) {
      nuevos.contrasena = "La contraseña necesita mínimo 8 caracteres.";
    } else if (!/\d/.test(valores.contrasena)) {
      nuevos.contrasena = "Agrega al menos un número.";
    }

    const edad = Number(valores.edad);
    if (!valores.edad) {
      nuevos.edad = "Escribe tu edad.";
    } else if (Number.isNaN(edad) || edad < 15 || edad > 80) {
      nuevos.edad = "Ingresa una edad entre 15 y 80 años.";
    }

    const telefono = valores.telefono.replace(/[\s-]/g, "");
    if (!/^\d{7,10}$/.test(telefono)) {
      nuevos.telefono = "Ingresa entre 7 y 10 dígitos, solo números.";
    }

    if (valores.ciudad.trim().length < 3) {
      nuevos.ciudad = "Escribe la ciudad donde estudias.";
    }

    if (!valores.interes) {
      nuevos.interes = "Elige el área en la que necesitas apoyo.";
    }

    if (valores.expectativas.trim().length < 20) {
      nuevos.expectativas = "Cuéntanos un poco más: mínimo 20 caracteres.";
    }

    return nuevos;
  }

  function manejarEnvio(evento) {
    evento.preventDefault();
    const nuevosErrores = validar(datos);
    setErrores(nuevosErrores);

    if (Object.keys(nuevosErrores).length > 0) {
      setEnviado(false);
      return;
    }

    setEnviado(true);
    if (typeof onRegistro === "function") {
      onRegistro(datos);
    }
    setDatos(ESTADO_INICIAL);
  }

  const clase = (campo) => `form-control ${errores[campo] ? "is-invalid" : ""}`;
  const restantes = MAX_EXPECTATIVAS - datos.expectativas.length;

  return (
    <section id="registro" className="p-cuadricula p-seccion">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8 col-xl-7">
            <div className="mb-4">
              <span className="p-etiqueta">Crear cuenta</span>
              <h2 className="h1 mt-3 mb-2">
                Dinos qué estás viendo y te <span className="p-marcador">asignamos monitor</span>.
              </h2>
              <p className="p-lead mb-0">
                Toma dos minutos. Con estos datos armamos tu grupo de estudio y tu plan del semestre.
              </p>
            </div>

            {enviado && (
              <div
                className="alert d-flex align-items-start gap-2 mb-4"
                role="status"
                style={{
                  background: "rgba(18, 184, 134, .08)",
                  border: "1px solid var(--p-aprobado)",
                  color: "var(--p-tinta)",
                  borderRadius: "var(--p-radio)",
                }}
              >
                <span style={{ color: "var(--p-aprobado)" }}>✓</span>
                <span>
                  Cuenta creada. Te escribimos por WhatsApp en menos de 24 horas con el nombre de
                  tu monitor.
                </span>
              </div>
            )}

            <form className="p-formulario" onSubmit={manejarEnvio} noValidate>
              <div className="row g-3">
                {/* Nombre de usuario */}
                <div className="col-md-6">
                  <label className="form-label" htmlFor="usuario">Nombre de usuario</label>
                  <input
                    id="usuario"
                    name="usuario"
                    type="text"
                    className={clase("usuario")}
                    placeholder="juan.mesa"
                    value={datos.usuario}
                    onChange={manejarCambio}
                    autoComplete="username"
                  />
                  {errores.usuario && <div className="invalid-feedback">{errores.usuario}</div>}
                </div>

                {/* Contraseña */}
                <div className="col-md-6">
                  <label className="form-label" htmlFor="contrasena">Contraseña</label>
                  <div className="input-group">
                    <input
                      id="contrasena"
                      name="contrasena"
                      type={verClave ? "text" : "password"}
                      className={clase("contrasena")}
                      placeholder="Mínimo 8 caracteres"
                      value={datos.contrasena}
                      onChange={manejarCambio}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => setVerClave((v) => !v)}
                      aria-label={verClave ? "Ocultar contraseña" : "Mostrar contraseña"}
                    >
                      {verClave ? "Ocultar" : "Ver"}
                    </button>
                    {errores.contrasena && (
                      <div className="invalid-feedback">{errores.contrasena}</div>
                    )}
                  </div>
                  {!errores.contrasena && (
                    <div className="form-text">Usa al menos 8 caracteres e incluye un número.</div>
                  )}
                </div>

                {/* Edad */}
                <div className="col-md-4">
                  <label className="form-label" htmlFor="edad">Edad</label>
                  <input
                    id="edad"
                    name="edad"
                    type="number"
                    min="15"
                    max="80"
                    className={clase("edad")}
                    placeholder="18"
                    value={datos.edad}
                    onChange={manejarCambio}
                  />
                  {errores.edad && <div className="invalid-feedback">{errores.edad}</div>}
                </div>

                {/* Teléfono */}
                <div className="col-md-4">
                  <label className="form-label" htmlFor="telefono">Teléfono</label>
                  <input
                    id="telefono"
                    name="telefono"
                    type="tel"
                    className={clase("telefono")}
                    placeholder="3001234567"
                    value={datos.telefono}
                    onChange={manejarCambio}
                    autoComplete="tel"
                  />
                  {errores.telefono && <div className="invalid-feedback">{errores.telefono}</div>}
                </div>

                {/* Ciudad */}
                <div className="col-md-4">
                  <label className="form-label" htmlFor="ciudad">Ciudad</label>
                  <input
                    id="ciudad"
                    name="ciudad"
                    type="text"
                    className={clase("ciudad")}
                    placeholder="Medellín"
                    value={datos.ciudad}
                    onChange={manejarCambio}
                    autoComplete="address-level2"
                  />
                  {errores.ciudad && <div className="invalid-feedback">{errores.ciudad}</div>}
                </div>

                {/* Intereses */}
                <div className="col-12">
                  <label className="form-label" htmlFor="interes">Área en la que necesitas apoyo</label>
                  <select
                    id="interes"
                    name="interes"
                    className={`form-select ${errores.interes ? "is-invalid" : ""}`}
                    value={datos.interes}
                    onChange={manejarCambio}
                  >
                    <option value="">Elige una opción</option>
                    {INTERESES.map((opcion) => (
                      <option key={opcion} value={opcion}>{opcion}</option>
                    ))}
                  </select>
                  {errores.interes && <div className="invalid-feedback">{errores.interes}</div>}
                </div>

                {/* Expectativas */}
                <div className="col-12">
                  <div className="d-flex justify-content-between align-items-center">
                    <label className="form-label mb-0" htmlFor="expectativas">
                      ¿Qué esperas lograr este semestre?
                    </label>
                    <span className="p-contador">{restantes}</span>
                  </div>
                  <textarea
                    id="expectativas"
                    name="expectativas"
                    rows="4"
                    maxLength={MAX_EXPECTATIVAS}
                    className={`form-control mt-1 ${errores.expectativas ? "is-invalid" : ""}`}
                    placeholder="Ejemplo: quiero entender derivadas antes del segundo parcial y dejar de perder puntos por errores de álgebra."
                    value={datos.expectativas}
                    onChange={manejarCambio}
                  />
                  {errores.expectativas && (
                    <div className="invalid-feedback">{errores.expectativas}</div>
                  )}
                </div>

                <div className="col-12 d-flex flex-wrap align-items-center gap-3 mt-4">
                  <button type="submit" className="p-btn p-btn-principal">
                    Crear mi cuenta
                  </button>
                  <button
                    type="button"
                    className="p-btn p-btn-linea"
                    onClick={() => {
                      setDatos(ESTADO_INICIAL);
                      setErrores({});
                      setEnviado(false);
                    }}
                  >
                    Limpiar
                  </button>
                  <span className="p-contador">Tus datos solo los ve tu monitor.</span>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
