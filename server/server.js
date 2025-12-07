import express from 'express';
import url from 'url';
import path from 'path';
import 'dotenv/config';

const PORT = process.env.PORT;
const app = express();



import authRouter from './routes/AuthenticationRouter.js';

const __dirname = path.dirname(url.fileURLToPath(import.meta.url));

app.use(express.json());
app.use(express.urlencoded());
app.use(express.static(path.join(__dirname, "../", "client", "public")));



app.use('/authentication', authRouter);
app.post("/signup", (req, res) => {
  const { username, password } = req.body;

  try {
    const stmt = db.prepare(
      "INSERT INTO Users (UserName, Password) VALUES (?, ?)"
    );
    const result = stmt.run(username, password);

    res.json({
      success: true,
      userID: result.lastInsertRowid
    });
  } catch (err) {
    res.status(400).json({
      success: false,
      error: "username_taken"
    });
  }
});


app.listen(PORT, ()=> console.log(`http://localhost:${PORT}`));