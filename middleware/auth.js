const crypto = require('crypto');

const credentials = {
    admin: {
        username: 'admin',
        password: 'admin123'
    },
    pelanggan: {
        username: 'pelanggan',
        password: 'pelanggan123'
    }
};

const activeTokens = new Map();

const login = (req, res) => {
    const { username, password } = req.body || {};

    if (!username || !password) {
        return res.status(400).json({
            message: 'Username dan password wajib diisi.'
        });
    }

    const role = Object.keys(credentials).find((name) => {
        const account = credentials[name];
        return username === account.username && password === account.password;
    });

    if (!role) {
        return res.status(401).json({
            message: 'Username atau password tidak valid.'
        });
    }

    const token = crypto.randomBytes(24).toString('hex');
    activeTokens.set(token, role);
    console.log(`Login berhasil: ${username} (${role})`);

    return res.json({
        message: 'Login berhasil.',
        token,
        role
    });
};

const authenticate = (req, res, next) => {
    const token = req.headers.token;
    const role = activeTokens.get(token);

    if (!role) {
        return res.status(401).json({
            message: 'Login diperlukan. Login terlebih dahulu.'
        });
    }

    req.user = { role };
    next();
};

const logout = (req, res) => {
    const token = req.headers.token;

    if (!activeTokens.has(token)) {
        return res.status(401).json({
            message: 'Token tidak valid atau sudah logout.'
        });
    }

    activeTokens.delete(token);
    console.log('Logout berhasil.');

    return res.json({
        message: 'Logout berhasil.'
    });
};

const authorize = (...roles) => (req, res, next) => {
    if (!roles.includes(req.user.role)) {
        return res.status(403).json({
            message: 'Role tidak memiliki akses untuk endpoint ini.'
        });
    }

    next();
};

module.exports = {
    login,
    logout,
    authenticate,
    authorize
};