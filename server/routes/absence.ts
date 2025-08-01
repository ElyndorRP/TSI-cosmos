import { RequestHandler } from "express";
import jwt from "jsonwebtoken";
import { dataStore } from "../data/store";
import { AbsenceRequest } from "@shared/types";

const JWT_SECRET = process.env.JWT_SECRET || "your-secret-key";

const verifyToken = (req: any) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    throw new Error("Token manquant");
  }
  
  const token = authHeader.substring(7);
  return jwt.verify(token, JWT_SECRET) as any;
};

const sendDiscordWebhook = async (absenceData: any, userName: string) => {
  const webhookUrl = process.env.DISCORD_WEBHOOK_ABSENCE;
  
  if (!webhookUrl) {
    console.warn("Discord webhook URL not configured for absence requests");
    return;
  }
  
  const embed = {
    title: "📅 Nouvelle Demande d'Absence",
    color: 0x3498db,
    fields: [
      {
        name: "Demandeur",
        value: userName,
        inline: true
      },
      {
        name: "Type",
        value: absenceData.category,
        inline: true
      },
      {
        name: "Période",
        value: `Du ${new Date(absenceData.startDate).toLocaleDateString("fr-FR")} au ${new Date(absenceData.endDate).toLocaleDateString("fr-FR")}`,
        inline: false
      },
      {
        name: "Motif",
        value: absenceData.reason,
        inline: false
      }
    ],
    timestamp: new Date().toISOString(),
    footer: {
      text: "TSI Management System"
    }
  };
  
  if (absenceData.evidence) {
    embed.fields.push({
      name: "Justificatifs",
      value: absenceData.evidence,
      inline: false
    });
  }
  
  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        embeds: [embed]
      })
    });
    
    if (!response.ok) {
      console.error("Failed to send Discord webhook:", response.statusText);
    }
  } catch (error) {
    console.error("Error sending Discord webhook:", error);
  }
};

export const createAbsenceRequestHandler: RequestHandler = async (req, res) => {
  try {
    const decoded = verifyToken(req);
    const user = dataStore.getUserById(decoded.userId);
    
    if (!user) {
      return res.status(401).json({ message: "Utilisateur non trouvé" });
    }
    
    const { startDate, endDate, category, reason, evidence } = req.body;
    
    if (!startDate || !endDate || !category || !reason) {
      return res.status(400).json({ message: "Tous les champs obligatoires doivent être remplis" });
    }
    
    const absenceRequest: AbsenceRequest = {
      id: `absence-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      startDate,
      endDate,
      reason,
      category,
      evidence,
      status: "pending",
      createdAt: new Date().toISOString()
    };
    
    dataStore.addAbsenceRequest(absenceRequest);
    
    // Send Discord webhook
    await sendDiscordWebhook(absenceRequest, user.name);
    
    res.json({ message: "Demande d'absence envoyée avec succès" });
  } catch (error) {
    console.error("Error creating absence request:", error);
    res.status(500).json({ message: "Erreur interne du serveur" });
  }
};

export const getAbsenceRequestsHandler: RequestHandler = (req, res) => {
  try {
    const decoded = verifyToken(req);
    const requests = dataStore.getAbsenceRequestsByUserId(decoded.userId);
    
    res.json(requests);
  } catch (error) {
    console.error("Error fetching absence requests:", error);
    res.status(401).json({ message: "Non autorisé" });
  }
};
