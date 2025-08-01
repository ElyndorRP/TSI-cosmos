import { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { dataStore } from "../data/store";
import { Sanction } from "@shared/types";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

const verifyToken = (req: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new Error("Token manquant");
  }
  
  const token = authHeader.substring(7);
  return jwt.verify(token, JWT_SECRET) as any;
};

export const updateUserHandler: RequestHandler = async (req, res) => {
  try {
    const decoded = verifyToken(req);
    const currentUser = dataStore.getUserById(decoded.userId);
    
    if (!currentUser || currentUser.role !== "manager") {
      return res.status(403).json({ message: "Accès refusé - Manager requis" });
    }
    
    const { userId } = req.params;
    const { name, email, role, specialization } = req.body;
    
    const targetUser = dataStore.getUserById(userId);
    if (!targetUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    
    // Update user data
    const updated = dataStore.updateUser(userId, {
      name,
      email,
      role,
      specialization: specialization || undefined
    });
    
    if (updated) {
      res.json({ message: "Utilisateur mis à jour avec succès" });
    } else {
      res.status(500).json({ message: "Erreur lors de la mise à jour" });
    }
  } catch (error) {
    console.error("Error updating user:", error);
    res.status(401).json({ message: "Non autorisé" });
  }
};

export const addSanctionHandler: RequestHandler = async (req, res) => {
  try {
    const decoded = verifyToken(req);
    const currentUser = dataStore.getUserById(decoded.userId);
    
    if (!currentUser || currentUser.role !== "manager") {
      return res.status(403).json({ message: "Accès refusé - Manager requis" });
    }
    
    const { userId } = req.params;
    const { type, reason, duration } = req.body;
    
    if (!type || !reason) {
      return res.status(400).json({ message: "Type et motif requis" });
    }
    
    const targetUser = dataStore.getUserById(userId);
    if (!targetUser) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    
    const newSanction: Sanction = {
      id: `sanction-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      userId: userId,
      type: type as any,
      reason,
      date: new Date().toISOString(),
      issuedBy: currentUser.name,
      issuedById: currentUser.id,
      duration: duration || undefined,
      isRead: false
    };
    
    dataStore.addSanction(newSanction);
    
    res.json({ message: "Sanction ajoutée avec succès", sanction: newSanction });
  } catch (error) {
    console.error("Error adding sanction:", error);
    res.status(401).json({ message: "Non autorisé" });
  }
};

export const deleteUserHandler: RequestHandler = async (req, res) => {
  try {
    const decoded = verifyToken(req);
    const currentUser = dataStore.getUserById(decoded.userId);
    
    if (!currentUser || currentUser.role !== "manager") {
      return res.status(403).json({ message: "Accès refusé - Manager requis" });
    }
    
    const { userId } = req.params;
    
    if (userId === currentUser.id) {
      return res.status(400).json({ message: "Impossible de supprimer son propre compte" });
    }
    
    const deleted = dataStore.deleteUser(userId);
    
    if (deleted) {
      res.json({ message: "Utilisateur supprimé avec succès" });
    } else {
      res.status(404).json({ message: "Utilisateur non trouvé" });
    }
  } catch (error) {
    console.error("Error deleting user:", error);
    res.status(401).json({ message: "Non autorisé" });
  }
};
