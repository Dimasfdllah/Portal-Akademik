const MataPelajaran = require("../models/MataPelajaran");
const Guru = require("../models/Guru");

const mataPelajaranController = {};

mataPelajaranController.createMapel = async (req, res) => {
  try {
    const { kode_mapel, nama_mapel, guru_pengampu } = req.body;

    const existingMapel = await MataPelajaran.findOne({
      kode_mapel,
    });

    if (existingMapel) {
      return res.status(400).json({
        success: false,
        message: "Kode mapel sudah ada",
      });
    }

    const guru = await Guru.findById(guru_pengampu);

    if (!guru) {
      return res.status(404).json({
        success: false,
        message: "Guru tidak ditemukan",
      });
    }

    const mapel = await MataPelajaran.create({
      kode_mapel,
      nama_mapel,
      guru_pengampu,
    });

    return res.status(201).json({
      success: true,
      message: "Mapel berhasil ditambahkan",
      data: mapel,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

mataPelajaranController.getAllMapel = async (req, res) => {
  try {
    const mapel = await MataPelajaran.find({
      isDeleted: false,
    }).populate("guru_pengampu", "nama nip");

    return res.status(200).json({
      success: true,
      count: mapel.length,
      data: mapel,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

mataPelajaranController.getMapelById = async (req, res) => {
  try {
    const mapel = await MataPelajaran.findById(req.params.id).populate(
      "guru_pengampu",
      "nama nip",
    );

    if (!mapel) {
      return res.status(404).json({
        success: false,
        message: "Mata pelajaran tidak ditemukan",
      });
    }

    return res.status(200).json({
      success: true,
      data: mapel,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

mataPelajaranController.updateMapel = async (req, res) => {
  try {
    const updated = await MataPelajaran.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      },
    );

    return res.status(200).json({
      success: true,
      message: "Mapel berhasil diperbarui",
      data: updated,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

mataPelajaranController.deleteMapel = async (req, res) => {
  try {
    const mapel = await MataPelajaran.findById(req.params.id);

    if (!mapel) {
      return res.status(404).json({
        success: false,
        message: "Mata pelajaran tidak ditemukan",
      });
    }

    mapel.isDeleted = true;

    await mapel.save();

    return res.status(200).json({
      success: true,
      message: "Mapel berhasil dihapus",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = mataPelajaranController;
