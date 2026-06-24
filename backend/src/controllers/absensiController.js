const Absensi = require("../models/Absensi");
const Siswa = require("../models/Siswa");
const Guru = require("../models/Guru");
const Kelas = require("../models/Kelas");

const absensiController = {};

absensiController.createBulkAbsensi = async (req, res) => {
  try {
    const { kelas_id, tanggal, semester, data } = req.body;

    if (!kelas_id || !tanggal || !semester || !data?.length) {
      return res.status(400).json({
        success: false,
        message: "Data tidak lengkap",
      });
    }

    const guru = await Guru.findOne({
      user: req.user.id,
    });

    // if (!guru && req.user.role !== "admin") {
    //   return res.status(403).json({
    //     success: false,
    //     message: "Akses ditolak",
    //   });
    // }

    const kelas = await Kelas.findById(kelas_id);

    if (!kelas) {
      return res.status(404).json({
        success: false,
        message: "Kelas tidak ditemukan",
      });
    }

    const absensiData = [];

    for (const item of data) {
      const siswa = await Siswa.findById(item.siswa_id);

      if (!siswa) continue;

      const existingAbsensi = await Absensi.findOne({
        siswa_id: item.siswa_id,
        tanggal,
      });

      if (existingAbsensi) continue;

      absensiData.push({
        siswa_id: item.siswa_id,
        kelas_id,
        tanggal,
        semester,
        status: item.status,
        guru_id: guru?._id,
      });
    }

    const result = await Absensi.insertMany(absensiData);

    return res.status(201).json({
      success: true,
      message: "Absensi berhasil disimpan",
      total: result.length,
      data: result,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

absensiController.getAllAbsensi = async (req, res) => {
  try {
    const absensi = await Absensi.find({
      isDeleted: false,
    })
      .populate("siswa_id", "nis nama")
      .populate("kelas_id", "nama_kelas")
      .populate("guru_id", "nama")
      .sort({ tanggal: -1 });

      // console.log(absensi)
    return res.status(200).json({
      success: true,
      count: absensi.length,
      data: absensi,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

absensiController.getAbsensiSaya = async (req, res) => {
  try {
    const siswa = await Siswa.findOne({
      user: req.user.id,
    });

    if (!siswa) {
      return res.status(404).json({
        success: false,
        message: "Siswa tidak ditemukan",
      });
    }

    const absensi = await Absensi.find({
      siswa_id: siswa._id,
      isDeleted: false,
    })
      .populate("kelas_id", "nama_kelas")
      .sort({ tanggal: -1 });

    return res.status(200).json({
      success: true,
      count: absensi.length,
      data: absensi,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

absensiController.getAbsensiById = async (req, res) => {
  try {
    const absensi = await Absensi.findById(req.params.id)
      .populate("siswa_id", "nis nama")
      .populate("kelas_id", "nama_kelas")
      .populate("guru_id", "nama");

    if (!absensi || absensi.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Data absensi tidak ditemukan",
      });
    }

    return res.status(200).json({
      success: true,
      data: absensi,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

absensiController.updateAbsensi = async (req, res) => {
  try {
    const absensi = await Absensi.findById(req.params.id);

    if (!absensi || absensi.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Data absensi tidak ditemukan",
      });
    }

    const updatedAbsensi = await Absensi.findByIdAndUpdate(
      req.params.id,
      {
        status: req.body.status,
        tanggal: req.body.tanggal,
        semester: req.body.semester,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    return res.status(200).json({
      success: true,
      message: "Absensi berhasil diperbarui",
      data: updatedAbsensi,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

absensiController.deleteAbsensi = async (req, res) => {
  try {
    const absensi = await Absensi.findById(req.params.id);

    if (!absensi || absensi.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Data absensi tidak ditemukan",
      });
    }

    absensi.isDeleted = true;

    await absensi.save();

    return res.status(200).json({
      success: true,
      message: "Absensi berhasil dihapus",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = absensiController;
