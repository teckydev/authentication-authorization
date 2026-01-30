import sanitize from "mongo-sanitize";
import TryCatch from "../middleware/TryCatch.js";
import { registerSchema } from "../config/zod.js";
import { redisClient } from "../index.js";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import {User} from "../models/User.js";
export const registerUser = TryCatch(async (req, res, next) => {
  const sanitizedBody = sanitize(req.body);

  const validation = registerSchema.safeParse(sanitizedBody);

  if (!validation.success) {
    const zodError = validation.error;

    let allErrors = [];

    if (zodError?.issues && Array.isArray(zodError.issues)) {
      allErrors = zodError.issues.map((issue) => ({
        field: issue.path ? issue.path.join(".") : "unknown",
        message: issue.message || "Validation Error",
        code: issue.code,
      }));
    }

    return res.status(400).json({
      message: "Validation Error",
      errors: allErrors,
    });
  }

  const { name, email, password } = validation.data;
  const rateLimitKey = `register-rate-limit:${req.ip}:${email}`;
  if (await redisClient.get(rateLimitKey)) {
    return res
      .status(429)
      .json({ message: "Too many requests. Please try again later." });
  }
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return res.status(400).json({
      message: "user already exists",
    });
  }
  const hashedPassword = await bcrypt.hash(password, 10);
  const verifyToken = crypto.randomBytes(32).toString("hex");
  const datatostore = JSON.stringify({
    name,
    email,
    password: hashedPassword,
  });
  await redisClient.set(verifyToken, datatostore, { EX: 300 });

  const subject = "verify yout email for account creation";
  const html = `Click the link to verify your account1`
  await sendMail(email, subject, html);
  await redisClient.set(rateLimitKey,"true",{EX:60})
  //send verification email
  res.json({
    message: "if you email invalid. Please verify your email.",
  })
  
});
