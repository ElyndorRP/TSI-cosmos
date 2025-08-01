import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Menu, Home, FileText, MessageSquare, AlertTriangle, LogIn, LogOut, User, Users, Calendar, Settings, BookOpen, ChevronDown } from "lucide-react";
import { useAuth } from "./AuthContext";
import { CosmosLogo } from "./CosmosLogo";
import { ThemeToggle } from "./ThemeToggle";
import { motion } from "framer-motion";

export function Navigation() {
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const publicNavItems = [
    { name: "Accueil", href: "/", icon: Home },
    { name: "Règlement TSI", href: "/reglement", icon: FileText },
    { name: "Documentation", href: "/documentation", icon: BookOpen },
    { name: "Discord EZ/TSI", href: "/discord", icon: MessageSquare },
    { name: "Signalement", href: "/signalement", icon: AlertTriangle },
  ];

  const memberNavItems = [
    { name: "Dashboard", href: "/dashboard", icon: User },
    { name: "Mes Sanctions", href: "/sanctions", icon: AlertTriangle },
    { name: "Demande d'Absence", href: "/absence", icon: Calendar },
  ];

  const managementNavItems = [
    { name: "Gestion Personnel", href: "/personnel", icon: Users },
    { name: "Créer Compte", href: "/create-account", icon: User },
  ];

  const isActive = (href: string) => location.pathname === href;

  const NavLink = ({ item, mobile = false }: { item: any; mobile?: boolean }) => (
    <Link
      to={item.href}
      className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive(item.href)
          ? "bg-primary text-primary-foreground"
          : "text-muted-foreground hover:text-foreground hover:bg-accent"
      } ${mobile ? "w-full" : ""}`}
      onClick={() => mobile && setIsOpen(false)}
    >
      <item.icon className="h-4 w-4" />
      {item.name}
    </Link>
  );

  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 relative">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-cyan-500/5"></div>
      
      <div className="container mx-auto px-4 relative">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <Link to="/" className="flex items-center gap-3 font-bold text-xl">
              <CosmosLogo size="md" />
              <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                TSI-Cosmos
              </span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Public Navigation */}
            <div className="flex items-center gap-1">
              {publicNavItems.map((item) => (
                <NavLink key={item.href} item={item} />
              ))}
            </div>
            
            {isAuthenticated && (
              <>
                <div className="w-px h-6 bg-border mx-3" />
                
                {/* Member Space Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-1 px-3 py-2 h-auto">
                      <User className="h-4 w-4" />
                      <span className="text-sm font-medium">Espace Membre</span>
                      <ChevronDown className="h-3 w-3" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>Mon Espace</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {memberNavItems.map((item) => (
                      <DropdownMenuItem key={item.href} asChild>
                        <Link to={item.href} className="flex items-center gap-2 cursor-pointer">
                          <item.icon className="h-4 w-4" />
                          {item.name}
                        </Link>
                      </DropdownMenuItem>
                    ))}
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link to="/settings" className="flex items-center gap-2 cursor-pointer">
                        <Settings className="h-4 w-4" />
                        Paramètres
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
                
                {/* Management Dropdown for Managers/Trainers */}
                {(user?.role === "manager" || user?.role === "trainer") && (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="flex items-center gap-1 px-3 py-2 h-auto">
                        <Users className="h-4 w-4" />
                        <span className="text-sm font-medium">Gestion</span>
                        <ChevronDown className="h-3 w-3" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56">
                      <DropdownMenuLabel>Outils de Gestion</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {managementNavItems.map((item) => (
                        user?.role === "manager" || item.href === "/personnel" ? (
                          <DropdownMenuItem key={item.href} asChild>
                            <Link to={item.href} className="flex items-center gap-2 cursor-pointer">
                              <item.icon className="h-4 w-4" />
                              {item.name}
                            </Link>
                          </DropdownMenuItem>
                        ) : null
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                )}
              </>
            )}
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            <ThemeToggle />
            
            {isAuthenticated ? (
              <div className="hidden md:flex items-center gap-3">
                <span className="text-sm text-muted-foreground">
                  Bonjour, {user?.name || "Utilisateur"}
                </span>
                <Button variant="outline" size="sm" onClick={logout}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Déconnexion
                </Button>
              </div>
            ) : (
              <Button asChild size="sm">
                <Link to="/login">
                  <LogIn className="h-4 w-4 mr-2" />
                  Connexion
                </Link>
              </Button>
            )}

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="sm" className="lg:hidden">
                  <Menu className="h-4 w-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col gap-6 mt-6">
                  <div className="flex items-center gap-3 font-bold text-lg mb-4">
                    <CosmosLogo size="md" />
                    <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
                      TSI-Cosmos
                    </span>
                  </div>
                  
                  {/* Public Navigation */}
                  <div>
                    <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                      Navigation Publique
                    </h3>
                    <div className="space-y-1">
                      {publicNavItems.map((item) => (
                        <NavLink key={item.href} item={item} mobile />
                      ))}
                    </div>
                  </div>
                  
                  {isAuthenticated && (
                    <>
                      {/* Member Space */}
                      <div className="border-t pt-6">
                        <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                          Espace Membre
                        </h3>
                        <div className="space-y-1">
                          {memberNavItems.map((item) => (
                            <NavLink key={item.href} item={item} mobile />
                          ))}
                          <NavLink item={{ name: "Paramètres", href: "/settings", icon: Settings }} mobile />
                        </div>
                      </div>
                      
                      {/* Management */}
                      {(user?.role === "manager" || user?.role === "trainer") && (
                        <div className="border-t pt-6">
                          <h3 className="text-sm font-semibold text-muted-foreground mb-3 uppercase tracking-wider">
                            Gestion
                          </h3>
                          <div className="space-y-1">
                            {managementNavItems.map((item) => (
                              user?.role === "manager" || item.href === "/personnel" ? (
                                <NavLink key={item.href} item={item} mobile />
                              ) : null
                            ))}
                          </div>
                        </div>
                      )}
                      
                      {/* Logout */}
                      <div className="border-t pt-6">
                        <Button variant="outline" className="w-full" onClick={logout}>
                          <LogOut className="h-4 w-4 mr-2" />
                          Déconnexion
                        </Button>
                      </div>
                    </>
                  )}
                  
                  {!isAuthenticated && (
                    <div className="border-t pt-6">
                      <Button asChild className="w-full">
                        <Link to="/login" onClick={() => setIsOpen(false)}>
                          <LogIn className="h-4 w-4 mr-2" />
                          Connexion
                        </Link>
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
