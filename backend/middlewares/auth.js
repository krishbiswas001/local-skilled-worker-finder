import { verifyAccessToken } from "../config/jwt.js";
import { UnauthorizedError } from "../errors/unauthorized.js";

const publicRoutes = ["/auth/login", "/auth/register"];

export const authMiddleware = (req, res, next) => {
  if (publicRoutes.includes(req.path)) return next();

  const [type, token] = req.headers.authorization?.split(" ") || [];
  if (!token || type !== "Bearer") {
    return next(new UnauthorizedError("Unauthorized"));
  }

  try {
    req.user = verifyAccessToken(token);
    next();
  } catch (error) {
    // Expired or changed token
    next(new UnauthorizedError("Unauthorized"));
  }
};
