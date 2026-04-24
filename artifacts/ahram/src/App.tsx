import React, { Suspense } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";

// Lazy loaded pages
const Plumbing = React.lazy(() => import("@/pages/Plumbing"));
const PlumbingDrainage = React.lazy(() => import("@/pages/PlumbingDrainage"));
const PlumbingDrainagePipes = React.lazy(() => import("@/pages/PlumbingDrainagePipes"));
const PlumbingDrainageAccessories = React.lazy(() => import("@/pages/PlumbingDrainageAccessories"));
const PlumbingSupply = React.lazy(() => import("@/pages/PlumbingSupply"));
const PlumbingAccessories = React.lazy(() => import("@/pages/PlumbingAccessories"));

const Electrical = React.lazy(() => import("@/pages/Electrical"));
const ElectricalInstallation = React.lazy(() => import("@/pages/ElectricalInstallation"));
const ElectricalFinishing = React.lazy(() => import("@/pages/ElectricalFinishing"));

const Construction = React.lazy(() => import("@/pages/Construction"));

const queryClient = new QueryClient();

function Router() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div></div>}>
      <Switch>
        <Route path="/" component={Home} />
        
        <Route path="/plumbing" component={Plumbing} />
        <Route path="/plumbing/drainage" component={PlumbingDrainage} />
        <Route path="/plumbing/drainage/pipes" component={PlumbingDrainagePipes} />
        <Route path="/plumbing/drainage/accessories" component={PlumbingDrainageAccessories} />
        <Route path="/plumbing/supply" component={PlumbingSupply} />
        <Route path="/plumbing/accessories" component={PlumbingAccessories} />
        
        <Route path="/electrical" component={Electrical} />
        <Route path="/electrical/installation" component={ElectricalInstallation} />
        <Route path="/electrical/finishing" component={ElectricalFinishing} />
        
        <Route path="/construction" component={Construction} />
        
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <div className="min-h-screen flex flex-col font-sans">
            <Navbar />
            <main className="flex-1">
              <Router />
            </main>
            <Footer />
          </div>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
