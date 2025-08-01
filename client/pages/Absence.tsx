import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Calendar, Send, AlertTriangle, Clock, CheckCircle } from "lucide-react";
import { useAuth } from "@/components/AuthContext";

export default function Absence() {
  const { user, isAuthenticated, loading } = useAuth();
  const [formData, setFormData] = useState({
    startDate: "",
    endDate: "",
    category: "",
    reason: "",
    evidence: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const token = localStorage.getItem("tsi_token");
      const response = await fetch("/api/absence", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setSubmitted(true);
        // Reset form
        setFormData({
          startDate: "",
          endDate: "",
          category: "",
          reason: "",
          evidence: ""
        });
      } else {
        const error = await response.json();
        console.error("Erreur:", error.message);
      }
    } catch (error) {
      console.error("Erreur lors de l'envoi:", error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Demande Envoyée</h2>
            <p className="text-muted-foreground mb-6">
              Votre demande d'absence a été envoyée aux responsables via Discord. 
              Vous recevrez une réponse prochainement.
            </p>
            <Button onClick={() => setSubmitted(false)} className="w-full">
              Nouvelle Demande
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
            <Calendar className="h-8 w-8 text-primary" />
            Demande d'Absence
          </h1>
          <p className="text-muted-foreground">
            Formulaire officiel pour les demandes d'absence ou de congé
          </p>
        </div>

        {/* Form */}
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Informations de la Demande</CardTitle>
              <CardDescription>
                Remplissez tous les champs obligatoires. Votre demande sera envoyée 
                automatiquement aux 3 responsables via Discord.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Date Range */}
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="startDate">Date de Début *</Label>
                    <Input
                      id="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      required
                      disabled={submitting}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="endDate">Date de Fin *</Label>
                    <Input
                      id="endDate"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      required
                      disabled={submitting}
                      min={formData.startDate}
                    />
                  </div>
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <Label htmlFor="category">Type d'Absence *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger disabled={submitting}>
                      <SelectValue placeholder="Sélectionner le type d'absence" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="maladie">Maladie</SelectItem>
                      <SelectItem value="personnel">Raisons Personnelles</SelectItem>
                      <SelectItem value="formation">Formation Externe</SelectItem>
                      <SelectItem value="conge">Congés</SelectItem>
                      <SelectItem value="autre">Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Reason */}
                <div className="space-y-2">
                  <Label htmlFor="reason">Motif Détaillé *</Label>
                  <Textarea
                    id="reason"
                    placeholder="Expliquez en détail la raison de votre absence..."
                    value={formData.reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    required
                    disabled={submitting}
                    rows={4}
                  />
                </div>

                {/* Evidence */}
                <div className="space-y-2">
                  <Label htmlFor="evidence">Justificatifs (optionnel)</Label>
                  <Textarea
                    id="evidence"
                    placeholder="Décrivez les justificatifs que vous pouvez fournir (certificat médical, documents officiels, etc.)"
                    value={formData.evidence}
                    onChange={(e) => setFormData({ ...formData, evidence: e.target.value })}
                    disabled={submitting}
                    rows={3}
                  />
                </div>

                {/* Info Alerts */}
                <Alert>
                  <Clock className="h-4 w-4" />
                  <AlertDescription>
                    Votre demande sera envoyée automatiquement aux 3 responsables via Discord. 
                    Vous recevrez une réponse dans les plus brefs délais.
                  </AlertDescription>
                </Alert>

                {formData.category === "maladie" && (
                  <Alert>
                    <AlertTriangle className="h-4 w-4" />
                    <AlertDescription>
                      Pour les absences médicales, un justificatif sera requis. 
                      Merci de le transmettre dès que possible aux responsables.
                    </AlertDescription>
                  </Alert>
                )}

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={submitting || !formData.startDate || !formData.endDate || !formData.category || !formData.reason}
                >
                  {submitting ? (
                    "Envoi en cours..."
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Envoyer la Demande
                    </>
                  )}
                </Button>
              </form>

              {/* Footer Info */}
              <div className="mt-6 pt-6 border-t">
                <p className="text-sm text-muted-foreground text-center">
                  Cette demande sera horodatée et envoyée avec vos informations personnelles. 
                  Assurez-vous que toutes les informations sont correctes avant l'envoi.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
