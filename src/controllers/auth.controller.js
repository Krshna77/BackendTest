
const jwt = require('jsonwebtoken')
const cookie = require('cookie-parser')
const AsyncHandler = require('../utils/AsyncHandler')
// const ApiError = require("../utils/ApiError")


const authRegisterController = AsyncHandler(async (req, res) => {


    let { name, lastname, email, password, mobile } = req.body

    if (!name || !email || !password) {
        throw new ApiError(422, "enter required fields")
    }

    const emailExists = await userSchema.findOne({ email });
    if (emailExists) {
        throw new ApiError(409, "the email address is already registered");
    }

    // const hashPass = await bcrypt.hash(password, 10);

    const newuser = await userModel.create({
        name, lastname, email, password, mobile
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

    const user = await userModel.findOne({ email })

    if (!user.email) {
        throw new ApiError(401, "user doesnt Exists");
    }

    const savedPassword = user.password

    const compare = user.comparePass(password)
    //  await bcrypt.compare(password, savedPassword)

    if (!compare) {
        throw new ApiError(401, "Incorrect Password");
    }

    const userID = user._id

    const token = jwt.sign({ id: userID }, process.env.JWT_SECRET_KEY, { expiresIn: "1h" });

    res.cookie("token", token);

    return res.status(200).json({
        success: true,
        message: "user logged In successfully"
    })

})

module.exports = {
    authRegisterController,
    authcontrollerLogin,
}
