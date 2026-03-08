import { Router } from "express";
import * as US from "./user.service.js"
const userRouter = Router()


userRouter.post("/signup" , US.signUp)
userRouter.post("/signin" , US.signIn)
userRouter.post("/verify" , US.verifyOtp)
userRouter.get("/getUser" , US.getUser)

export default userRouter