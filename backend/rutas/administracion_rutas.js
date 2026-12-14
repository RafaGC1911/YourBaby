//Importo Express para crear las rutas del panel de administración
let express = require("express");
let router = express.Router();

//Importo los dos controles de seguridad que necesito para estas rutas
let verificarToken = require("../middleware/autenticacion");
let verificarAdmin = require("../middleware/administracion");

//Importo las funciones que gestionan las cuentas
let {
  listarUsuarios,
  cambiarEstadoUsuario,
} = require("../controladores/administracion_controlador");

//Exijo una sesión válida antes de comprobar los permisos de administrador
router.use(verificarToken);
router.use(verificarAdmin);

//Consulto todas las cuentas registradas
router.get("/usuarios", listarUsuarios);

//Cambio el estado de una cuenta concreta
router.patch("/usuarios/:id/estado", cambiarEstadoUsuario);

//Exporto las rutas para incorporarlas al servidor principal
module.exports = router;
