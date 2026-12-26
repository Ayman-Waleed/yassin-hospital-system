// حراس لوحة الإدارة — يُركَّب أحدهما على كل مسار إداري
// بدون جلسة دخول صالحة على السيرفر يُرفض الطلب مهما كانت واجهة المتصفح
const ADMIN_ROLE = 'مدير نظام';

// أي موظف سجّل دخوله (استقبال / طبيب / مدير): المواعيد والشكاوى ولوحة التحكم
function requireLogin(req, res, next) {
    if (req.session && req.session.user) {
        return next();
    }
    res.status(401).json({
        success: false,
        message: 'يجب تسجيل الدخول للوحة الإدارة أولاً',
        data: null
    });
}

// مدير النظام فقط: المستخدمون والأطباء والعيادات والدوام والإعلانات
function requireAdmin(req, res, next) {
    requireLogin(req, res, () => {
        if (req.session.user.role === ADMIN_ROLE) {
            return next();
        }
        res.status(403).json({
            success: false,
            message: 'هذه العملية متاحة لمدير النظام فقط',
            data: null
        });
    });
}

module.exports = requireAdmin;
module.exports.requireLogin = requireLogin;
