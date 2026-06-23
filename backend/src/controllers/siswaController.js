const User = require("../models/User");
const Siswa = require("../models/Siswa");
const Kelas = require("../models/Kelas");

const siswaController = {};

siswaController.createSiswa = async (req, res) => {
  try {
    const {
      username,
      password,
      nis,
      nama,
      jenis_kelamin,
      agama,
      tempat_lahir,
      status_dalam_keluarga,
      sekolah_asal,
      anak_ke,
      tanggal_lahir,
      alamat,
      email,
      no_telepon,
      kelas_id,
      nama_ayah,
      nama_ibu,
      pekerjaan_ayah,
      pekerjaan_ibu,
      alamat_orang_tua,
      no_telepon_orang_tua,
      nama_wali,
      pekerjaan_wali,
      alamat_wali,
      no_telepon_wali,
    } = req.body;

    if (
      !username ||
      !password ||
      !nis ||
      !nama ||
      !jenis_kelamin ||
      !agama ||
      !tempat_lahir ||
      !status_dalam_keluarga ||
      !sekolah_asal ||
      !anak_ke ||
      !tanggal_lahir ||
      !alamat ||
      !kelas_id ||
      !nama_ayah ||
      !nama_ibu ||
      !pekerjaan_ayah ||
      !pekerjaan_ibu ||
      !no_telepon_orang_tua
    ) {
      return res.status(400).json({
        success: false,
        message: "Semua field wajib diisi",
      });
    }

    const existingUser = await User.findOne({
      username,
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "Username sudah digunakan",
      });
    }

    const existingSiswa = await Siswa.findOne({
      nis,
    });

    if (existingSiswa) {
      return res.status(400).json({
        success: false,
        message: "NIS sudah digunakan",
      });
    }

    const kelas = await Kelas.findById(kelas_id);

    if (!kelas) {
      return res.status(404).json({
        success: false,
        message: "Kelas tidak ditemukan",
      });
    }

    const user = await User.create({
      username,
      password,
      role: "siswa",
    });

    const siswa = await Siswa.create({
      user: user._id,
      nis,
      nama,
      image: req.file?.path || null,
      jenis_kelamin,
      agama,
      tempat_lahir,
      tanggal_lahir,
      email,
      kelas_id,
      no_telepon,
      status_dalam_keluarga,
      sekolah_asal,
      anak_ke,
      alamat,
      nama_ayah,
      pekerjaan_ayah,
      nama_ibu,
      pekerjaan_ibu,
      alamat_orang_tua,
      no_telepon_orang_tua,
      nama_wali,
      pekerjaan_wali,
      alamat_wali,
      no_telepon_wali
    });

    return res.status(201).json({
      success: true,
      message: "Siswa berhasil ditambahkan",
      data: siswa,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

siswaController.getAllSiswa = async (req, res) => {
  try {
    const siswa = await Siswa.find({
      isDeleted: false,
    })
      .populate("kelas_id", "nama_kelas")
      .populate("user", "username role")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: siswa.length,
      data: siswa,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

siswaController.getSiswaById = async (req, res) => {
  try {
    const siswa = await Siswa.findById(req.params.id)
      .populate("kelas_id")
      .populate("user", "username role");

    if (!siswa) {
      return res.status(404).json({
        success: false,
        message: "Siswa tidak ditemukan",
      });
    }

    return res.status(200).json({
      success: true,
      data: siswa,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

siswaController.updateSiswa = async (req, res) => {
  try {
    const siswa = await Siswa.findById(req.params.id);

    if (!siswa) {
      return res.status(404).json({
        success: false,
        message: "Siswa tidak ditemukan",
      });
    }

    const updateData = {
      nama: req.body.nama,
      jenis_kelamin: req.body.jenis_kelamin,
      tanggal_lahir: req.body.tanggal_lahir,
      alamat: req.body.alamat,
      email: req.body.email,
      no_telepon: req.body.no_telepon,
      kelas_id: req.body.kelas_id,
    };

    if (req.file) {
      updateData.image = req.file.path;
    }

    const updatedSiswa = await Siswa.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      },
    );

    return res.status(200).json({
      success: true,
      message: "Data siswa berhasil diperbarui",
      data: updatedSiswa,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

siswaController.deleteSiswa = async (req, res) => {
  try {
    const siswa = await Siswa.findById(req.params.id);

    if (!siswa) {
      return res.status(404).json({
        success: false,
        message: "Siswa tidak ditemukan",
      });
    }

    siswa.isDeleted = true;

    await siswa.save();

    return res.status(200).json({
      success: true,
      message: "Siswa berhasil dihapus",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = siswaController;
