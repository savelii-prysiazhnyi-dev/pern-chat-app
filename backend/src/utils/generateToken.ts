import jwt from "jsonwebtoken";
import { Response } from "express";

const COOKIE_MAX_AGE_MS = 15 * 24 * 60 * 60 * 1000;

export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET environment variable is not configured");
  }
  return secret;
}

const generateToken = (userId: string, res: Response): string => {
  const token = jwt.sign({ userId }, getJwtSecret(), {
    expiresIn: "15d",
  });

  const isProduction = process.env.NODE_ENV === "production";

  res.cookie("jwt", token, {
    maxAge: COOKIE_MAX_AGE_MS,
    httpOnly: true,
    sameSite: isProduction ? "none" : "lax",
    secure: isProduction,
  });

  return token;
};

export default generateToken;
