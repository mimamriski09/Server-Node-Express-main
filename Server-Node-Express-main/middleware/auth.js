const auth = (req, res, next) => {
    const token = req.headers?.authorization

    if (token ==='Password') {
        next()

        return
    }
    res.status(401).json({
        message: 'Wrong Password-!'
    })
}

module.exports = auth