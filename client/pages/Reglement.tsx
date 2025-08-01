import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ArrowLeft, FileText, Shield, AlertTriangle, Users, Wrench, Home } from "lucide-react";
import { CosmosLogo } from "@/components/CosmosLogo";
import { motion } from "framer-motion";

export default function Reglement() {
  const rules = [
    "Toutes dénigrations de la branche est interdit",
    "Tous les props pouvant gêner l'organisation ou la circulation du site est interdit",
    "Vous ne devez pas gêner les autre branches dans leur travail",
    "Vous devez respecter tous le personnel (de toutes branches)",
    "Si vous avez un problème avec une personne d'une autre branche merci de contacter la gérance TSI ou faire une plainte sur le discord de la branche",
    "Chaque maintenance doit être fait sous demande sur le discorde TSI",
    "Vous devez toujours fermer les portes derrière vous",
    "Il est interdit de voler le travaille d'une spé (exemple décorer alors que vous ne faites pas parti des décorateurs)",
    "Il est interdit de mettre un nom de \"Troll\" Exemple (SGT AIT ou autre)",
    "Les constructions doivent rester dans un cadre RP",
    "Il est interdit de contester l'ordre de la gérance TSI",
    {
      text: "Il est interdit d'aller dans les lieux suivants sans AIT:",
      subRules: ["HCZ", "UHCZ", "EZ", "ASIA", "Confinement LCZ (exception pour T.M.C)"]
    },
    "Il est interdit de donner une HAZMAT au personnel de classe D",
    "Le Job TSI n'est pas un Job \"TROLL\"",
    "Il est interdit de crier au PDG et en radio",
    "Vous ne devez pas mal réagir si vous recevez une sanction",
    "Vous devez toujours faire un rapport à la fin d'une maintenance",
    "Vous devez pr��venir et être accompagner des gardes si vous effectuez une maintenance en ZC",
    "Tous spam de props est interdit",
    "Il est strictement interdit de libérer son pote de la PM",
    "Vous devez prévenir d'un /advert avant chaque maintenance",
    "Vous devez éviter d'AFK en TSI (car il n'y a que 6 place dans le job)",
    "Vous devez être respectueux envers vos haut gradé: Gérant et CO-Gérant TSI / Gérant de S.P.T",
    "Vous devez obligatoirement être formé sous peine de BlackListe",
    "Tout ce qui rapporte avec de l'inter branche doit être vu avec la gérance TSI plus le gérant du département D.M.R.",
    "Si vous voyez un TSI qui ne respecte pas le règlement vous devez prévenir la gérance TSI sinon vous serez complice",
    "Vous ne devez pas gêner les PCS/Projet/EXP des SCI",
    "Il est obligatoir de faire un rapport d'incident si il en a eu un durant votre maintenance",
    "Pour contester une sanction ou autre merci de contacter la gérance TSI",
    "Vous devez écouter les autres branches (Si un AIT vous demande de retirer vos construction vous le fait)",
    "Vous devez prévenir la gérance TSI si vous changez de nom",
    "Vous devez avoir un nom et un prénom RP",
    "Il est interdit de déconfiner des S.C.P",
    "Tous TSI entrant en contacte avec un S.C.P pourra être sanctionner (exception pour 999 et 131)",
    "Les TSI doivent rester dans le local durant les assaut G.I"
  ];

  const getIconForRule = (index: number) => {
    if (index >= 0 && index <= 4) return Users; // Relations
    if (index >= 5 && index <= 11) return Wrench; // Travail
    if (index >= 12 && index <= 15) return AlertTriangle; // Sécurité
    if (index >= 16 && index <= 23) return FileText; // Procédures
    if (index >= 24 && index <= 29) return Shield; // Discipline
    return Home; // Autres
  };

  const getCategoryColor = (index: number) => {
    if (index >= 0 && index <= 4) return "from-blue-500 to-cyan-500"; // Relations
    if (index >= 5 && index <= 11) return "from-green-500 to-teal-500"; // Travail
    if (index >= 12 && index <= 15) return "from-red-500 to-orange-500"; // Sécurité
    if (index >= 16 && index <= 23) return "from-purple-500 to-pink-500"; // Procédures
    if (index >= 24 && index <= 29) return "from-orange-500 to-yellow-500"; // Discipline
    return "from-gray-500 to-slate-500"; // Autres
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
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
        {/* Header */}
        <motion.div className="mb-8" variants={itemVariants}>
          <div className="flex items-center gap-4 mb-4">
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400 }}
            >
              <CosmosLogo size="md" />
            </motion.div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                Règlement TSI Officiel
              </h1>
              <p className="text-lg text-muted-foreground mt-2">
                Règlement des Techniciens de Surface Intensif - Fondation SCP
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-4 py-2">
              <Shield className="h-4 w-4 mr-2" />
              {rules.length} Règles Officielles
            </Badge>
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2">
              <FileText className="h-4 w-4 mr-2" />
              Application Stricte
            </Badge>
          </div>
        </motion.div>

        {/* Important Alert */}
        <motion.div variants={itemVariants} className="mb-8">
          <Alert className="border-red-200 bg-red-50 dark:bg-red-900/20">
            <AlertTriangle className="h-4 w-4 text-red-600" />
            <AlertDescription className="text-red-800 dark:text-red-200 font-medium">
              ⚠️ Ce règlement est obligatoire pour tous les membres TSI. Tout non-respect peut entraîner des sanctions disciplinaires.
            </AlertDescription>
          </Alert>
        </motion.div>

        {/* Rules List */}
        <motion.div 
          className="space-y-4 mb-8"
          variants={containerVariants}
        >
          {rules.map((rule, index) => {
            const IconComponent = getIconForRule(index);
            const isComplexRule = typeof rule === 'object';
            
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ 
                  scale: 1.02,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
                }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Card className="border-0 shadow-lg bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className={`flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br ${getCategoryColor(index)} flex items-center justify-center text-white font-bold shadow-lg`}>
                        {index + 1}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start gap-3">
                          <motion.div
                            className={`p-2 rounded-lg bg-gradient-to-br ${getCategoryColor(index)} text-white shadow-lg`}
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                          >
                            <IconComponent className="h-5 w-5" />
                          </motion.div>
                          
                          <div className="flex-1">
                            <p className="text-lg font-medium leading-relaxed">
                              {isComplexRule ? rule.text : rule}
                            </p>
                            
                            {isComplexRule && rule.subRules && (
                              <ul className="mt-3 space-y-1">
                                {rule.subRules.map((subRule, subIndex) => (
                                  <li key={subIndex} className="flex items-center gap-2 text-muted-foreground">
                                    <div className="w-2 h-2 rounded-full bg-red-500"></div>
                                    <span className="font-medium">{subRule}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Footer Actions */}
        <motion.div variants={itemVariants} className="space-y-6">
          {/* Important Contact Info */}
          <Card className="border-0 shadow-2xl bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 text-white">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Questions ou Problèmes ?</h3>
              <p className="text-blue-100 mb-6">
                Pour toute question concernant ce règlement ou pour signaler un incident, contactez la gérance TSI
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  asChild
                  className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                  size="lg"
                >
                  <Link to="/signalement">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Faire un Signalement
                  </Link>
                </Button>
                
                <Button 
                  asChild
                  variant="outline"
                  className="bg-transparent border-white/30 text-white hover:bg-white/10"
                  size="lg"
                >
                  <Link to="/discord">
                    <Users className="h-5 w-5 mr-2" />
                    Discord TSI
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="outline" size="lg" className="border-purple-200 hover:border-purple-400 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm">
              <Link to="/">
                <ArrowLeft className="h-5 w-5 mr-2" />
                Retour à l'accueil
              </Link>
            </Button>
            
            <Button asChild size="lg" className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white">
              <Link to="/documentation">
                <FileText className="h-5 w-5 mr-2" />
                Formation TSI
              </Link>
            </Button>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div 
          variants={itemVariants}
          className="mt-12 text-center"
        >
          <p className="text-sm text-muted-foreground">
            © 2024 TSI-Cosmos - Règlement officiel des Techniciens de Surface Intensif
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Créé par Yashiro | Toute reproduction interdite
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}
