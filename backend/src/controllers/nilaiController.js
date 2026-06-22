const Nilai = require("../models/Nilai");
const Siswa = require("../models/Siswa");
const Guru = require("../models/Guru");
const MataPelajaran = require("../models/MataPelajaran");

const nilaiController = {};

nilaiController.createNilai = async (req, res) => {
  try {
    const { siswa_id, mapel_id, tugas, uts, uas, semester, tahun_ajaran } =
      req.body;

    const siswa = await Siswa.findById(siswa_id);

    if (!siswa) {
      return res.status(404).json({
        success: false,
        message: "Siswa tidak ditemukan",
      });
    }

    const mapel = await MataPelajaran.findById(mapel_id);

    if (!mapel) {
      return res.status(404).json({
        success: false,
        message: "Mata pelajaran tidak ditemukan",
      });
    }

    const existingNilai = await Nilai.findOne({
      siswa_id,
      mapel_id,
      semester,
      tahun_ajaran,
      isDeleted: false,
    });

    if (existingNilai) {
      return res.status(400).json({
        success: false,
        message: "Nilai siswa untuk mata pelajaran ini sudah ada",
      });
    }

    let guruId = null;

    if (req.user.role === "guru") {
      const guru = await Guru.findOne({
        user: req.user.id,
      });

      if (!guru) {
        return res.status(404).json({
          success: false,
          message: "Data guru tidak ditemukan",
        });
      }

      guruId = guru._id;
    }

    const nilaiAkhir = tugas * 0.3 + uts * 0.3 + uas * 0.4;

    const nilai = await Nilai.create({
      siswa_id,
      mapel_id,
      guru_id: guruId,
      tugas,
      uts,
      uas,
      nilai_akhir: Number(nilaiAkhir.toFixed(2)),
      semester,
      tahun_ajaran,
    });

    return res.status(201).json({
      success: true,
      message: "Nilai berhasil ditambahkan",
      data: nilai,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

nilaiController.getAllNilai = async (req, res) => {
  try {
    const nilai = await Nilai.find({
      isDeleted: false,
    })
      .populate({
        path: "siswa_id",
        select: "nis nama",
        populate: {
          path: "kelas_id",
          select: "kode_kelas nama_kelas tingkat jurusan",
        },
      })
      .populate("mapel_id", "nama_mapel")
      .populate("guru_id", "nama");

    return res.status(200).json({
      success: true,
      count: nilai.length,
      data: nilai,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// untuk siswaa
nilaiController.getNilaiSaya = async (req, res) => {
  // console.log(req.user);
  try {
    const siswa = await Siswa.findOne({
      user: req.user.id,
    });

    if (!siswa) {
      return res.status(404).json({
        success: false,
        message: "Data siswa tidak ditemukan",
      });
    }

    const nilai = await Nilai.find({
      siswa_id: siswa._id,
      isDeleted: false,
    })
      .populate("mapel_id", "nama_mapel")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: nilai,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

nilaiController.getNilaiById = async (req, res) => {
  try {
    const nilai = await Nilai.findOne({
      _id: req.params.id,
      isDeleted: false,
    })
      .populate({
        path: "siswa_id",
        select: "nis nama",
        populate: {
          path: "kelas_id",
          select: "kode_kelas nama_kelas tingkat jurusan",
        },
      })
      .populate("mapel_id", "nama_mapel")
      .populate("guru_id", "nama");

    if (!nilai) {
      return res.status(404).json({
        success: false,
        message: "Data nilai tidak ditemukan",
      });
    }

    return res.status(200).json({
      success: true,
      data: nilai,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

nilaiController.updateNilai = async (req, res) => {
  try {
    const nilai = await Nilai.findById(req.params.id);

    if (!nilai || nilai.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Data nilai tidak ditemukan",
      });
    }

    const tugas = req.body.tugas ?? nilai.tugas;

    const uts = req.body.uts ?? nilai.uts;

    const uas = req.body.uas ?? nilai.uas;

    const nilaiAkhir = tugas * 0.3 + uts * 0.3 + uas * 0.4;

    const updatedNilai = await Nilai.findByIdAndUpdate(
      req.params.id,
      {
        tugas,
        uts,
        uas,
        nilai_akhir: Number(nilaiAkhir.toFixed(2)),
        semester: req.body.semester ?? nilai.semester,
        tahun_ajaran: req.body.tahun_ajaran ?? nilai.tahun_ajaran,
      },
      {
        new: true,
        runValidators: true,
      },
    );

    return res.status(200).json({
      success: true,
      message: "Nilai berhasil diperbarui",
      data: updatedNilai,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

nilaiController.deleteNilai = async (req, res) => {
  try {
    const nilai = await Nilai.findById(req.params.id);

    if (!nilai || nilai.isDeleted) {
      return res.status(404).json({
        success: false,
        message: "Data nilai tidak ditemukan",
      });
    }

    nilai.isDeleted = true;

    await nilai.save();

    return res.status(200).json({
      success: true,
      message: "Nilai berhasil dihapus",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = nilaiController;
