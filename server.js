import express from "express";
import cors from "cors";
import { connectDB } from "./src/common/db.js";
import { PeliculaController } from "./src/pelicula/controller.js";
import { PeliculaRoutes } from "./src/pelicula/routes.js";
import { ActorController } from "./src/actor/controller.js";
import { ActorRoutes } from "./src/actor/routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

app.get("/", (req, res) => {
  res.send("Bienvenido al cine Iplacex");
});

const db = await connectDB();

if (db) {
  app.use("/api", PeliculaRoutes(PeliculaController(db)));
  app.use("/api", ActorRoutes(ActorController(db)));

  app.listen(PORT, () => console.log(`🎥 Servidor escuchando en puerto ${PORT}`));
}
