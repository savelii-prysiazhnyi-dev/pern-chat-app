import jwt, { JwtPayload } from "jsonwebtoken";
import { Request, Response, NextFunction } from "express";
import prisma from "../db/prisma.js";
import { getJwtSecret } from "../utils/generateToken.js";

interface DecodedToken extends JwtPayload {
  userId: string;
}

declare global {
  namespace Express {
    export interface Request {
      user: {
        id: string;
        username: string;
        fullName: string;
        profilePic: string;
      };
    }
  }
}

const protectRoute = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const token = req.cookies?.jwt as string | undefined;

    if (!token) {
      res.status(401).json({ error: "Unauthorized — no token provided" });
      return;
    }

    const decoded = jwt.verify(token, getJwtSecret()) as DecodedToken;

    if (!decoded?.userId) {
      res.status(401).json({ error: "Unauthorized — invalid token" });
      return;
    }

    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      select: { id: true, username: true, fullName: true, profilePic: true },
    });

    if (!user) {
      res.status(404).json({ error: "User not found" });
      return;
    }

    req.user = user;
    next();
  } catch (error: unknown) {
    if (error instanceof jwt.JsonWebTokenError || error instanceof jwt.TokenExpiredError) {
      res.status(401).json({ error: "Unauthorized — invalid or expired token" });
      return;
    }
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Error in protectRoute middleware:", message);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export default protectRoute;
