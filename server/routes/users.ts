import { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { dataStore } from "../data/store";
import { User, CreateUserRequest } from "@shared/types";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

const verifyToken = (req: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new Error("Token manquant");
  }
  
  const token = authHeader.substring(7);
  return jwt.verify(token, JWT_SECRET) as any;
};

const generateRandomPassword = (): string => {
  const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
  let password = "";
  for (let i = 0; i < 12; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return password;
};

export const getUsersHandler: RequestHandler = (req, res) => {
  try {
    const decoded = verifyToken(req);
    const currentUser = dataStore.getUserById(decoded.userId);
    
    if (!currentUser || (currentUser.role !== "manager" && currentUser.role !== "trainer")) {
      return res.status(403).json({ message: "Accès refusé" });
    }
    
    const users = dataStore.getAllUsers().map(user => ({
      ...user,
      sanctions: dataStore.getSanctionsByUserId(user.id)
    }));
    
    res.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    res.status(401).json({ message: "Non autorisé" });
  }
};

export const createUserHandler: RequestHandler = async (req, res) => {
  try {
    const decoded = verifyToken(req);
    const currentUser = dataStore.getUserById(decoded.userId);
    
    if (!currentUser || (currentUser.role !== "manager" && currentUser.role !== "trainer")) {
      return res.status(403).json({ message: "Accès refusé" });
    }
    
    const { name, email, role, specialization }: CreateUserRequest = req.body;
    
    if (!name || !email || !role) {
      return res.status(400).json({ message: "Nom, email et rôle requis" });
    }
    
    // Check if email already exists
    if (dataStore.getUserByEmail(email)) {
      return res.status(400).json({ message: "Un utilisateur avec cet email existe déjà" });
    }
    
    // Generate random password
    const temporaryPassword = generateRandomPassword();
    const hashedPassword = await bcrypt.hash(temporaryPassword, 10);
    
    const newUser: User = {
      id: `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      name,
      email,
      password: hashedPassword,
      role: role as any,
      specialization,
      createdAt: new Date().toISOString(),
      isFirstLogin: true,
      sanctions: []
    };
    
    dataStore.addUser(newUser);
    
    // Return user without password
    const { password, ...userWithoutPassword } = newUser;
    
    res.json({
      user: userWithoutPassword,
      temporaryPassword
    });
  } catch (error) {
    console.error("Error creating user:", error);
    res.status(500).json({ message: "Erreur interne du serveur" });
  }
};
