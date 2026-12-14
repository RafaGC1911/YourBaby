/*
Importo jsonwebtoken para comprobar que el token recibido
es válido y que no ha caducado.
*/
let jwt = require("jsonwebtoken");
let conexion = require("../configuracion/base_datos");

//Middleware para comprobar la autenticación y el estado actual de la cuenta
let verificarToken = async (req, res, next) => {
  try {
    //Obtengo el token que el navegador envía mediante la cookie
    let token = req.cookies.token;

    if (!token) {
      return res.status(401).json({
        message: "Debes iniciar sesión para acceder a esta sección",
      });
    }

    //Verifico la firma y la fecha de caducidad del JWT
    let datosToken = jwt.verify(token, process.env.JWT_SECRET);

    /*
    Consulto MySQL en cada petición protegida.
    Así no dependo del rol guardado antiguamente en el JWT y puedo
    bloquear una cuenta o cambiar sus permisos sin esperar 24 horas.
    */
    let [usuarios] = await conexion.promise().query(
      "SELECT id, nombre_usuario, rol, activo FROM usuarios WHERE id = ?",
      [datosToken.id],
    );

    //Si la cuenta ya no existe o está desactivada, rechazo la petición
    if (usuarios.length === 0 || Number(usuarios[0].activo) !== 1) {
      return res.status(401).json({
        message: "La cuenta no está disponible",
      });
    }

    //Guardo los datos actuales de MySQL para los siguientes middlewares
    req.usuario = usuarios[0];

    //Permito que la petición continúe
    next();
  } catch (error) {
    console.error("Error al comprobar la sesión:", error);
    return res.status(401).json({
      message: "La sesión no es válida o ha caducado",
    });
  }
};

//Exporto el middleware para utilizarlo en las rutas protegidas
module.exports = verificarToken;
