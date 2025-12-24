const { Issue, User } = require('../models');
const { Op } = require('sequelize');

// @desc    Create new issue
// @route   POST /api/issues
// @access  Private (Student)
exports.createIssue = async (req, res) => {
    try {
        const { title, description, category } = req.body;

        const issueData = {
            title,
            description,
            category,
            userId: req.user.id
        };

        // Add photo path if file was uploaded
        if (req.file) {
            issueData.photo = `/uploads/${req.file.filename}`;
        }

        const issue = await Issue.create(issueData);

        res.status(201).json({
            success: true,
            data: issue
        });
    } catch (error) {
        console.error('Create issue error:', error);

        if (error.name === 'SequelizeValidationError') {
            const messages = error.errors.map(e => e.message);
            return res.status(400).json({
                success: false,
                message: messages.join(', ')
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error while creating issue'
        });
    }
};

// @desc    Get logged in user's issues
// @route   GET /api/issues/my
// @access  Private (Student)
exports.getMyIssues = async (req, res) => {
    try {
        const { category, status } = req.query;

        const where = { userId: req.user.id };

        // Apply filters
        if (category) {
            where.category = category;
        }
        if (status) {
            where.status = status;
        }

        const issues = await Issue.findAll({
            where,
            order: [['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            count: issues.length,
            data: issues
        });
    } catch (error) {
        console.error('Get my issues error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching issues'
        });
    }
};

// @desc    Get all issues (Admin)
// @route   GET /api/issues
// @access  Private (Admin)
exports.getAllIssues = async (req, res) => {
    try {
        const { category, status } = req.query;

        const where = {};

        // Apply filters
        if (category) {
            where.category = category;
        }
        if (status) {
            where.status = status;
        }

        const issues = await Issue.findAll({
            where,
            include: [{
                model: User,
                as: 'user',
                attributes: ['id', 'name', 'email']
            }],
            order: [['createdAt', 'DESC']]
        });

        res.json({
            success: true,
            count: issues.length,
            data: issues
        });
    } catch (error) {
        console.error('Get all issues error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching issues'
        });
    }
};

// @desc    Get single issue by ID
// @route   GET /api/issues/:id
// @access  Private
exports.getIssueById = async (req, res) => {
    try {
        const issue = await Issue.findByPk(req.params.id, {
            include: [{
                model: User,
                as: 'user',
                attributes: ['id', 'name', 'email']
            }]
        });

        if (!issue) {
            return res.status(404).json({
                success: false,
                message: 'Issue not found'
            });
        }

        // Check if student is trying to access someone else's issue
        if (req.user.role === 'student' && issue.userId !== req.user.id) {
            return res.status(403).json({
                success: false,
                message: 'Not authorized to view this issue'
            });
        }

        res.json({
            success: true,
            data: issue
        });
    } catch (error) {
        console.error('Get issue by ID error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching issue'
        });
    }
};

// @desc    Update issue status (Admin)
// @route   PUT /api/issues/:id/status
// @access  Private (Admin)
exports.updateIssueStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!['Open', 'In Progress', 'Resolved'].includes(status)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid status. Must be Open, In Progress, or Resolved'
            });
        }

        const issue = await Issue.findByPk(req.params.id);

        if (!issue) {
            return res.status(404).json({
                success: false,
                message: 'Issue not found'
            });
        }

        issue.status = status;
        await issue.save();

        res.json({
            success: true,
            data: issue
        });
    } catch (error) {
        console.error('Update issue status error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while updating issue'
        });
    }
};

// @desc    Add remarks to issue (Admin)
// @route   PUT /api/issues/:id/remarks
// @access  Private (Admin)
exports.addRemarks = async (req, res) => {
    try {
        const { remarks } = req.body;

        if (!remarks) {
            return res.status(400).json({
                success: false,
                message: 'Please provide remarks'
            });
        }

        const issue = await Issue.findByPk(req.params.id);

        if (!issue) {
            return res.status(404).json({
                success: false,
                message: 'Issue not found'
            });
        }

        issue.remarks = remarks;
        await issue.save();

        res.json({
            success: true,
            data: issue
        });
    } catch (error) {
        console.error('Add remarks error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while adding remarks'
        });
    }
};

// @desc    Get issue statistics
// @route   GET /api/issues/stats
// @access  Private
exports.getIssueStats = async (req, res) => {
    try {
        const where = req.user.role === 'student' ? { userId: req.user.id } : {};

        const [total, open, inProgress, resolved] = await Promise.all([
            Issue.count({ where }),
            Issue.count({ where: { ...where, status: 'Open' } }),
            Issue.count({ where: { ...where, status: 'In Progress' } }),
            Issue.count({ where: { ...where, status: 'Resolved' } })
        ]);

        res.json({
            success: true,
            data: {
                total,
                open,
                inProgress,
                resolved
            }
        });
    } catch (error) {
        console.error('Get stats error:', error);
        res.status(500).json({
            success: false,
            message: 'Server error while fetching stats'
        });
    }
};
