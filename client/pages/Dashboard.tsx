import { useEffect } from "react";
import { Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { User, AlertTriangle, Calendar, Users, FileText, Clock, Settings, Zap, Rocket, Star, BookOpen, MessageSquare } from "lucide-react";
import { useAuth } from "@/components/AuthContext";
import { CosmosLogo } from "@/components/CosmosLogo";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900">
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
      default: return "Technicien TSI";
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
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
        
        <motion.div
          className="absolute -bottom-10 -left-10 w-96 h-96 bg-gradient-to-tr from-purple-400/10 to-cyan-400/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <motion.div 
        className="container mx-auto px-4 py-8 relative z-10"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Welcome Header */}
        <motion.div className="mb-8" variants={itemVariants}>
          <div className="flex items-center gap-4 mb-4">
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <CosmosLogo size="md" />
            </motion.div>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                Bienvenue, {user?.name}
              </h1>
              <p className="text-lg text-muted-foreground mt-1">
                Centre de contrôle des Techniciens de Surface Intensif
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <Badge className={`bg-gradient-to-r ${getRoleBadgeColor(user?.role || "")} text-white px-4 py-2 text-sm shadow-lg`}>
                <Star className="h-4 w-4 mr-2" />
                {getRoleLabel(user?.role || "")}
              </Badge>
            </motion.div>
            
            {user?.specialization && (
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <Badge variant="outline" className="border-purple-300 text-purple-700 dark:border-purple-700 dark:text-purple-300 px-3 py-2">
                  <Zap className="h-4 w-4 mr-2" />
                  {user.specialization}
                </Badge>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* Sanction Notification */}
        {user?.hasNewSanction && (
          <motion.div variants={itemVariants}>
            <Alert className="mb-6 border-orange-200 bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 shadow-lg">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
              >
                <AlertTriangle className="h-5 w-5 text-orange-600" />
              </motion.div>
              <AlertDescription className="text-orange-800 dark:text-orange-200 font-medium">
                ⚠️ Vous avez reçu de nouvelles sanctions. Consultez la page "Mes Sanctions" pour plus d'informations.
              </AlertDescription>
            </Alert>
          </motion.div>
        )}

        {/* Quick Actions Grid */}
        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8"
          variants={containerVariants}
        >
          {[
            { 
              title: "Mes Sanctions", 
              desc: "Consultez votre dossier disciplinaire", 
              icon: AlertTriangle, 
              href: "/sanctions",
              count: user?.sanctions?.length || 0,
              countLabel: "sanction(s)",
              gradient: "from-orange-500 to-red-500"
            },
            { 
              title: "Demande d'Absence", 
              desc: "Formulaire d'absence officiel", 
              icon: Calendar, 
              href: "/absence",
              gradient: "from-blue-500 to-cyan-500"
            },
            {
              title: "Règlement TSI",
              desc: "Documentation officielle TSI",
              icon: FileText,
              href: "/reglement",
              gradient: "from-purple-500 to-pink-500"
            },
            {
              title: "Documentation Formation",
              desc: "Centre de formation TSI",
              icon: BookOpen,
              href: "/documentation",
              gradient: "from-emerald-500 to-teal-500"
            },
            {
              title: "Signalement",
              desc: "Système de signalement TSI",
              icon: AlertTriangle,
              href: "/signalement",
              gradient: "from-red-500 to-pink-500"
            },
            {
              title: "Discord EZ/TSI",
              desc: "Communauté des techniciens",
              icon: MessageSquare,
              href: "/discord",
              gradient: "from-violet-500 to-purple-500"
            },
            ...(user?.role === "manager" || user?.role === "trainer" ? [{
              title: "Centre de Contrôle", 
              desc: "Gestion des entités cosmiques", 
              icon: Users, 
              href: "/personnel",
              gradient: "from-green-500 to-teal-500"
            }] : []),
            ...(user?.role === "manager" ? [{
              title: "Générateur d'Entités", 
              desc: "Créer de nouveaux comptes", 
              icon: User, 
              href: "/create-account",
              gradient: "from-indigo-500 to-purple-500"
            }] : []),
            { 
              title: "Paramètres Cosmos", 
              desc: "Personnalisez votre expérience", 
              icon: Settings, 
              href: "/settings",
              gradient: "from-cyan-500 to-blue-500"
            }
          ].map((item, index) => (
            <motion.div
              key={item.title}
              variants={itemVariants}
              whileHover={{ 
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
              }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Card className="border-0 shadow-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl overflow-hidden relative group">
                {/* Animated background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
                
                <CardHeader className="relative">
                  <div className="flex items-center gap-3">
                    <motion.div
                      className={`p-3 rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-lg`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <item.icon className="h-6 w-6" />
                    </motion.div>
                    <div className="flex-1">
                      <CardTitle className="text-lg font-bold">{item.title}</CardTitle>
                      <CardDescription className="text-sm">
                        {item.desc}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="flex items-center justify-between">
                    {item.count !== undefined && (
                      <div className="text-center">
                        <div className={`text-2xl font-bold bg-gradient-to-r ${item.gradient} bg-clip-text text-transparent`}>
                          {item.count}
                        </div>
                        <div className="text-xs text-muted-foreground">{item.countLabel}</div>
                      </div>
                    )}
                    
                    <motion.div
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400 }}
                      className="ml-auto"
                    >
                      <Button asChild size="sm" className={`bg-gradient-to-r ${item.gradient} hover:opacity-90 border-0 text-white shadow-lg`}>
                        <Link to={item.href}>
                          <Rocket className="h-4 w-4 mr-2" />
                          Accéder
                        </Link>
                      </Button>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Recent Activity */}
        <motion.div variants={itemVariants}>
          <Card className="border-0 shadow-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <motion.div
                  className="p-2 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 text-white"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <Clock className="h-6 w-6" />
                </motion.div>
                <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                  Activité Récente TSI
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {user?.lastLogin && (
                  <motion.div 
                    className="flex items-center justify-between py-3 px-4 rounded-lg bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20"
                    whileHover={{ scale: 1.02 }}
                  >
                    <span className="font-medium">Dernière connexion</span>
                    <span className="text-muted-foreground">
                      {new Date(user.lastLogin).toLocaleDateString("fr-FR", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                      })}
                    </span>
                  </motion.div>
                )}
                
                {user?.sanctions && user.sanctions.length > 0 && (
                  <motion.div 
                    className="flex items-center justify-between py-3 px-4 rounded-lg bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20"
                    whileHover={{ scale: 1.02 }}
                  >
                    <span className="font-medium">Dernière sanction reçue</span>
                    <span className="text-muted-foreground">
                      {new Date(user.sanctions[user.sanctions.length - 1].date).toLocaleDateString("fr-FR")}
                    </span>
                  </motion.div>
                )}
                
                <motion.div 
                  className="flex items-center justify-between py-3 px-4 rounded-lg bg-gradient-to-r from-green-50 to-teal-50 dark:from-green-900/20 dark:to-teal-900/20"
                  whileHover={{ scale: 1.02 }}
                >
                  <span className="font-medium">Compte TSI créé</span>
                  <span className="text-muted-foreground">
                    {new Date(user?.createdAt || "").toLocaleDateString("fr-FR")}
                  </span>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}
