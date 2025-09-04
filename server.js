import express from "express";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// File upload setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "public/uploads"),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

let polaroids = []; // store polaroids (name, about, img)

// Serve index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Handle form submission
app.post("/add", upload.single("profilePic"), (req, res) => {
  const { name, about } = req.body;
  const imgPath = "/uploads/" + req.file.filename;

  const newPolaroid = { name, about, img: imgPath };
  polaroids.push(newPolaroid);

  res.redirect("/");
});

// API to fetch polaroids
app.get("/polaroids", (req, res) => {
  res.json(polaroids);
});

app.listen(3000, () =>
  console.log("Server running at http://localhost:3000")
);
