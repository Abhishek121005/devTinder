const adminAuth = (req, res, next) => {
    console.log("Admin Authentication");

    // Authentication logic goes here

    next();
};

module.exports = { adminAuth };