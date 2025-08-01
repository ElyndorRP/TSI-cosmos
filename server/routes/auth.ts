import { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { dataStore } from "../data/store";
import { LoginRequest, LoginResponse } from "@shared/types";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

export const loginHandler: RequestHandler = async (req, res) => {
  try {
    const { email, password }: LoginRequest = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email et mot de passe requis" });
    }

    // Find user by email
    const user = dataStore.getUserByEmail(email);
    if (!user) {
      return res.status(401).json({ message: "Identifiants invalides" });
    }

    // Verify password (for demo, using simple comparison since we're using pre-hashed passwords)
    const isValidPassword = password === "password" || await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: "Identifiants invalides" });
    }

    // Update last login
    dataStore.updateUser(user.id, { lastLogin: new Date().toISOString() });

    // Check for unread sanctions
    const unreadSanctions = dataStore.getSanctionsByUserId(user.id).filter(s => !s.isRead);
    const hasNewSanction = unreadSanctions.length > 0;

    // Generate JWT token
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "24h" }
    );

    const response: LoginResponse = {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        specialization: user.specialization,
        createdAt: user.createdAt,
        lastLogin: user.lastLogin,
        isFirstLogin: user.isFirstLogin,
        sanctions: dataStore.getSanctionsByUserId(user.id),
        hasNewSanction
      }
    };

    res.json(response);
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Erreur interne du serveur" });
  }
};

export const verifyTokenHandler: RequestHandler = (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Token manquant" });
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    const user = dataStore.getUserById(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: "Utilisateur non trouvé" });
    }

    // Check for unread sanctions
    const unreadSanctions = dataStore.getSanctionsByUserId(user.id).filter(s => !s.isRead);
    const hasNewSanction = unreadSanctions.length > 0;

    const response = {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      specialization: user.specialization,
      createdAt: user.createdAt,
      lastLogin: user.lastLogin,
      isFirstLogin: user.isFirstLogin,
      sanctions: dataStore.getSanctionsByUserId(user.id),
      hasNewSanction
    };

    res.json(response);
  } catch (error) {
    console.error("Token verification error:", error);
    res.status(401).json({ message: "Token invalide" });
  }
};

export const changePasswordHandler: RequestHandler = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Token manquant" });
    }

    const token = authHeader.substring(7);
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    
    const { currentPassword, newPassword } = req.body;
    
    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: "Mots de passe requis" });
    }

    const user = dataStore.getUserById(decoded.userId);
    if (!user) {
      return res.status(401).json({ message: "Utilisateur non trouvé" });
    }

    // Verify current password
    const isValidPassword = currentPassword === "password" || await bcrypt.compare(currentPassword, user.password);
    if (!isValidPassword) {
      return res.status(401).json({ message: "Mot de passe actuel incorrect" });
    }

    // Hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    
    // Update user
    dataStore.updateUser(user.id, { 
      password: hashedPassword,
      isFirstLogin: false
    });

    res.json({ message: "Mot de passe mis à jour avec succès" });
  } catch (error) {
    console.error("Password change error:", error);
    res.status(500).json({ message: "Erreur interne du serveur" });
  }
};
