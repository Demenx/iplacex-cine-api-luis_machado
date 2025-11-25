import { ObjectId } from "mongodb";

export function ActorController(db) {
  const actorCollection = db.collection("actores");
  const peliculaCollection = db.collection("peliculas");

  return {
    async handleInsertActorRequest(req, res) {
      try {
        const actor = req.body;
        const pelicula = await peliculaCollection.findOne({ nombre: actor.idPelicula });
        if (!pelicula) return res.status(404).json({ error: "Película no encontrada" });
        actor.idPelicula = pelicula._id.toString();

        const result = await actorCollection.insertOne(actor);
        res.status(201).json(result);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    },

    async handleGetActoresRequest(req, res) {
      try {
        const actores = await actorCollection.find().toArray();
        res.status(200).json(actores);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    },

    async handleGetActorByIdRequest(req, res) {
      try {
        const id = new ObjectId(req.params.id);
        const actor = await actorCollection.findOne({ _id: id });
        if (!actor) return res.status(404).json({ error: "Actor no encontrado" });
        res.json(actor);
      } catch {
        res.status(400).json({ error: "Id mal formado" });
      }
    },

    async handleGetActoresByPeliculaRequest(req, res) {
      try {
        const idPelicula = req.params.pelicula;
        const actores = await actorCollection.find({ idPelicula }).toArray();
        res.json(actores);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    }
  };
}
