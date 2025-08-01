import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle, Send, Shield, CheckCircle, Info } from "lucide-react";

export default function Signalement() {
  const [formData, setFormData] = useState({
    reporterName: "",
    reportedUser: "",
    category: "",
    description: "",
    evidence: "",
    isAnonymous: false
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const reportData = {
        ...formData,
        reporterName: formData.isAnonymous ? undefined : formData.reporterName
      };

      const response = await fetch("/api/signalement", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(reportData)
      });

      if (response.ok) {
        setSubmitted(true);
        // Reset form
        setFormData({
          reporterName: "",
          reportedUser: "",
          category: "",
          description: "",
          evidence: "",
          isAnonymous: false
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

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-8 text-center">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h2 className="text-xl font-semibold mb-2">Signalement Envoyé</h2>
            <p className="text-muted-foreground mb-6">
              Votre signalement a été transmis aux 3 responsables via Discord. 
              Il sera traité dans les plus brefs délais.
            </p>
            <Button onClick={() => setSubmitted(false)} className="w-full">
              Nouveau Signalement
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
            <AlertTriangle className="h-8 w-8 text-primary" />
            Formulaire de Signalement
          </h1>
          <p className="text-muted-foreground">
            Signalez un incident, un comportement inapproprié ou une violation du règlement
          </p>
        </div>

        {/* Important Notice */}
        <Alert className="mb-6">
          <Shield className="h-4 w-4" />
          <AlertDescription>
            Ce formulaire permet de signaler des incidents aux responsables TSI. 
            Tous les signalements sont transmis automatiquement aux 3 responsables via Discord 
            et seront traités avec la plus grande confidentialité.
          </AlertDescription>
        </Alert>

        {/* Form */}
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Détails du Signalement</CardTitle>
              <CardDescription>
                Remplissez les informations concernant l'incident à signaler. 
                Plus vous fournirez de détails, plus notre traitement sera efficace.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Anonymous Option */}
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="anonymous"
                    checked={formData.isAnonymous}
                    onCheckedChange={(checked) => 
                      setFormData({ ...formData, isAnonymous: checked as boolean })
                    }
                    disabled={submitting}
                  />
                  <Label htmlFor="anonymous" className="text-sm font-medium">
                    Signalement anonyme
                  </Label>
                </div>

                {/* Reporter Name */}
                {!formData.isAnonymous && (
                  <div className="space-y-2">
                    <Label htmlFor="reporterName">Votre Nom (optionnel)</Label>
                    <Input
                      id="reporterName"
                      type="text"
                      placeholder="Votre nom complet"
                      value={formData.reporterName}
                      onChange={(e) => setFormData({ ...formData, reporterName: e.target.value })}
                      disabled={submitting}
                    />
                  </div>
                )}

                {/* Reported User */}
                <div className="space-y-2">
                  <Label htmlFor="reportedUser">Personne Concernée (optionnel)</Label>
                  <Input
                    id="reportedUser"
                    type="text"
                    placeholder="Nom de la personne concernée par le signalement"
                    value={formData.reportedUser}
                    onChange={(e) => setFormData({ ...formData, reportedUser: e.target.value })}
                    disabled={submitting}
                  />
                </div>

                {/* Category */}
                <div className="space-y-2">
                  <Label htmlFor="category">Type d'Incident *</Label>
                  <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                    <SelectTrigger disabled={submitting}>
                      <SelectValue placeholder="Sélectionner le type d'incident" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="comportement">Comportement Inapproprié</SelectItem>
                      <SelectItem value="reglement">Violation du Règlement</SelectItem>
                      <SelectItem value="harcelement">Harcèlement</SelectItem>
                      <SelectItem value="discrimination">Discrimination</SelectItem>
                      <SelectItem value="violence">Violence ou Menaces</SelectItem>
                      <SelectItem value="fraude">Fraude ou Tricherie</SelectItem>
                      <SelectItem value="technique">Problème Technique</SelectItem>
                      <SelectItem value="autre">Autre</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">Description Détaillée *</Label>
                  <Textarea
                    id="description"
                    placeholder="Décrivez l'incident en détail : que s'est-il passé, quand, où, qui était impliqué..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    required
                    disabled={submitting}
                    rows={5}
                  />
                </div>

                {/* Evidence */}
                <div className="space-y-2">
                  <Label htmlFor="evidence">Preuves et Détails Supplémentaires (optionnel)</Label>
                  <Textarea
                    id="evidence"
                    placeholder="Ajoutez des détails supplémentaires, témoins, captures d'écran disponibles, dates précises..."
                    value={formData.evidence}
                    onChange={(e) => setFormData({ ...formData, evidence: e.target.value })}
                    disabled={submitting}
                    rows={3}
                  />
                </div>

                {/* Info Alert */}
                <Alert>
                  <Info className="h-4 w-4" />
                  <AlertDescription>
                    Votre signalement sera transmis automatiquement aux 3 responsables TSI via Discord. 
                    Ils vous recontacteront si des informations supplémentaires sont nécessaires.
                  </AlertDescription>
                </Alert>

                {/* Submit Button */}
                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={submitting || !formData.category || !formData.description}
                >
                  {submitting ? (
                    "Envoi en cours..."
                  ) : (
                    <>
                      <Send className="h-4 w-4 mr-2" />
                      Envoyer le Signalement
                    </>
                  )}
                </Button>
              </form>

              {/* Footer Info */}
              <div className="mt-6 pt-6 border-t">
                <p className="text-sm text-muted-foreground text-center">
                  Les signalements sont traités avec confidentialité et selon les procédures TSI. 
                  Les signalements abusifs ou de mauvaise foi peuvent faire l'objet de sanctions.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
