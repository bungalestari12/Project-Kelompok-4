module.exports = (req, res, next) => {
    const { pelanggan_id, fotografer_id, tanggal, lokasi, durasi_hari } = req.body || {};
    const durasi = Number(durasi_hari);

    if (!pelanggan_id || !fotografer_id || !tanggal || !lokasi || !Number.isInteger(durasi) || durasi < 1) {
        return res.status(400).json({ pesan: 'Data belum lengkap atau durasi_hari tidak valid' });
    }

    next();
};