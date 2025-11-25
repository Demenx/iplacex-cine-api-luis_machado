import { MongoClient } from "mongodb";

const uri = "mongodb+srv://luismachadom_db_user:NrdtpRXUTQ4bE1kP@cluster-spring.ndm8ur5.mongodb.net/?retryWrites=true&w=majority";
const client = new MongoClient(uri);

export async function connectDB() {
  try {
    await client.connect();
    console.log("✅ Conectado exitosamente a MongoDB Atlas");
    return client.db("cine-db");
  } catch (err) {
    console.error("❌ Error al conectar con MongoDB Atlas:", err);
    process.exit(1);
  }
}
