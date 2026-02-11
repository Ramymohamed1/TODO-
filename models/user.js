const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true, minlength: 8 },
    password: { type: String, required: true },
    firstName: { type: String, required: true },
    lastName: { type: String },
    dob: { type: Date },
    role: { type: String, enum: ['user', 'admin'], default: 'user' }
})

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next()
    this.password = await bcrypt.hash(this.password, 10)
    next()
})

module.exports = mongoose.model('User', userSchema)