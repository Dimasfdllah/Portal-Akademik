const User = require("../models/User");
const Guru = require("../models/Guru");

const guruController = {};

guruController.createGuru = async (req, res) => {
  try {
    const {
      username,
      password,
      nip,
      nama,
      email,
      jenis_kelamin,
      agama,
      tanggal_lahir,
      status,
      jabatan,
      no_telepon,
      bidang_studi,
    } = req.body;

    if (
      !username ||
      !password ||
      !nip ||
      !nama ||
      !email ||
      !jenis_kelamin ||
      !no_telepon ||
      !agama ||
      !tanggal_lahir ||
      !status ||
      !jabatan ||
      !bidang_studi
    ) {
      return res.status(400).json({
        success: false,
        message: "Semua field wajib diisi",
      });
    }

    const existingUser = await User.findOne({ username });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Username sudah digunakan",
      });
    }

    const existingGuru = await Guru.findOne({ nip });

    if (existingGuru) {
      return res.status(400).json({
        success: false,
        message: "NIP sudah digunakan",
      });
    }

    const user = await User.create({
      username,
      password,
      role: "guru",
    });

    const guru = await Guru.create({
      user: user._id,
      nip,
      nama,
      jenis_kelamin,
      agama,
      tanggal_lahir,
      email,
      kelas,
      no_telepon,
      status,
      tanggal_mulai_bekerja,
      bidang_studi,
      jabatan,
      alamat_lengkap,
    });

    return res.status(201).json({
      success: true,
      message: "Guru berhasil ditambahkan",
      data: guru,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

guruController.getAllGuru = async (req, res) => {
  try {
    const guru = await Guru.find({
      isDeleted: false,
    })
      .populate("user", "username role")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: guru.length,
      data: guru,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

guruController.getGuruById = async (req, res) => {
  try {
    const guru = await Guru.findById(req.params.id).populate(
      "user",
      "username role",
    );

    if (!guru) {
      return res.status(404).json({
        success: false,
        message: "Guru tidak ditemukan",
      });
    }

    return res.status(200).json({
      success: true,
      data: guru,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

guruController.updateGuru = async (req, res) => {
  try {
    const guru = await Guru.findById(req.params.id);

    if (!guru) {
      return res.status(404).json({
        success: false,
        message: "Guru tidak ditemukan",
      });
    }

    const updateData = {
      nama: req.body.nama,
      jenis_kelamin: req.body.jenis_kelamin,
      agama: req.body.agama,
      tanggal_lahir: req.body.tanggal_lahir,
      email: req.body.email,
      kelas: req.body.kelas,
      no_telepon: req.body.no_telepon,
      status: req.body.status,
      tanggal_mulai_bekerja: req.body.tanggal_mulai_bekerja,
      bidang_studi: req.body.bidang_studi,
      jabatan: req.body.jabatan,
      alamat_lengkap: req.body.alamat_lengkap,
    };

    if (req.file) {
      updateData.image = req.file.path;
    }

    const updatedGuru = await Guru.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      },
    );

    return res.status(200).json({
      success: true,
      message: "Data guru berhasil diperbarui",
      data: updatedGuru,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

guruController.deleteGuru = async (req, res) => {
  try {
    const guru = await Guru.findById(req.params.id);

    if (!guru) {
      return res.status(404).json({
        success: false,
        message: "Guru tidak ditemukan",
      });
    }

    guru.isDeleted = true;
    await guru.save();

    return res.status(200).json({
      success: true,
      message: "Guru berhasil dihapus",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = guruController;
