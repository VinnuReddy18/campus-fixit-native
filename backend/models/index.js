const User = require('./User');
const Issue = require('./Issue');

// Define associations
User.hasMany(Issue, { foreignKey: 'userId', as: 'issues' });
Issue.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = { User, Issue };
