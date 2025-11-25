import { ObjectId } from "mongodb";

export function PeliculaController(db) {
  const peliculaCollection = db.collection("peliculas");

  return {
    async handleInsertPeliculaRequest(req, res) {
      try {
        const pelicula = req.body;
        const result = await peliculaCollection.insertOne(pelicula);
        res.status(201).json(result);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    },

    async handleGetPeliculasRequest(req, res) {
      try {
        const peliculas = await peliculaCollection.find().toArray();
        res.status(200).json(peliculas);
      } catch (err) {
        res.status(500).json({ error: err.message });
      }
    },

    async handleGetPeliculaByIdRequest(req, res) {
      try {
        const id = new ObjectId(req.params.id);
        const pelicula = await peliculaCollection.findOne({ _id: id });
        if (!pelicula) return res.status(404).json({ error: "Película no encontrada" });
        res.json(pelicula);
      } catch {
        res.status(400).json({ error: "Id mal formado" });
      }
    },

    async handleUpdatePeliculaByIdRequest(req, res) {
      try {
        const id = new ObjectId(req.params.id);
        const result = await peliculaCollection.updateOne({ _id: id }, { $set: req.body });
        if (result.matchedCount === 0) return res.status(404).json({ error: "Película no encontrada" });
        res.json({ mensaje: "Película actualizada" });
      } catch {
        res.status(400).json({ error: "Id mal formado" });
      }
    },

    async handleDeletePeliculaByIdRequest(req, res) {
      try {
        const id = new ObjectId(req.params.id);
        const result = await peliculaCollection.deleteOne({ _id: id });
        if (result.deletedCount === 0) return res.status(404).json({ error: "Película no encontrada" });
        res.json({ mensaje: "Película eliminada" });
      } catch {
        res.status(400).json({ error: "Id mal formado" });
      }
    }
  };
}
