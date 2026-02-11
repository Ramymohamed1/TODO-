const jwt = require('jsonwebtoken')
const { promisify } = require('util')

exports.auth = async (req, res, next) => {
    const { authorization } = req.headers
    if (!authorization || !authorization.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'You Must Login First' })
    }

    try {
        const token = authorization.slice(7)
        const decoded = await promisify(jwt.verify)(token, process.env.ACCESS_SECRET)
        req.role = decoded.role
        req.userId = decoded.id
        next()
    } catch (error) {
        return res.status(401).json({ message: 'You Are Unauthorized' })
    }
}

exports.restrictTo = (...roles) => {
    return (req, res, next) => {
        if (!roles.includes(req.role)) {
            return res.status(403).json({ message: 'You Are Not Authorized' })
        }
        next()
    }
}
