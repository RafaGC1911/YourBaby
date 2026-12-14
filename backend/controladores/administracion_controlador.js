//Importo las consultas necesarias para gestionar las cuentas desde MySQL
let {
  obtenerUsuarios,
  obtenerUsuarioPorId,
  contarAdministradoresActivos,
  actualizarEstadoUsuario,
} = require("../modelos/administracion_modelo");

//Devuelvo el listado de cuentas sin incluir información confidencial
let listarUsuarios = async (req, res) => {
  try {
    //Consulto únicamente los campos necesarios para administrar las cuentas
    let [usuarios] = await obtenerUsuarios();

    return res.status(200).json({
      message: "Usuarios obtenidos correctamente",
      data: usuarios,
    });
  } catch (error) {
    console.error("Error al consultar los usuarios:", error);
    return res.status(500).json({
      message: "No se pudo obtener el listado de usuarios",
    });
  }
};

//Activo o desactivo una cuenta desde el panel de administración
let cambiarEstadoUsuario = async (req, res) => {
  try {
    //Compruebo que el identificador recibido sea un número entero positivo
    let idUsuario = Number(req.params.id);
    if (!Number.isInteger(idUsuario) || idUsuario <= 0) {
      return res
        .status(400)
        .json({ message: "El identificador del usuario no es válido" });
    }

    //Compruebo que el estado recibido sea expresamente true o false
    let { activo } = req.body;
    if (typeof activo !== "boolean") {
      return res
        .status(400)
        .json({ message: "Debes indicar si la cuenta debe estar activa" });
    }

    //Impido que el administrador pueda bloquear su propia cuenta
    if (idUsuario === Number(req.usuario.id)) {
      return res
        .status(400)
        .json({ message: "No puedes desactivar tu propia cuenta" });
    }

    //Compruebo que la cuenta que quiero modificar exista
    let [usuarios] = await obtenerUsuarioPorId(idUsuario);
    if (usuarios.length === 0) {
      return res
        .status(404)
        .json({ message: "No se ha encontrado la cuenta indicada" });
    }

    let usuarioObjetivo = usuarios[0];

    //Si voy a desactivar un administrador, compruebo que quede otro activo
    if (
      usuarioObjetivo.rol === "admin" &&
      Number(usuarioObjetivo.activo) === 1 &&
      !activo
    ) {
      let [resultado] = await contarAdministradoresActivos();
      if (Number(resultado[0].total) <= 1) {
        return res.status(400).json({
          message: "No puedes desactivar el último administrador activo",
        });
      }
    }

    //Guardo el nuevo estado de la cuenta en la base de datos
    await actualizarEstadoUsuario(idUsuario, activo ? 1 : 0);
    return res.status(200).json({
      message: activo
        ? "La cuenta se ha activado correctamente"
        : "La cuenta se ha desactivado correctamente",
    });
  } catch (error) {
    console.error("Error al cambiar el estado de la cuenta:", error);
    return res
      .status(500)
      .json({ message: "No se pudo modificar el estado de la cuenta" });
  }
};

//Exporto las funciones para utilizarlas desde las rutas de administración
module.exports = { listarUsuarios, cambiarEstadoUsuario };
