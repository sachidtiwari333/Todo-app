const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/myapp');

const userSchema = mongoose.Schema({
    title: String,
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'low' },
    completed: { type: Boolean, default: false }
})

module.exports = mongoose.model('Task', userSchema);