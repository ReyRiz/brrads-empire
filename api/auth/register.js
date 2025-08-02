import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

export default async function handler(req, res) {
  if (req.method === 'POST') {
    const { username, password, email, full_name } = req.body;

    if (!username || !password || !email || !full_name) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    try {
      // Check if the user already exists
      const existingUser = await prisma.user.findUnique({
        where: { username },
      });

      if (existingUser) {
        return res.status(400).json({ message: 'Username already exists' });
      }

      // Hash the password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create the new user
      const newUser = await prisma.user.create({
        data: {
          username,
          password: hashedPassword,
          email,
          full_name,
          role: 'user', // Default role
        },
      });

      // Generate a JWT token
      const token = jwt.sign({ id: newUser.id, username: newUser.username }, process.env.JWT_SECRET, {
        expiresIn: '1h',
      });

      return res.status(201).json({ message: 'User registered successfully', token });
    } catch (error) {
      return res.status(500).json({ message: 'Internal server error' });
    }
  } else {
    // Handle any other HTTP method
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}