const AsyncHandler = (fn) => {
    return (req, res, next) => {
        Promise.resolve(fn(req, res)).catch(next);
    }
}

module.exports = AsyncHandler;