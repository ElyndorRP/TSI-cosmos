import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { BookOpen, Search, CheckCircle, Clock, Star, Brain, Lightbulb, Target, FileText, Video, Download, ExternalLink, Shield, Users, Wrench, Palette, GraduationCap } from "lucide-react";
import { CosmosLogo } from "@/components/CosmosLogo";
import { motion } from "framer-motion";

export default function DocumentationRevision() {
  const [searchTerm, setSearchTerm] = useState("");
  const [completedSections, setCompletedSections] = useState<string[]>([]);

  const toggleSection = (sectionId: string) => {
    setCompletedSections(prev => 
      prev.includes(sectionId) 
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId]
    );
  };

  const progressPercentage = (completedSections.length / 9) * 100;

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

  const revisionSections = [
    {
      id: "presentation-tsi",
      title: "Présentation Générale TSI",
      category: "Fondamentaux",
      difficulty: "Débutant",
      duration: "15 min",
      content: "La TSI (Technicien de Surface Intensif) est une unité spécialisée dans le nettoyage, l'entretien et le support technique au sein de la Fondation SCP.",
      items: [
        "Définition et rôle des TSI", 
        "Mission au sein de la Fondation SCP", 
        "Importance du travail d'équipe", 
        "Responsabilités générales"
      ]
    },
    {
      id: "specialisations-tsi",
      title: "Les 4 Spécialisations TSI",
      category: "Spécialisations",
      difficulty: "Débutant",
      duration: "20 min",
      content: "Maîtrisez les 4 spécialisations TSI : TEM, TMC, Décorateur et Formateur.",
      items: [
        "🧼 TEM - Technicien d'Entretien et de Ménage", 
        "🔧 TMC - Technicien Maintenance Complexe", 
        "🎨 Décorateur - Amélioration esthétique", 
        "📘 Formateur - Formation des recrues"
      ]
    },
    {
      id: "grades-hierarchie",
      title: "Grades et Hiérarchie TSI",
      category: "Hiérarchie",
      difficulty: "Débutant",
      duration: "10 min",
      content: "Les 7 grades TSI du plus bas au plus haut, respect de la hiérarchie obligatoire.",
      items: [
        "Technicien en formation", 
        "Technicien", 
        "Technicien expérimenté", 
        "Technicien sénior",
        "Technicien supérieur",
        "Technicien Général", 
        "Technicien en Chef"
      ]
    },
    {
      id: "missions-principales",
      title: "Missions Principales",
      category: "Missions",
      difficulty: "Intermédiaire",
      duration: "15 min",
      content: "Les 5 missions essentielles que tout TSI doit maîtriser parfaitement.",
      items: [
        "Assurer la propreté des zones sensibles", 
        "Appliquer les protocoles de désinfection", 
        "Réparer et entretenir les systèmes techniques", 
        "Apporter un soutien aux équipes SCP",
        "Intervenir discrètement mais efficacement"
      ]
    },
    {
      id: "regles-interdictions",
      title: "Règles et Interdictions",
      category: "Règlement",
      difficulty: "Avancé",
      duration: "25 min",
      content: "Règles strictes à respecter impérativement sous peine de sanctions sévères.",
      items: [
        "Interdiction d'aller seul en HCZ, UHCZ, EZ et ASIA", 
        "Ne pas contester un ordre supérieur (sauf troll)", 
        "Toujours refermer les portes", 
        "Ne pas aider les Class-D à s'enfuir",
        "Pas de props au PDG",
        "Port du Hazmat en code vert uniquement"
      ]
    },
    {
      id: "comportement-attendu",
      title: "Comportement et Discipline",
      category: "Comportement",
      difficulty: "Intermédiaire",
      duration: "15 min",
      content: "Standards comportementaux exigés de tout membre TSI.",
      items: [
        "Discipline et respect des consignes", 
        "Aucune provocation, aucun troll", 
        "Travail en équipe obligatoire", 
        "Calme en cas de tension",
        "Suivre les ordres sans discuter"
      ]
    },
    {
      id: "situations-pratiques",
      title: "Situations Pratiques",
      category: "Mise en Situation",
      difficulty: "Avancé",
      duration: "30 min",
      content: "Gestion des situations d'urgence et cas pratiques du terrain.",
      items: [
        "Zone contaminée : sécuriser et attendre", 
        "Ordre d'un gradé : exécuter immédiatement", 
        "Provocation : ignorer et signaler", 
        "Panne d'équipement : prévenir TMC ou supérieur"
      ]
    },
    {
      id: "sanctions-disciplinaires",
      title: "Sanctions Disciplinaires",
      category: "Sanctions",
      difficulty: "Intermédiaire",
      duration: "10 min",
      content: "Système de sanctions appliqué en cas de manquement aux règles.",
      items: [
        "Avertissement", 
        "Suspension", 
        "Expulsion définitive", 
        "Transmission au staff SCP"
      ]
    },
    {
      id: "questionnaire-entretien",
      title: "Questionnaire d'Entretien (40 points)",
      category: "Évaluation",
      difficulty: "Expert",
      duration: "45 min",
      content: "Test officiel de validation des connaissances TSI - Note minimale : 30/40 points.",
      items: [
        "Partie 1 : Connaissances Générales (20 pts)", 
        "Partie 2 : Règlement et Sanctions (10 pts)", 
        "Partie 3 : Mise en situation (10 pts)", 
        "Validation finale par formateur"
      ]
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Débutant": return "from-green-500 to-teal-500";
      case "Intermédiaire": return "from-blue-500 to-cyan-500";
      case "Avancé": return "from-purple-500 to-pink-500";
      case "Expert": return "from-red-500 to-orange-500";
      default: return "from-gray-500 to-gray-600";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Fondamentaux": return Shield;
      case "Spécialisations": return Users;
      case "Hiérarchie": return Star;
      case "Missions": return Target;
      case "Règlement": return FileText;
      case "Comportement": return Brain;
      case "Mise en Situation": return Lightbulb;
      case "Sanctions": return ExternalLink;
      case "Évaluation": return GraduationCap;
      default: return BookOpen;
    }
  };

  const filteredSections = revisionSections.filter(section =>
    section.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    section.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    section.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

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

        {/* Floating Knowledge Particles */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"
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
              duration: 4 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 5,
              ease: "easeInOut"
            }}
          />
        ))}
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
                Formation TSI - Fondation SCP
              </h1>
              <p className="text-lg text-muted-foreground mt-2">
                Documentation officielle pour Techniciens de Surface Intensif
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Badge className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2">
              <BookOpen className="h-4 w-4 mr-2" />
              {revisionSections.length} Modules
            </Badge>
            <Badge className="bg-gradient-to-r from-green-500 to-teal-500 text-white px-4 py-2">
              <CheckCircle className="h-4 w-4 mr-2" />
              {completedSections.length} Complétés
            </Badge>
            <Badge className="bg-gradient-to-r from-orange-500 to-red-500 text-white px-4 py-2">
              <Star className="h-4 w-4 mr-2" />
              Note min: 30/40
            </Badge>
          </div>
        </motion.div>

        {/* Spécialisations TSI */}
        <motion.div variants={itemVariants} className="mb-8">
          <Card className="border-0 shadow-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                  <Users className="h-6 w-6" />
                </div>
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Les 4 Spécialisations TSI
                </span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { name: "TEM", fullName: "Technicien d'Entretien et de Ménage", icon: "🧼", desc: "Nettoyage et désinfection", color: "from-green-500 to-teal-500" },
                  { name: "TMC", fullName: "Technicien Maintenance Complexe", icon: "🔧", desc: "Réparation systèmes techniques", color: "from-blue-500 to-cyan-500" },
                  { name: "Décorateur", fullName: "Amélioration Esthétique", icon: "🎨", desc: "Cohérence visuelle des zones", color: "from-purple-500 to-pink-500" },
                  { name: "Formateur", fullName: "Formation des Recrues", icon: "📘", desc: "Gestion formation et épreuves", color: "from-orange-500 to-red-500" }
                ].map((spec, index) => (
                  <motion.div
                    key={spec.name}
                    className={`p-4 rounded-lg bg-gradient-to-br ${spec.color} text-white text-center shadow-lg`}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  >
                    <div className="text-2xl mb-2">{spec.icon}</div>
                    <h3 className="font-bold text-lg mb-1">{spec.name}</h3>
                    <p className="text-sm opacity-90 mb-2">{spec.fullName}</p>
                    <p className="text-xs opacity-80">{spec.desc}</p>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Progress Section */}
        <motion.div variants={itemVariants} className="mb-8">
          <Card className="border-0 shadow-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3 text-2xl">
                <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                  <Target className="h-6 w-6" />
                </div>
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Progression Formation TSI
                </span>
              </CardTitle>
              <CardDescription>
                Suivez votre progression dans la formation officielle TSI
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Progression globale</span>
                  <span className="text-sm text-muted-foreground">{completedSections.length}/{revisionSections.length} modules</span>
                </div>
                <Progress value={progressPercentage} className="h-3" />
                <div className="text-center">
                  <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-cyan-600 bg-clip-text text-transparent">
                    {Math.round(progressPercentage)}%
                  </span>
                  <p className="text-sm text-muted-foreground">de maîtrise TSI</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Search and Filters */}
        <motion.div variants={itemVariants} className="mb-8">
          <Card className="border-0 shadow-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <Search className="h-6 w-6 text-blue-600" />
                Recherche dans la Documentation TSI
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher un module, règle ou spécialisation TSI..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 bg-white/50 dark:bg-slate-700/50 backdrop-blur-sm border-purple-200 dark:border-purple-800"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Revision Sections */}
        <motion.div variants={containerVariants} className="space-y-6">
          <div className="grid gap-6">
            {filteredSections.map((section, index) => {
              const CategoryIcon = getCategoryIcon(section.category);
              return (
                <motion.div
                  key={section.id}
                  variants={itemVariants}
                  whileHover={{ 
                    scale: 1.02,
                    boxShadow: "0 20px 40px rgba(0,0,0,0.1)"
                  }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="border-0 shadow-2xl bg-white/70 dark:bg-slate-800/70 backdrop-blur-xl overflow-hidden">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <motion.div
                            className={`p-3 rounded-xl bg-gradient-to-br ${getDifficultyColor(section.difficulty)} text-white shadow-lg`}
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.6 }}
                          >
                            <CategoryIcon className="h-6 w-6" />
                          </motion.div>
                          <div>
                            <CardTitle className="text-xl">{section.title}</CardTitle>
                            <CardDescription className="text-base mt-1">
                              {section.content}
                            </CardDescription>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="border-purple-200 text-purple-700">
                            {section.category}
                          </Badge>
                          <Badge className={`bg-gradient-to-r ${getDifficultyColor(section.difficulty)} text-white`}>
                            {section.difficulty}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    
                    <CardContent>
                      <div className="space-y-4">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Clock className="h-4 w-4" />
                            {section.duration}
                          </div>
                          <div className="flex items-center gap-1">
                            <FileText className="h-4 w-4" />
                            {section.items.length} points clés
                          </div>
                          {completedSections.includes(section.id) && (
                            <div className="flex items-center gap-1 text-green-600">
                              <CheckCircle className="h-4 w-4" />
                              Complété
                            </div>
                          )}
                        </div>

                        <Accordion type="single" collapsible>
                          <AccordionItem value="content" className="border-purple-200">
                            <AccordionTrigger className="hover:text-purple-600">
                              <div className="flex items-center gap-2">
                                <Lightbulb className="h-4 w-4" />
                                Points clés du module
                              </div>
                            </AccordionTrigger>
                            <AccordionContent>
                              <div className="grid gap-3 mt-4">
                                {section.items.map((item, itemIndex) => (
                                  <div 
                                    key={itemIndex}
                                    className="flex items-start gap-3 p-3 rounded-lg bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20"
                                  >
                                    <Star className="h-4 w-4 text-purple-500 mt-0.5 flex-shrink-0" />
                                    <span className="text-sm">{item}</span>
                                  </div>
                                ))}
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>

                        <div className="flex items-center gap-3 pt-4 border-t">
                          <Button 
                            size="sm"
                            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white"
                          >
                            <Video className="h-4 w-4 mr-2" />
                            Étudier
                          </Button>
                          
                          <Button variant="outline" size="sm">
                            <Download className="h-4 w-4 mr-2" />
                            PDF
                          </Button>
                          
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => toggleSection(section.id)}
                            className={completedSections.includes(section.id) ? "bg-green-50 border-green-200 text-green-700" : ""}
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            {completedSections.includes(section.id) ? "Complété" : "Marquer"}
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Test d'Entretien */}
        <motion.div variants={itemVariants} className="mt-12">
          <Card className="border-0 shadow-2xl bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 text-white">
            <CardContent className="p-8">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4">🧪 Test d'Entretien TSI Officiel</h3>
                <p className="text-red-100 mb-6">
                  Questionnaire de 40 points - Note minimale requise : 30/40 (ou 28/40 avec excellent comportement)
                </p>
                <div className="grid md:grid-cols-3 gap-4 mb-6 text-center">
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="text-2xl font-bold">20 pts</div>
                    <div className="text-sm">Connaissances Générales</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="text-2xl font-bold">10 pts</div>
                    <div className="text-sm">Règlement & Sanctions</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4">
                    <div className="text-2xl font-bold">10 pts</div>
                    <div className="text-sm">Mise en Situation</div>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    className="bg-white/20 hover:bg-white/30 text-white border-white/30"
                    size="lg"
                  >
                    <GraduationCap className="h-5 w-5 mr-2" />
                    Passer le Test
                  </Button>
                  
                  <Button 
                    asChild
                    variant="outline"
                    className="bg-transparent border-white/30 text-white hover:bg-white/10"
                    size="lg"
                  >
                    <Link to="/dashboard">
                      <ExternalLink className="h-5 w-5 mr-2" />
                      Retour Dashboard
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}
