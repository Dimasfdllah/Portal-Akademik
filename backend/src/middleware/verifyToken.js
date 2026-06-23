const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Guru = require("../models/Guru");
const { jwtSecret } = require("../config/env");

const verifyToken = (req, res, next) => {
  const token = req.header("Authorization")?.replace("Bearer ", "");

  if (!token) {
    return res
      .status(403)
      .json({ message: "Akses ditolak. Token tidak ditemukan." });
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);

    req.user = { id: decoded.id };

    next();
  } catch (error) {
    return res.status(401).json({ message: "Token tidak valid." });
  }
};

// Middleware untuk memeriksa apakah pengguna adalah admin
const isAdmin = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);

    if (user && user.role === "admin") {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: "Akses ditolak, Anda bukan admin",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan",
      error: error.message,
    });
  }
};

// Middleware untuk memeriksa apakah pengguna adalah guru
const isGuru = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);

    if (user && user.role === "guru") {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: "Akses ditolak, Anda bukan guru",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan",
      error: error.message,
    });
  }
};

const isWaliKelas = async (req, res, next) => {
  try {
    const guru = await Guru.findOne({
      user: req.user.id,
    });

    if (!guru) {
      return res.status(404).json({
        success: false,
        message: "Data guru tidak ditemukan",
      });
    }

    if (guru.jenis_guru !== "wali_kelas") {
      return res.status(403).json({
        success: false,
        message: "Akses hanya untuk wali kelas",
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


const isGuruMapel = async (req, res, next) => {
  try {
    const guru = await Guru.findOne({
      user: req.user.id,
    });

    if (!guru) {
      return res.status(404).json({
        success: false,
        message: "Data guru tidak ditemukan",
      });
    }

    if (guru.jenis_guru !== "guru_mapel") {
      return res.status(403).json({
        success: false,
        message: "Akses hanya untuk guru mapel",
      });
    }

    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const isSiswa = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId);

    if (user && user.role === "siswa") {
      return next();
    }

    return res.status(403).json({
      success: false,
      message: "Akses ditolak, Anda bukan siswa",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Terjadi kesalahan",
      error: error.message,
    });
  }
};

const authorize = (...roles) => {
  return async (req, res, next) => {
    try {
      const user = await User.findById(req.user.id);

      if (!user) {
        return res.status(404).json({
          success: false,
          message: "User tidak ditemukan",
        });
      }

      if (!roles.includes(user.role)) {
        return res.status(403).json({
          success: false,
          message: "Akses ditolak",
        });
      }

      req.currentUser = user;

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
};

const authorizeGuru = (...jenisGuru) => {
  return async (req, res, next) => {
    try {
      const guru = await Guru.findOne({
        user: req.user.id,
      });

      if (!guru) {
        return res.status(404).json({
          success: false,
          message: "Data guru tidak ditemukan",
        });
      }

      if (!jenisGuru.includes(guru.jenis_guru)) {
        return res.status(403).json({
          success: false,
          message: "Akses ditolak",
        });
      }

      req.guru = guru;

      next();
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };
};

module.exports = {
  verifyToken,
  authorize,
  authorizeGuru,
  isAdmin,
  isGuru,
  isGuruMapel,
  isWaliKelas,
  isSiswa,
};
