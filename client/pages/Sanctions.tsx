import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Shield, AlertTriangle, Eye, Clock, User } from "lucide-react";
import { useAuth } from "@/components/AuthContext";

export default function Sanctions() {
  const { user, isAuthenticated, loading } = useAuth();
  const [sanctions, setSanctions] = useState<any[]>([]);
  const [loadingSanctions, setLoadingSanctions] = useState(true);

  useEffect(() => {
    if (user) {
      fetchSanctions();
    }
  }, [user]);

  const fetchSanctions = async () => {
    try {
      const token = localStorage.getItem("tsi_token");
      const response = await fetch("/api/sanctions", {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setSanctions(data);
      }
    } catch (error) {
      console.error("Erreur lors du chargement des sanctions:", error);
    } finally {
      setLoadingSanctions(false);
    }
  };

  const markAsRead = async (sanctionId: string) => {
    try {
      const token = localStorage.getItem("tsi_token");
      await fetch(`/api/sanctions/${sanctionId}/read`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }
      });
      
      // Refresh sanctions
      fetchSanctions();
    } catch (error) {
      console.error("Erreur lors du marquage comme lu:", error);
    }
  };

  if (loading || loadingSanctions) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const getSanctionColor = (type: string) => {
    switch (type) {
      case "avertissement": return "bg-yellow-500";
      case "blâme": return "bg-orange-500";
      case "exclusion_temporaire": return "bg-red-500";
      case "exclusion_définitive": return "bg-red-900";
      default: return "bg-gray-500";
    }
  };

  const getSanctionLabel = (type: string) => {
    switch (type) {
      case "avertissement": return "Avertissement";
      case "blâme": return "Blâme";
      case "exclusion_temporaire": return "Exclusion Temporaire";
      case "exclusion_définitive": return "Exclusion Définitive";
      default: return type;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
            <Shield className="h-8 w-8 text-primary" />
            Mes Sanctions
          </h1>
          <p className="text-muted-foreground">
            Consultez votre dossier disciplinaire et l'historique de vos sanctions
          </p>
        </div>

        {/* Summary Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Résumé du Dossier
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">{sanctions.length}</div>
                <div className="text-sm text-muted-foreground">Total Sanctions</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-500">
                  {sanctions.filter(s => !s.isRead).length}
                </div>
                <div className="text-sm text-muted-foreground">Non Lues</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-500">
                  {sanctions.filter(s => s.type === "avertissement").length}
                </div>
                <div className="text-sm text-muted-foreground">Avertissements</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Sanctions List */}
        {sanctions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucune Sanction</h3>
              <p className="text-muted-foreground">
                Votre dossier disciplinaire est vierge. Continuez à respecter le règlement !
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {sanctions.map((sanction) => (
              <Card key={sanction.id} className={`${!sanction.isRead ? "border-orange-200 bg-orange-50" : ""}`}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className={`h-6 w-6 ${getSanctionColor(sanction.type).replace("bg-", "text-")}`} />
                      <div>
                        <CardTitle className="text-lg">
                          {getSanctionLabel(sanction.type)}
                        </CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-1">
                          <Clock className="h-4 w-4" />
                          {new Date(sanction.date).toLocaleDateString("fr-FR", {
                            year: "numeric",
                            month: "long",
                            day: "numeric"
                          })}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className={`${getSanctionColor(sanction.type)} text-white`}>
                        {getSanctionLabel(sanction.type)}
                      </Badge>
                      {!sanction.isRead && (
                        <Badge variant="outline" className="border-orange-500 text-orange-700">
                          Nouveau
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-sm text-muted-foreground mb-1">Motif :</h4>
                      <p className="text-foreground">{sanction.reason}</p>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-sm text-muted-foreground mb-1">Émise par :</h4>
                      <p className="text-foreground">{sanction.issuedBy}</p>
                    </div>
                    
                    {sanction.duration && (
                      <div>
                        <h4 className="font-semibold text-sm text-muted-foreground mb-1">Durée :</h4>
                        <p className="text-foreground">{sanction.duration}</p>
                      </div>
                    )}
                    
                    {!sanction.isRead && (
                      <div className="pt-3 border-t">
                        <Button 
                          size="sm" 
                          onClick={() => markAsRead(sanction.id)}
                          className="flex items-center gap-2"
                        >
                          <Eye className="h-4 w-4" />
                          Marquer comme lu
                        </Button>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Info Alert */}
        <Alert className="mt-6">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Si vous contestez une sanction ou souhaitez des explications supplémentaires, 
            contactez un responsable via Discord ou le formulaire de signalement.
          </AlertDescription>
        </Alert>
      </div>
    </div>
  );
}
