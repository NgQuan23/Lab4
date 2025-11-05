const express = require('express');
const router = express.Router();
const User = require('../models/userModel'); // Đảm bảo đã import User model

/* * GET / (Trang chủ)
 * Sẽ là trang đăng nhập.
 * Nếu đã đăng nhập rồi, tự động chuyển đến trang sản phẩm.
 */
router.get('/', (req, res, next) => {
    // Nếu đã đăng nhập, chuyển hướng
    if (req.session.userId) {
        return res.redirect('/product'); // Chuyển đến trang quản lý sản phẩm
    }
    // Nếu chưa, hiển thị trang đăng nhập
    res.render('auth/login', { layout: 'layout' });
});

/* * POST /login
 * Xử lý thông tin đăng nhập gửi từ form
 */
router.post('/login', async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });

        if (!user) {
            return res.render('auth/login', { error: 'Username không tồn tại.' });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.render('auth/login', { error: 'Mật khẩu không chính xác.' });
        }

        // Đăng nhập thành công, lưu session
        req.session.userId = user._id;
        res.redirect('/product'); // Chuyển đến trang quản lý sản phẩm
    } catch (err) {
        console.log(err);
        res.render('auth/login', { error: 'Có lỗi xảy ra.' });
    }
});

/* * GET /register
 * Hiển thị trang đăng ký
 */
router.get('/register', (req, res) => {
    res.render('auth/register', { layout: 'layout' });
});

/* * POST /register
 * Xử lý thông tin đăng ký
 */
router.post('/register', async (req, res) => {
    try {
        const { username, password } = req.body;
        // Kiểm tra xem username đã tồn tại chưa
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.render('auth/register', { error: 'Username đã tồn tại.' });
        }
        
        const user = new User({ username, password });
        await user.save();
        res.redirect('/'); // Đăng ký xong thì quay lại trang login (trang chủ)
    } catch (err) {
        console.log(err);
        res.render('auth/register', { error: 'Có lỗi xảy ra, vui lòng thử lại.' });
    }
});

/* * GET /logout
 * Xử lý đăng xuất
 */
router.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.redirect('/product'); // Nếu lỗi, cứ ở trang hiện tại
        }
        res.clearCookie('connect.sid');
        res.redirect('/'); // Đăng xuất thành công -> về trang login (trang chủ)
    });
});

module.exports = router;