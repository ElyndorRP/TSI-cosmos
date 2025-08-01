import { RequestHandler } from "express";
import { dataStore } from "../data/store";
import { Report } from "@shared/types";

const sendDiscordWebhook = async (reportData: any, reporterName?: string) => {
  const webhookUrl = process.env.DISCORD_WEBHOOK_SIGNALEMENT;
  
  if (!webhookUrl) {
    console.warn("Discord webhook URL not configured for reports");
    return;
  }
  
  const embed = {
    title: "🚨 Nouveau Signalement",
    color: 0xe74c3c,
    fields: [
      {
        name: "Signalé par",
        value: reporterName || "Anonyme",
        inline: true
      },
      {
        name: "Catégorie",
        value: reportData.category,
        inline: true
      },
      {
        name: "Utilisateur concerné",
        value: reportData.reportedUser || "Non spécifié",
        inline: false
      },
      {
        name: "Description",
        value: reportData.description,
        inline: false
      }
    ],
    timestamp: new Date().toISOString(),
    footer: {
      text: "TSI Management System"
    }
  };
  
  if (reportData.evidence) {
    embed.fields.push({
      name: "Preuves/Détails",
      value: reportData.evidence,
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

export const createReportHandler: RequestHandler = async (req, res) => {
  try {
    const { reporterName, reportedUser, category, description, evidence } = req.body;
    
    if (!category || !description) {
      return res.status(400).json({ message: "Catégorie et description sont requis" });
    }
    
    const report: Report = {
      id: `report-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      reporterName,
      reportedUser,
      category,
      description,
      evidence,
      date: new Date().toISOString(),
      status: "pending"
    };
    
    dataStore.addReport(report);
    
    // Send Discord webhook
    await sendDiscordWebhook(report, reporterName);
    
    res.json({ message: "Signalement envoyé avec succès" });
  } catch (error) {
    console.error("Error creating report:", error);
    res.status(500).json({ message: "Erreur interne du serveur" });
  }
};

export const getReportsHandler: RequestHandler = (req, res) => {
  try {
    // This would typically require admin access
    const reports = dataStore.getAllReports();
    res.json(reports);
  } catch (error) {
    console.error("Error fetching reports:", error);
    res.status(500).json({ message: "Erreur interne du serveur" });
  }
};
