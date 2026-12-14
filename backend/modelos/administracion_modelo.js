//Importo la conexión a MySQL para gestionar las cuentas de YourBaby
let conexion = require("../configuracion/base_datos");

//Obtengo los datos públicos de todas las cuentas, sin consultar nunca sus contraseñas
let obtenerUsuarios = () => {
  let sql =
    "SELECT id, nombre_usuario, correo_electronico, rol, activo FROM usuarios ORDER BY id ASC";
  return conexion.promise().query(sql);
};

//Busco una cuenta por su identificador para comprobar sus permisos y su estado
let obtenerUsuarioPorId = (id) => {
  let sql =
    "SELECT id, nombre_usuario, correo_electronico, rol, activo FROM usuarios WHERE id = ?";
  return conexion.promise().query(sql, [id]);
};

//Cuento los administradores activos para impedir que se desactive el último
let contarAdministradoresActivos = () => {
  let sql =
    "SELECT COUNT(*) AS total FROM usuarios WHERE rol = 'admin' AND activo = 1";
  return conexion.promise().query(sql);
};

//Actualizo el estado de una cuenta sin borrar sus datos ni sus registros familiares
let actualizarEstadoUsuario = (id, activo) => {
  let sql = "UPDATE usuarios SET activo = ? WHERE id = ?";
  return conexion.promise().query(sql, [activo, id]);
};

//Exporto las consultas para utilizarlas desde el controlador de administración
module.exports = {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  contarAdministradoresActivos,
  actualizarEstadoUsuario,
};
