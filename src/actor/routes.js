import express from "express";

export function ActorRoutes(controller) {
  const router = express.Router();

  router.post("/actor", controller.handleInsertActorRequest);
  router.get("/actores", controller.handleGetActoresRequest);
  router.get("/actor/:id", controller.handleGetActorByIdRequest);
  router.get("/actor/:pelicula", controller.handleGetActoresByPeliculaRequest);

  return router;
}
