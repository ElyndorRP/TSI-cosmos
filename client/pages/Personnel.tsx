import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Users, Search, Shield, AlertTriangle, Edit, Wrench, UserCheck } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import { CosmosLogo } from "@/components/CosmosLogo";
import { motion } from "framer-motion";

export default function Personnel() {
  const { user, isAuthenticated, loading } = useAuth();
  const [users, setUsers] = useState<any[]>([]);
  const [filteredUsers, setFilteredUsers] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [loadingUsers, setLoadingUsers] = useState(true);
  
  // Edit Dialog State
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [editingUser, setEditingUser] = useState<any>(null);
  const [editForm, setEditForm] = useState({
    name: "",
    email: "",
    role: "",
    specialization: ""
  });
  
  // Sanction Dialog State
  const [showSanctionDialog, setShowSanctionDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [sanctionForm, setSanctionForm] = useState({
    type: "",
    reason: "",
    duration: ""
  });

  useEffect(() => {
    if (user && (user.role === "manager" || user.role === "trainer")) {
      fetchUsers();
    }
  }, [user]);

  useEffect(() => {
    filterUsers();
  }, [users, searchTerm, roleFilter]);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("tsi_token");
      const response = await fetch("/api/users", {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      if (response.ok) {
        const data = await response.json();
        setUsers(data);
      }
    } catch (error) {
      console.error("Erreur lors du chargement des utilisateurs:", error);
    } finally {
      setLoadingUsers(false);
    }
  };

  const filterUsers = () => {
    let filtered = users;
    
    if (searchTerm) {
      filtered = filtered.filter(u => 
        u.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        u.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    
    if (roleFilter !== "all") {
      filtered = filtered.filter(u => u.role === roleFilter);
    }
    
    setFilteredUsers(filtered);
  };

  const handleEditUser = (userData: any) => {
    setEditingUser(userData);
    setEditForm({
      name: userData.name,
      email: userData.email,
      role: userData.role,
      specialization: userData.specialization || ""
    });
    setShowEditDialog(true);
  };

  const handleSaveEdit = async () => {
    try {
      const token = localStorage.getItem("tsi_token");
      const response = await fetch(`/api/users/${editingUser.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(editForm)
      });

      if (response.ok) {
        fetchUsers(); // Refresh the list
        setShowEditDialog(false);
        setEditingUser(null);
      }
    } catch (error) {
      console.error("Erreur lors de la modification:", error);
    }
  };

  const handleAddSanction = (userData: any) => {
    setSelectedUser(userData);
    setSanctionForm({
      type: "",
      reason: "",
      duration: ""
    });
    setShowSanctionDialog(true);
  };

  const handleSaveSanction = async () => {
    try {
      const token = localStorage.getItem("tsi_token");
      const response = await fetch(`/api/users/${selectedUser.id}/sanctions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(sanctionForm)
      });

      if (response.ok) {
        fetchUsers(); // Refresh the list
        setShowSanctionDialog(false);
        setSelectedUser(null);
      }
    } catch (error) {
      console.error("Erreur lors de l'ajout de sanction:", error);
    }
  };

  if (loading || loadingUsers) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 flex items-center justify-center">
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <CosmosLogo size="md" />
          <motion.div
            className="w-6 h-6 border-2 border-purple-500 border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
        </motion.div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== "manager" && user?.role !== "trainer") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 flex items-center justify-center p-4">
        <Alert className="max-w-md">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            Accès refusé. Cette page est réservée aux gestionnaires et formateurs TSI.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "manager": return "from-red-500 to-orange-500";
      case "trainer": return "from-blue-500 to-cyan-500";
      default: return "from-green-500 to-teal-500";
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "manager": return "Technicien en Chef";
      case "trainer": return "Formateur TSI";
      default: return "Technicien";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-10 -right-10 w-72 h-72 bg-gradient-to-br from-blue-400/10 to-purple-400/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <CosmosLogo size="md" />
            </motion.div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                Gestion du Personnel TSI
              </h1>
              <p className="text-lg text-muted-foreground mt-2">
                Administration des techniciens et gestion des sanctions
              </p>
            </div>
          </div>
        </motion.div>

        {/* Filters and Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="mb-6 border-0 shadow-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Search className="h-5 w-5 text-blue-600" />
                Recherche et Filtres
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Label htmlFor="search">Rechercher un technicien</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Nom ou email du technicien..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm"
                    />
                  </div>
                </div>
                <div className="md:w-48">
                  <Label>Fonction TSI</Label>
                  <Select value={roleFilter} onValueChange={setRoleFilter}>
                    <SelectTrigger className="bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm">
                      <SelectValue placeholder="Toutes les fonctions" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Toutes les fonctions</SelectItem>
                      <SelectItem value="member">Techniciens</SelectItem>
                      <SelectItem value="trainer">Formateurs TSI</SelectItem>
                      <SelectItem value="manager">Techniciens en Chef</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats Cards */}
        <motion.div 
          className="grid md:grid-cols-4 gap-4 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {[
            { label: "Total Techniciens", value: users.length, color: "from-blue-500 to-purple-500" },
            { label: "Techniciens", value: users.filter(u => u.role === "member").length, color: "from-green-500 to-teal-500" },
            { label: "Formateurs", value: users.filter(u => u.role === "trainer").length, color: "from-blue-500 to-cyan-500" },
            { label: "Chefs d'Équipe", value: users.filter(u => u.role === "manager").length, color: "from-red-500 to-orange-500" }
          ].map((stat, index) => (
            <Card key={index} className="border-0 shadow-lg bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl">
              <CardContent className="p-6 text-center">
                <div className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </motion.div>

        {/* Users List */}
        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          {filteredUsers.map((userData, index) => (
            <motion.div
              key={userData.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 + index * 0.05 }}
            >
              <Card className="border-0 shadow-lg bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`h-12 w-12 rounded-full bg-gradient-to-br ${getRoleBadgeColor(userData.role)} flex items-center justify-center shadow-lg`}>
                        <UserCheck className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{userData.name}</h3>
                        <p className="text-sm text-muted-foreground">{userData.email}</p>
                        {userData.specialization && (
                          <p className="text-sm text-blue-600 font-medium">🔧 {userData.specialization}</p>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      <Badge className={`bg-gradient-to-r ${getRoleBadgeColor(userData.role)} text-white px-3 py-1`}>
                        {getRoleLabel(userData.role)}
                      </Badge>
                      
                      {userData.sanctions && userData.sanctions.length > 0 && (
                        <Badge variant="outline" className="border-orange-500 text-orange-700">
                          {userData.sanctions.length} sanction(s)
                        </Badge>
                      )}
                      
                      {user?.role === "manager" && (
                        <div className="flex gap-2">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleEditUser(userData)}
                            className="hover:bg-blue-50 hover:border-blue-300"
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleAddSanction(userData)}
                            className="hover:bg-orange-50 hover:border-orange-300"
                          >
                            <Shield className="h-4 w-4" />
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {filteredUsers.length === 0 && (
          <Card className="border-0 shadow-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl">
            <CardContent className="py-12 text-center">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Aucun Technicien Trouvé</h3>
              <p className="text-muted-foreground">
                Modifiez vos critères de recherche ou ajoutez de nouveaux techniciens TSI.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Edit User Dialog */}
        <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Edit className="h-5 w-5 text-blue-600" />
                Modifier le Technicien
              </DialogTitle>
              <DialogDescription>
                Modifiez les informations du technicien {editingUser?.name}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="edit-name">Nom complet</Label>
                <Input
                  id="edit-name"
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  placeholder="Nom du technicien"
                />
              </div>
              
              <div>
                <Label htmlFor="edit-email">Email</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                  placeholder="email@tsi.fr"
                />
              </div>
              
              <div>
                <Label htmlFor="edit-role">Fonction TSI</Label>
                <Select value={editForm.role} onValueChange={(value) => setEditForm({...editForm, role: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner une fonction" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="member">Technicien</SelectItem>
                    <SelectItem value="trainer">Formateur TSI</SelectItem>
                    {user?.role === "manager" && (
                      <SelectItem value="manager">Technicien en Chef</SelectItem>
                    )}
                  </SelectContent>
                </Select>
              </div>
              
              {(editForm.role === "trainer" || editForm.role === "manager") && (
                <div>
                  <Label htmlFor="edit-specialization">Spécialisation</Label>
                  <Select value={editForm.specialization} onValueChange={(value) => setEditForm({...editForm, specialization: value})}>
                    <SelectTrigger>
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
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowEditDialog(false)}>
                Annuler
              </Button>
              <Button onClick={handleSaveEdit} className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                <Wrench className="h-4 w-4 mr-2" />
                Sauvegarder
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Sanction Dialog */}
        <Dialog open={showSanctionDialog} onOpenChange={setShowSanctionDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-orange-600" />
                Ajouter une Sanction
              </DialogTitle>
              <DialogDescription>
                Ajouter une sanction disciplinaire pour {selectedUser?.name}
              </DialogDescription>
            </DialogHeader>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="sanction-type">Type de Sanction</Label>
                <Select value={sanctionForm.type} onValueChange={(value) => setSanctionForm({...sanctionForm, type: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Sélectionner le type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="avertissement">Avertissement</SelectItem>
                    <SelectItem value="blâme">Blâme</SelectItem>
                    <SelectItem value="exclusion_temporaire">Exclusion Temporaire</SelectItem>
                    <SelectItem value="exclusion_définitive">Exclusion Définitive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div>
                <Label htmlFor="sanction-reason">Motif de la Sanction</Label>
                <Textarea
                  id="sanction-reason"
                  value={sanctionForm.reason}
                  onChange={(e) => setSanctionForm({...sanctionForm, reason: e.target.value})}
                  placeholder="Détaillez le motif de la sanction..."
                  rows={3}
                />
              </div>
              
              {sanctionForm.type === "exclusion_temporaire" && (
                <div>
                  <Label htmlFor="sanction-duration">Durée</Label>
                  <Input
                    id="sanction-duration"
                    value={sanctionForm.duration}
                    onChange={(e) => setSanctionForm({...sanctionForm, duration: e.target.value})}
                    placeholder="ex: 7 jours, 1 semaine..."
                  />
                </div>
              )}
            </div>
            
            <DialogFooter>
              <Button variant="outline" onClick={() => setShowSanctionDialog(false)}>
                Annuler
              </Button>
              <Button 
                onClick={handleSaveSanction} 
                className="bg-gradient-to-r from-orange-500 to-red-500 text-white"
                disabled={!sanctionForm.type || !sanctionForm.reason}
              >
                <Shield className="h-4 w-4 mr-2" />
                Ajouter Sanction
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
