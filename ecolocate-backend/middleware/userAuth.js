import jwt from 'jsonwebtoken';

// Protects consumer/provider routes. Expects: Authorization: Bearer <token>
// Separate from admin's requireAuth — checks role is consumer or provider.
export function requireUserAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'Login required.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.role !== 'consumer' && decoded.role !== 'provider') {
      return res.status(403).json({ message: 'Not authorized.' });
    }
    req.userId = decoded.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Session expired. Please log in again.' });
  }
}