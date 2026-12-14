//Cargo las variables de entorno del archivo .env
require("dotenv").config();

//Importo Express para crear el servidor
let express = require("express");
let cors = require("cors");
let cookieParser = require("cookie-parser");
let app = express();
let port = 3000;

//Permito peticiones desde React y acepto el envío de cookies
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true,
}));

//Preparo Express para leer cookies y recibir datos JSON
app.use(cookieParser());
app.use(express.json());

//Importo los enrutadores de cada parte de la aplicación
let bebesRutas = require("./rutas/bebes_rutas");
let alimentacionesRutas = require("./rutas/alimentaciones_rutas");
let suenosRutas = require("./rutas/suenos_rutas");
let panalesRutas = require("./rutas/panales_rutas");
let pesosRutas = require("./rutas/pesos_rutas");
let usuariosRutas = require("./rutas/usuarios_rutas");
let administracionRutas = require("./rutas/administracion_rutas");

//Relaciono cada URL principal con su enrutador correspondiente
app.use("/api/bebes", bebesRutas);
app.use("/api/alimentaciones", alimentacionesRutas);
app.use("/api/suenos", suenosRutas);
app.use("/api/panales", panalesRutas);
app.use("/api/pesos", pesosRutas);
app.use("/api/auth", usuariosRutas);

//Agrupo las funciones de gestión de cuentas bajo una ruta exclusiva
app.use("/api/admin", administracionRutas);

//Pongo el servidor Express a escuchar en el puerto 3000
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});
