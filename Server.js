
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;
const logging = require('./middleware/logging');
const { authenticate, authorize } = require('./middleware/auth');

// Middleware untuk membaca JSON
app.use(express.json());
app.use(logging);

// Memanggil routes
const infoRoutes = require('./routes/inforoutes');
const fotograferRoutes = require('./routes/photograferroutes');
const loginRoutes = require('./routes/loginRoutes');
const logoutRoutes = require('./routes/logoutRoutes');
const pemesananGetRoutes = require('./routes/pemesananGetRoutes');
const pemesananPostRoutes = require('./routes/pemesananPostRoutes');
const pemesananPutRoutes = require('./routes/pemesananPutRoutes');
const pemesananDeleteRoutes = require('./routes/pemesananDeleteRoutes');

// Menghubungkan routes ke server
app.use('/login', loginRoutes);
app.use('/logout', logoutRoutes);
app.use('/info', authenticate, authorize('admin', 'pelanggan'), infoRoutes);
app.use('/fotografer', authenticate, authorize('admin', 'pelanggan'), fotograferRoutes);
app.use('/pemesanan', authenticate, authorize('admin', 'pelanggan'), pemesananGetRoutes);
app.use('/pemesanan', authenticate, authorize('admin', 'pelanggan'), pemesananPostRoutes);
app.use('/pemesanan', authenticate, authorize('admin'), pemesananPutRoutes);
app.use('/pemesanan', authenticate, authorize('admin'), pemesananDeleteRoutes);

// Halaman login
app.get(['/', '/login'], (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

// Menjalankan server
app.listen(PORT, () => {
    console.log(`PhotoBook berjalan di http://localhost:${PORT}`);
});