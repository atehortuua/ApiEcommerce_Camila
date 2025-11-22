import express from 'express'
import cors from 'cors'
import path from 'path'
import mongoose from 'mongoose'
import { fileURLToPath } from 'url';

// Crear __filename y __dirname para ES Modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

mongoose.Promise = global.Promise;

const dbUrl = "mongodb://localhost:27017/ecommerce_Camila";

// ❗ Conexión correcta para Mongoose 7/8
mongoose.connect(dbUrl)
  .then(() => console.log("Conectado a la base de datos en el puerto 27017"))
  .catch(err => console.log(err));

const app = express();
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static(path.resolve(__dirname, './api_ecommerce/public')));


app.set('port', process.env.PORT || 3000);

app.listen(app.get('port'), () => {
  console.log("EL SERVIDOR CORRIENDO EN EL PUERTO 3000");
});

