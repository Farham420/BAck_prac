import app from "./src/app.js"
import ConnectDb from "./src/db/db.js"
ConnectDb()

const PORT =3500
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});