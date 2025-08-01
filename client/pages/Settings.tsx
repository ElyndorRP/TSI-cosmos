import { useState } from "react";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/components/ThemeProvider";
import { useAuth } from "@/components/AuthContext";
import { Settings as SettingsIcon, Palette, Moon, Sun, Monitor, Save, Bell, Shield, User } from "lucide-react";

export default function Settings() {
  const { user, isAuthenticated, loading } = useAuth();
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [autoSave, setAutoSave] = useState(true);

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

  const getThemeIcon = (themeValue: string) => {
    switch (themeValue) {
      case "light": return <Sun className="h-4 w-4" />;
      case "dark": return <Moon className="h-4 w-4" />;
      default: return <Monitor className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-10 -right-10 w-72 h-72 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-gradient-to-tr from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      <div className="relative container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent mb-2 flex items-center gap-3">
            <div className="relative">
              <SettingsIcon className="h-10 w-10 text-blue-600" />
              <div className="absolute inset-0 bg-blue-400/20 rounded-full blur-xl animate-pulse"></div>
            </div>
            Paramètres
          </h1>
          <p className="text-muted-foreground text-lg">
            Personnalisez votre expérience TSI-Cosmos
          </p>
        </div>

        <div className="max-w-4xl mx-auto space-y-8">
          {/* Theme Settings */}
          <Card className="border-0 shadow-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl">
            <CardHeader className="pb-6">
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="relative">
                  <Palette className="h-7 w-7 text-purple-600" />
                  <div className="absolute inset-0 bg-purple-400/20 rounded-full blur-xl animate-pulse"></div>
                </div>
                Apparence
              </CardTitle>
              <CardDescription className="text-base">
                Choisissez votre thème et personnalisez l'interface
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="theme" className="text-base font-semibold">Mode d'Affichage</Label>
                <Select value={theme} onValueChange={setTheme}>
                  <SelectTrigger className="w-full bg-white/70 dark:bg-slate-700/70 backdrop-blur-sm border-purple-200 dark:border-purple-800">
                    <div className="flex items-center gap-2">
                      {getThemeIcon(theme)}
                      <SelectValue />
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">
                      <div className="flex items-center gap-2">
                        <Sun className="h-4 w-4" />
                        Clair
                      </div>
                    </SelectItem>
                    <SelectItem value="dark">
                      <div className="flex items-center gap-2">
                        <Moon className="h-4 w-4" />
                        Sombre
                      </div>
                    </SelectItem>
                    <SelectItem value="system">
                      <div className="flex items-center gap-2">
                        <Monitor className="h-4 w-4" />
                        Système
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 text-white text-center">
                  <div className="text-sm font-medium">Couleur Principale</div>
                  <div className="text-xs opacity-90 mt-1">Bleu Cosmos</div>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white text-center">
                  <div className="text-sm font-medium">Couleur Secondaire</div>
                  <div className="text-xs opacity-90 mt-1">Violet Galactique</div>
                </div>
                <div className="p-4 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 text-white text-center">
                  <div className="text-sm font-medium">Couleur d'Accent</div>
                  <div className="text-xs opacity-90 mt-1">Cyan Stellaire</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notifications Settings */}
          <Card className="border-0 shadow-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="relative">
                  <Bell className="h-7 w-7 text-cyan-600" />
                  <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-xl animate-pulse"></div>
                </div>
                Notifications
              </CardTitle>
              <CardDescription className="text-base">
                Gérez vos préférences de notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-base font-medium">Notifications Push</Label>
                  <p className="text-sm text-muted-foreground">Recevez des notifications pour les nouvelles sanctions</p>
                </div>
                <Switch checked={notifications} onCheckedChange={setNotifications} />
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-base font-medium">Notifications Email</Label>
                  <p className="text-sm text-muted-foreground">Recevez un résumé hebdomadaire par email</p>
                </div>
                <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
              </div>
            </CardContent>
          </Card>

          {/* Account Settings */}
          <Card className="border-0 shadow-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="relative">
                  <User className="h-7 w-7 text-green-600" />
                  <div className="absolute inset-0 bg-green-400/20 rounded-full blur-xl animate-pulse"></div>
                </div>
                Compte
              </CardTitle>
              <CardDescription className="text-base">
                Informations de votre compte TSI-Cosmos
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Nom</Label>
                  <p className="text-lg font-semibold">{user?.name}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Email</Label>
                  <p className="text-lg font-semibold">{user?.email}</p>
                </div>
                <div>
                  <Label className="text-sm font-medium text-muted-foreground">Rôle</Label>
                  <div className="mt-1">
                    <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                      {user?.role === "manager" ? "Gestionnaire" : user?.role === "trainer" ? "Formateur" : "Membre"}
                    </Badge>
                  </div>
                </div>
                {user?.specialization && (
                  <div>
                    <Label className="text-sm font-medium text-muted-foreground">Spécialisation</Label>
                    <div className="mt-1">
                      <Badge variant="outline" className="border-purple-200 text-purple-700 dark:border-purple-800 dark:text-purple-300">
                        {user.specialization}
                      </Badge>
                    </div>
                  </div>
                )}
              </div>
              
              <Separator />
              
              <div className="flex items-center justify-between">
                <div className="space-y-1">
                  <Label className="text-base font-medium">Sauvegarde Automatique</Label>
                  <p className="text-sm text-muted-foreground">Sauvegarde automatique de vos préférences</p>
                </div>
                <Switch checked={autoSave} onCheckedChange={setAutoSave} />
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <Card className="border-0 shadow-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 text-white">
            <CardContent className="p-6">
              <Button 
                className="w-full bg-white/20 hover:bg-white/30 text-white border-white/30 backdrop-blur-sm text-lg py-3"
                variant="outline"
              >
                <Save className="h-5 w-5 mr-2" />
                Sauvegarder les Paramètres
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
