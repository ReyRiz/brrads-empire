// filepath: brrads-empire/api/_utils/auth.js

import jwt from 'jsonwebtoken';
import { getUserById } from './db'; // Assuming you have a function to get user by ID

const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret'; // Use your secret from environment variables

export const generateToken = (user) => {
  return jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
    expiresIn: '1h', // Token expiration time
  });
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null; // Token is invalid
  }
};

export const checkUserRole = async (token) => {
  const decoded = verifyToken(token);
  if (!decoded) return null;

  const user = await getUserById(decoded.id);
  return user ? user.role : null;
};