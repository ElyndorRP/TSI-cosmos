import { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { dataStore } from "../data/store";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

const verifyToken = (req: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new Error("Token manquant");
  }
  
  const token = authHeader.substring(7);
  return jwt.verify(token, JWT_SECRET) as any;
};

export const getSanctionsHandler: RequestHandler = (req, res) => {
  try {
    const decoded = verifyToken(req);
    const sanctions = dataStore.getSanctionsByUserId(decoded.userId);
    
    res.json(sanctions);
  } catch (error) {
    console.error("Error fetching sanctions:", error);
    res.status(401).json({ message: "Non autorisé" });
  }
};

export const markSanctionAsReadHandler: RequestHandler = (req, res) => {
  try {
    const decoded = verifyToken(req);
    const { sanctionId } = req.params;
    
    // Verify the sanction belongs to the user
    const sanction = dataStore.getSanctionsByUserId(decoded.userId).find(s => s.id === sanctionId);
    if (!sanction) {
      return res.status(404).json({ message: "Sanction non trouvée" });
    }
    
    const success = dataStore.markSanctionAsRead(sanctionId);
    if (success) {
      res.json({ message: "Sanction marquée comme lue" });
    } else {
      res.status(500).json({ message: "Erreur lors de la mise à jour" });
    }
  } catch (error) {
    console.error("Error marking sanction as read:", error);
    res.status(401).json({ message: "Non autorisé" });
  }
};
