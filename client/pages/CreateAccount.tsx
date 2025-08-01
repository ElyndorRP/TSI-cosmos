import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { UserPlus, Copy, Eye, EyeOff, AlertTriangle, Check } from "lucide-react";
import { useAuth } from "@/components/AuthContext";

export default function CreateAccount() {
  const { user, isAuthenticated, loading } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "",
    specialization: ""
  });
  const [creating, setCreating] = useState(false);
  const [showCredentials, setShowCredentials] = useState(false);
  const [generatedCredentials, setGeneratedCredentials] = useState<{
    email: string;
    password: string;
  } | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState({ email: false, password: false });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);

    try {
      const token = localStorage.getItem("tsi_token");
      const response = await fetch("/api/users/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        const data = await response.json();
        setGeneratedCredentials({
          email: data.user.email,
          password: data.temporaryPassword
        });
        setShowCredentials(true);
        
        // Reset form
        setFormData({
          name: "",
          email: "",
          role: "",
          specialization: ""
        });
      } else {
        const error = await response.json();
        console.error("Erreur:", error.message);
      }
    } catch (error) {
      console.error("Erreur lors de la création:", error);
    } finally {
      setCreating(false);
    }
  };

  const copyToClipboard = async (text: string, type: "email" | "password") => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied({ ...copied, [type]: true });
      setTimeout(() => {
        setCopied({ ...copied, [type]: false });
      }, 2000);
    } catch (error) {
      console.error("Erreur lors de la copie:", error);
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

  if (user?.role !== "manager" && user?.role !== "trainer") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4">
        <Alert className="max-w-md">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Accès refusé. Cette page est réservée aux gestionnaires et formateurs.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2 flex items-center gap-3">
            <UserPlus className="h-8 w-8 text-primary" />
            Créer un Compte
          </h1>
          <p className="text-muted-foreground">
            Créez un nouveau compte utilisateur avec des identifiants générés automatiquement
          </p>
        </div>

        {/* Creation Form */}
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Informations du Nouvel Utilisateur</CardTitle>
              <CardDescription>
                Remplissez les informations pour créer un nouveau compte. 
                Un identifiant et un mot de passe temporaire seront générés automatiquement.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Nom Complet *</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Prénom Nom"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    disabled={creating}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="prenom.nom@tsi.fr"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    disabled={creating}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Rôle *</Label>
                  <Select value={formData.role} onValueChange={(value) => setFormData({ ...formData, role: value })}>
                    <SelectTrigger disabled={creating}>
                      <SelectValue placeholder="Sélectionner un rôle" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="member">Membre</SelectItem>
                      <SelectItem value="trainer">Formateur</SelectItem>
                      {user?.role === "manager" && (
                        <SelectItem value="manager">Gestionnaire</SelectItem>
                      )}
                    </SelectContent>
                  </Select>
                </div>

                {(formData.role === "trainer" || formData.role === "manager") && (
                  <div className="space-y-2">
                    <Label htmlFor="specialization">Spécialisation</Label>
                    <Select value={formData.specialization} onValueChange={(value) => setFormData({ ...formData, specialization: value })}>
                      <SelectTrigger disabled={creating}>
                        <SelectValue placeholder="Sélectionner une spécialisation" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Formateur">Formateur</SelectItem>
                        <SelectItem value="Décorateur">Décorateur</SelectItem>
                        <SelectItem value="TEM">TEM</SelectItem>
                        <SelectItem value="TMC">TMC</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription>
                    Un identifiant et un mot de passe temporaire seront générés automatiquement. 
                    L'utilisateur devra changer son mot de passe lors de sa première connexion.
                  </AlertDescription>
                </Alert>

                <Button 
                  type="submit" 
                  className="w-full" 
                  disabled={creating || !formData.name || !formData.email || !formData.role}
                >
                  {creating ? "Création en cours..." : "Créer le Compte"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Credentials Dialog */}
        <Dialog open={showCredentials} onOpenChange={setShowCredentials}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Check className="h-5 w-5 text-green-500" />
                Compte Créé avec Succès
              </DialogTitle>
              <DialogDescription>
                Voici les identifiants temporaires générés. Communiquez-les à l'utilisateur de manière sécurisée.
              </DialogDescription>
            </DialogHeader>
            
            {generatedCredentials && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Identifiant / Email</Label>
                  <div className="flex items-center gap-2">
                    <Input 
                      value={generatedCredentials.email} 
                      readOnly 
                      className="font-mono text-sm"
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(generatedCredentials.email, "email")}
                    >
                      {copied.email ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label>Mot de Passe Temporaire</Label>
                  <div className="flex items-center gap-2">
                    <Input 
                      type={showPassword ? "text" : "password"}
                      value={generatedCredentials.password} 
                      readOnly 
                      className="font-mono text-sm"
                    />
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => copyToClipboard(generatedCredentials.password, "password")}
                    >
                      {copied.password ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>

                <Alert>
                  <AlertTriangle className="h-4 w-4" />
                  <AlertDescription className="text-sm">
                    L'utilisateur devra changer son mot de passe lors de sa première connexion.
                    Assurez-vous de lui communiquer ces identifiants de manière sécurisée.
                  </AlertDescription>
                </Alert>

                <Button 
                  onClick={() => setShowCredentials(false)}
                  className="w-full"
                >
                  Fermer
                </Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
