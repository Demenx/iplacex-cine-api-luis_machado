import express from "express";

export function PeliculaRoutes(controller) {
  const router = express.Router();

  router.post("/pelicula", controller.handleInsertPeliculaRequest);
  router.get("/peliculas", controller.handleGetPeliculasRequest);
  router.get("/pelicula/:id", controller.handleGetPeliculaByIdRequest);
  router.put("/pelicula/:id", controller.handleUpdatePeliculaByIdRequest);
  router.delete("/pelicula/:id", controller.handleDeletePeliculaByIdRequest);

  return router;
}
