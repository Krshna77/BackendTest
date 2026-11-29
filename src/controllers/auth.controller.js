
const jwt = require('jsonwebtoken')
const cookie = require('cookie-parser')
const AsyncHandler = require('../utils/AsyncHandler')
// const ApiError = require("../utils/ApiError")
const userSchema = require("../models/user.model")
const ApiError = require("../utils/ApiError")


const authRegisterController = AsyncHandler(async (req, res) => {


    let { fullName, mobile, email, password, role } = req.body

    if (!fullName || !email || !password) {
        throw new ApiError(422, "enter required fields")
    }

    const emailExists = await userSchema.findOne({ email });
    if (emailExists) {
        throw new ApiError(409, "the email address is already registered");
    }

    // const hashPass = await bcrypt.hash(password, 10);

    const newuser = await userSchema.create({
        fullName, mobile, email, password, role
    })


    const token = jwt.sign({ id: newuser._id }, "dijfsinfind", { expiresIn: "1h" })

    res.cookie("token", token)

    return res.status(201).json({
        success: true,
        message: "user registered successfully",
        data: newuser,
        token: token
    })


}
)
const authcontrollerLogin = AsyncHandler(async (req, res) => {
    let { email, password } = req.body

    const user = await userSchema.findOne({ email }).select("+password")

    if (!user) {
        throw new ApiError(401, "user doesnt Exists");
    }

    // const savedPassword = user.password

    const compare = await user.comparePass(password)
    //  await bcrypt.compare(password, savedPassword)

    if (!compare) {
        throw new ApiError(401, "Incorrect Password");
    }

    const userID = user._id

    const accessToken = user.generateAccessToken();
    const refreshToken = user.generateRefreshToken();

    // 5. Save refresh token (if your schema has this field)
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });

    // 6. Set cookies
    res.cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    });

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict"
    });

    return res.status(200).json({
        success: true,
        message: "user logged In successfully"
    })

})

module.exports = {
    authRegisterController,
    authcontrollerLogin,
}
