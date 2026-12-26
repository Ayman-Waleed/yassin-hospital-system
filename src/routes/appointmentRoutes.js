const express = require('express');
const router = express.Router();
const appointmentController = require('../controllers/appointmentController');
const { requireLogin } = require('../middleware/authMiddleware');

// ===== مسارات عامة (للزوار) =====
// حجز موعد جديد من قبل المريض
router.post('/book', appointmentController.bookAppointment);
// جلب مواعيد مريض معيّن بهاتفه
router.get('/patient/:phone', appointmentController.getPatientAppointments);

// ===== مسارات إدارية (تتطلب جلسة دخول) =====
// جلب جميع المواعيد — بيانات شخصية، لموظفي اللوحة فقط
router.get('/', requireLogin, appointmentController.getAppointments);
// تحديث حالة الموعد (انتظار / مؤكد / ملغى / تم الفحص)
router.post('/update-status', requireLogin, appointmentController.updateStatus);
// تعديل موعد كامل من لوحة الإدارة
router.post('/update', requireLogin, appointmentController.updateAppointment);
// حذف موعد نهائياً
router.post('/delete', requireLogin, appointmentController.deleteAppointment);
// الأرقام الحية لكروت الإحصائيات في لوحة التحكم
router.get('/stats', requireLogin, appointmentController.getDashboardStats);

module.exports = router;
