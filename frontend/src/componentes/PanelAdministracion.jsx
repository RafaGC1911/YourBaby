import { useEffect, useState } from "react";

//Panel para consultar y gestionar las cuentas de YourBaby
function PanelAdministracion({ usuario, alVolver }) {
  //Guardo las cuentas que devuelve el backend
  let [usuarios, setUsuarios] = useState([]);
  let [cargando, setCargando] = useState(true);
  let [mensaje, setMensaje] = useState("");
  let [tipoMensaje, setTipoMensaje] = useState("error");

  //Solicito el listado protegido de cuentas al servidor
  let cargarUsuarios = async () => {
    try {
      let response = await fetch("http://localhost:3000/api/admin/usuarios", {
        credentials: "include",
      });
      let datos = await response.json();

      if (!response.ok) {
        throw new Error(datos.message || "No se pudo cargar el listado");
      }

      setUsuarios(datos.data);
      setMensaje("");
    } catch (error) {
      setTipoMensaje("error");
      setMensaje(error.message || "No se pudo conectar con el servidor");
    } finally {
      setCargando(false);
    }
  };

  //Cargo las cuentas al entrar en el panel
  useEffect(() => {
    cargarUsuarios();
  }, []);

  //Cambio el estado de una cuenta sin eliminar sus datos
  let cambiarEstado = async (id, activo) => {
    try {
      let response = await fetch(
        `http://localhost:3000/api/admin/usuarios/${id}/estado`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ activo }),
        },
      );
      let datos = await response.json();

      if (!response.ok) {
        throw new Error(datos.message || "No se pudo modificar la cuenta");
      }

      setTipoMensaje("exito");
      setMensaje(datos.message);
      await cargarUsuarios();
    } catch (error) {
      setTipoMensaje("error");
      setMensaje(error.message || "No se pudo conectar con el servidor");
    }
  };

  return (
    <section className="panel-administracion">
      <div className="cabecera-seccion">
        <div>
          <h2>Administración de cuentas</h2>
          <p>Sesión iniciada como {usuario.nombre_usuario}</p>
        </div>
        <button type="button" className="boton-cerrar" onClick={alVolver}>
          Volver a mi familia
        </button>
      </div>

      <p>
       Consultar cuentas y activar o desactivar su acceso.
      </p>

      {mensaje && <p className={`mensaje mensaje-${tipoMensaje}`}>{mensaje}</p>}

      {cargando ? (
        <p>Cargando cuentas...</p>
      ) : (
        <div className="tabla-usuarios-contenedor">
          <table className="tabla-usuarios">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Correo electrónico</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((cuenta) => (
                <tr key={cuenta.id}>
                  <td>{cuenta.nombre_usuario}</td>
                  <td>{cuenta.correo_electronico}</td>
                  <td>{cuenta.rol}</td>
                  <td>
                    {Number(cuenta.activo) === 1 ? "Activa" : "Desactivada"}
                  </td>
                  <td>
                    {Number(cuenta.id) === Number(usuario.id) ? (
                      <span>Tu cuenta</span>
                    ) : (
                      <button
                        type="button"
                        className={
                          Number(cuenta.activo) === 1
                            ? "boton-desactivar"
                            : "boton-activar"
                        }
                        onClick={() =>
                          cambiarEstado(cuenta.id, Number(cuenta.activo) !== 1)
                        }
                      >
                        {Number(cuenta.activo) === 1 ? "Desactivar" : "Activar"}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {usuarios.length === 0 && <p>No hay cuentas registradas.</p>}
        </div>
      )}
    </section>
  );
}

export default PanelAdministracion;
