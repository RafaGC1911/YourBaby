//Middleware para comprobar que el usuario tiene permisos de administrador
let verificarAdmin = (req, res, next) => {
  //Compruebo el rol que el middleware de autenticación ha consultado en MySQL
  if (!req.usuario || req.usuario.rol !== "admin") {
    return res.status(403).json({
      message: "No tienes permisos para realizar esta operación",
    });
  }

  //Permito continuar únicamente a las cuentas administradoras
  next();
};

//Exporto el middleware para proteger las rutas de administración
module.exports = verificarAdmin;


