const express = require('express');
const router = express.Router();
const complaintController = require('../controllers/complaintController');
const { requireLogin } = require('../middleware/authMiddleware');

// ===== مسارات عامة (للزوار) =====
// إرسال شكوى جديدة
router.post('/add', complaintController.addComplaint);
// متابعة المريض لرسائله وردود الإدارة بهاتفه
router.get('/patient/:phone', complaintController.getPatientComplaints);

// ===== مسارات إدارية (تتطلب جلسة دخول) =====
// كل الشكاوى ببيانات أصحابها — لموظفي اللوحة فقط
router.get('/', requireLogin, complaintController.getAllComplaints);
// الرد على شكوى
router.post('/reply', requireLogin, complaintController.replyToComplaint);

module.exports = router;
