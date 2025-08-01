import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FileText, MessageSquare, AlertTriangle, LogIn, Users, Award, Clock, Zap, Sparkles, Rocket, BookOpen } from "lucide-react";
import { CosmosLogo } from "@/components/CosmosLogo";
import { motion } from "framer-motion";

export default function Index() {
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
        {/* Floating Orbs */}
        <motion.div
          className="absolute -top-10 -right-10 w-72 h-72 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"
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
          className="absolute -bottom-10 -left-10 w-96 h-96 bg-gradient-to-tr from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"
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
        
        <motion.div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gradient-to-r from-cyan-400/10 to-blue-400/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.1, 1],
            x: [-20, 20, -20],
            y: [-10, 10, -10],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Floating Particles */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, -100, -20],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <motion.section 
          className="container mx-auto px-4 py-20"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="text-center max-w-6xl mx-auto">
            <motion.div 
              className="flex justify-center mb-8"
              variants={itemVariants}
            >
              <div className="relative">
                <CosmosLogo size="lg" className="w-24 h-24" />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full blur-2xl"
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </motion.div>
            
            <motion.h1 
              className="text-5xl md:text-7xl font-bold mb-6"
              variants={itemVariants}
            >
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                TSI-Cosmos
              </span>
            </motion.h1>
            
            <motion.div 
              className="flex items-center justify-center gap-2 mb-8"
              variants={itemVariants}
            >
              <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 text-sm">
                <Sparkles className="h-4 w-4 mr-2" />
                Plateforme Nouvelle Génération
              </Badge>
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 text-sm">
                <Zap className="h-4 w-4 mr-2" />
                Interface Moderne
              </Badge>
            </motion.div>
            
            <motion.p 
              className="text-xl md:text-2xl text-muted-foreground mb-12 leading-relaxed max-w-4xl mx-auto"
              variants={itemVariants}
            >
              Découvrez la nouvelle plateforme de gestion TSI avec une interface futuriste, 
              des animations fluides et une expérience utilisateur révolutionnaire.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-6 justify-center"
              variants={itemVariants}
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button asChild size="lg" className="text-lg px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 border-0 shadow-2xl">
                  <Link to="/login">
                    <Rocket className="h-5 w-5 mr-2" />
                    Lancer l'Interface
                  </Link>
                </Button>
              </motion.div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4 border-2 border-purple-300 hover:border-purple-400 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
                  <Link to="/reglement">
                    <FileText className="h-5 w-5 mr-2" />
                    Documentation
                  </Link>
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </motion.section>

        {/* Call to Action Section */}
        <motion.section
          className="container mx-auto px-4 py-20"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            className="text-center max-w-4xl mx-auto"
            variants={itemVariants}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
                Prêt pour l'Aventure Cosmique ?
              </span>
            </h2>

            <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
              Connectez-vous pour accéder à tous les services galactiques TSI-Cosmos :
              gestion des formations, documentation, signalements et bien plus encore.
            </p>

            <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Card className="border-0 shadow-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl p-6">
                  <div className="text-center">
                    <div className="mb-4">
                      <Users className="h-12 w-12 text-blue-600 mx-auto" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Membres TSI</h3>
                    <p className="text-muted-foreground mb-4">
                      Accédez à votre espace personnel et aux services
                    </p>
                    <Button asChild className="w-full bg-gradient-to-r from-blue-500 to-purple-500">
                      <Link to="/login">Se Connecter</Link>
                    </Button>
                  </div>
                </Card>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Card className="border-0 shadow-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl p-6">
                  <div className="text-center">
                    <div className="mb-4">
                      <FileText className="h-12 w-12 text-purple-600 mx-auto" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Documentation</h3>
                    <p className="text-muted-foreground mb-4">
                      Consultez le règlement et les directives
                    </p>
                    <Button asChild variant="outline" className="w-full">
                      <Link to="/reglement">Consulter</Link>
                    </Button>
                  </div>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </motion.section>

        {/* Footer */}
        <motion.footer 
          className="bg-gradient-to-r from-slate-900 via-blue-900 to-purple-900 text-white py-16 relative overflow-hidden"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          {/* Background Effects */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl"></div>
          </div>
          
          <div className="container mx-auto px-4 relative">
            <div className="text-center">
              <motion.div 
                className="flex justify-center items-center gap-4 mb-6"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
              >
                <CosmosLogo size="md" />
                <span className="font-bold text-2xl bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  TSI-Cosmos
                </span>
              </motion.div>
              
              <motion.p 
                className="text-slate-300 mb-3 text-lg"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
              >
                © 2024 TSI-Cosmos Platform - Créé par Yashiro
              </motion.p>
              
              <motion.p 
                className="text-slate-500 text-sm flex items-center justify-center gap-2"
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                <AlertTriangle className="h-4 w-4" />
                Toute reproduction ou copie de ce site est strictement interdite
              </motion.p>
            </div>
          </div>
        </motion.footer>
      </div>
    </div>
  );
}
