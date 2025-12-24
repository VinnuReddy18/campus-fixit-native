const express = require('express');
const router = express.Router();
const {
    createIssue,
    getMyIssues,
    getAllIssues,
    getIssueById,
    updateIssueStatus,
    addRemarks,
    getIssueStats
} = require('../controllers/issueController');
const { protect, adminOnly, studentOnly } = require('../middleware/auth');
const upload = require('../middleware/upload');

// All routes are protected
router.use(protect);

// Stats route (both student and admin)
router.get('/stats', getIssueStats);

// Student routes
router.post('/', studentOnly, upload.single('photo'), createIssue);
router.get('/my', studentOnly, getMyIssues);

// Admin routes
router.get('/', adminOnly, getAllIssues);
router.put('/:id/status', adminOnly, updateIssueStatus);
router.put('/:id/remarks', adminOnly, addRemarks);

// Shared route - single issue (access controlled in controller)
router.get('/:id', getIssueById);

module.exports = router;
