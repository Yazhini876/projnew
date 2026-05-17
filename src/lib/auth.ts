import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "default_insecure_secret_change_me_in_prod";

export function signToken(payload: object) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: "1d" });
}

export function verifyToken(token: string) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}
