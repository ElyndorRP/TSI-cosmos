import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { AuthProvider } from "@/components/AuthContext";
import { ThemeProvider } from "@/components/ThemeProvider";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Reglement from "./pages/Reglement";
import Discord from "./pages/Discord";
import Signalement from "./pages/Signalement";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Sanctions from "./pages/Sanctions";
import Personnel from "./pages/Personnel";
import CreateAccount from "./pages/CreateAccount";
import Absence from "./pages/Absence";
import Settings from "./pages/Settings";
import DocumentationRevision from "./pages/DocumentationRevision";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="system" storageKey="tsi-cosmos-theme">
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <div className="min-h-screen bg-background">
              <Navigation />
              <main>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/reglement" element={<Reglement />} />
                  <Route path="/discord" element={<Discord />} />
                  <Route path="/signalement" element={<Signalement />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/sanctions" element={<Sanctions />} />
                  <Route path="/personnel" element={<Personnel />} />
                  <Route path="/create-account" element={<CreateAccount />} />
                  <Route path="/absence" element={<Absence />} />
                  <Route path="/settings" element={<Settings />} />
                  <Route path="/documentation" element={<DocumentationRevision />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </AuthProvider>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
