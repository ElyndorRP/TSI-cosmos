import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MessageSquare, ExternalLink, Users, Zap, ArrowLeft, Globe } from "lucide-react";
import { CosmosLogo } from "@/components/CosmosLogo";
import { motion } from "framer-motion";

export default function Discord() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-slate-900 dark:via-blue-900 dark:to-purple-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-gradient-to-br from-purple-400/20 to-blue-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, 30, 0],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-tr from-violet-400/20 to-pink-400/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, -40, 0],
            y: [0, 20, 0],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 200 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <CosmosLogo size="md" />
            </motion.div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                Discord EZ/TSI
              </h1>
              <p className="text-lg text-muted-foreground mt-2">
                Rejoignez notre communauté galactique
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge className="bg-gradient-to-r from-violet-500 to-purple-500 text-white px-4 py-2">
              <MessageSquare className="h-4 w-4 mr-2" />
              Communauté Active
            </Badge>
            <Badge className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-4 py-2">
              <Users className="h-4 w-4 mr-2" />
              TSI-Cosmos
            </Badge>
          </div>
        </motion.div>

        {/* Main Card */}
        <motion.div 
          className="max-w-4xl mx-auto"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        >
          <Card className="border-0 shadow-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl overflow-hidden">
            {/* Card Background Effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/5 via-purple-500/5 to-blue-500/5"></div>
            
            <CardHeader className="text-center relative pb-8">
              <motion.div 
                className="flex justify-center mb-6"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
              >
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-violet-500 to-purple-500 rounded-2xl flex items-center justify-center shadow-2xl">
                    <MessageSquare className="h-12 w-12 text-white" />
                  </div>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-violet-400/30 to-purple-400/30 rounded-2xl blur-xl"
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>
              </motion.div>
              
              <CardTitle className="text-3xl mb-4">
                <span className="bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Serveur Discord Officiel
                </span>
              </CardTitle>
              
              <CardDescription className="text-lg leading-relaxed max-w-2xl mx-auto">
                Connectez-vous avec la communauté TSI-Cosmos, participez aux discussions, 
                recevez les annonces importantes et collaborez avec vos collègues galactiques.
              </CardDescription>
            </CardHeader>
            
            <CardContent className="relative">
              <div className="space-y-8">
                {/* Features Grid */}
                <div className="grid md:grid-cols-2 gap-6">
                  {[
                    {
                      icon: Users,
                      title: "Communauté Active",
                      description: "Échangez avec les membres TSI du monde entier",
                      gradient: "from-blue-500 to-cyan-500"
                    },
                    {
                      icon: Zap,
                      title: "Notifications Instantanées",
                      description: "Recevez les alertes et annonces en temps réel",
                      gradient: "from-purple-500 to-pink-500"
                    },
                    {
                      icon: MessageSquare,
                      title: "Canaux Spécialisés",
                      description: "Discussions par spécialisation et département",
                      gradient: "from-green-500 to-teal-500"
                    },
                    {
                      icon: Globe,
                      title: "Support 24/7",
                      description: "Assistance et support communautaire continu",
                      gradient: "from-orange-500 to-red-500"
                    }
                  ].map((feature, index) => (
                    <motion.div
                      key={feature.title}
                      className="flex items-start gap-4 p-4 rounded-lg bg-gradient-to-r from-white/50 to-slate-50/50 dark:from-slate-800/50 dark:to-slate-700/50"
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                    >
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${feature.gradient} text-white shadow-lg`}>
                        <feature.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Call to Action */}
                <motion.div 
                  className="text-center pt-8 border-t border-gradient-to-r from-violet-200 to-purple-200"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                >
                  <h3 className="text-xl font-bold mb-4">Prêt à rejoindre l'aventure ?</h3>
                  <p className="text-muted-foreground mb-6">
                    Cliquez sur le bouton ci-dessous pour accéder au serveur Discord officiel TSI-Cosmos
                  </p>
                  
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button 
                        className="bg-gradient-to-r from-violet-500 via-purple-500 to-blue-500 hover:from-violet-600 hover:via-purple-600 hover:to-blue-600 border-0 text-white py-3 px-8 text-lg font-semibold shadow-lg"
                        size="lg"
                        onClick={() => window.open("https://discord.gg/your-tsi-server", "_blank")}
                      >
                        <MessageSquare className="h-5 w-5 mr-2" />
                        Rejoindre Discord
                        <ExternalLink className="h-5 w-5 ml-2" />
                      </Button>
                    </motion.div>
                    
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button asChild variant="outline" size="lg" className="border-purple-200 hover:border-purple-400 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
                        <Link to="/dashboard">
                          <ArrowLeft className="h-5 w-5 mr-2" />
                          Retour au Dashboard
                        </Link>
                      </Button>
                    </motion.div>
                  </div>
                </motion.div>

                {/* Info Notice */}
                <motion.div 
                  className="bg-gradient-to-r from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20 p-4 rounded-lg border border-violet-200 dark:border-violet-800"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  <p className="text-sm text-violet-800 dark:text-violet-200 text-center">
                    💡 <strong>Info :</strong> Le lien Discord sera fourni par votre administrateur TSI-Cosmos. 
                    Contactez un responsable si vous n'avez pas encore accès au serveur.
                  </p>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
