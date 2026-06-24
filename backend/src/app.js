const express = require("express");
const cors = require("cors");
const connectDB = require("./config/database");
const { port } = require("./config/env");
// Mengimpor rute
const createDefaultAdmin = require("./seed/adminSeed");
const authRoutes = require("./routes/authRoutes");
const guruRoutes = require("./routes/guruRoutes");
const kelasRoutes = require("./routes/kelasRoutes");
const siswaRoutes = require("./routes/siswaRoutes");
const mataPelajaranRoutes = require("./routes/mataPelajaran");
const nilaiRoutes = require("./routes/nilai");
const absensiRoutes = require("./routes/absensiRoutes");
const pelanggaranRoutes = require("./routes/pelanggaranRoutes");
const creditPointRoutes = require("./routes/creditPointRoutes");

const dotenv = require("dotenv");
dotenv.config();

const app = express();

connectDB();
createDefaultAdmin();

app.use(cors());
app.use(express.json());

// Menggunakan rute
app.get("/ping", (req, res) => {
  res.status(200).json({ message: "Pong!" });
});
app.use("/api/auth", authRoutes);
app.use("/api/guru", guruRoutes);
app.use("/api/kelas", kelasRoutes);
app.use("/api/siswa", siswaRoutes);
app.use("/api/mapel", mataPelajaranRoutes);
app.use("/api/nilai", nilaiRoutes);
app.use("/api/absensi", absensiRoutes);
app.use("/api/pelanggaran", pelanggaranRoutes);
app.use("/api/credit-point", creditPointRoutes);

// Menjalankan server
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
