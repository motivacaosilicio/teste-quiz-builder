import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "@/components/layout/MainLayout";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import Builder from "./pages/Builder";
import BuilderPuck from "./pages/BuilderPuck";
import Flow from "./pages/Flow";
import Design from "./pages/Design";
import Leads from "./pages/Leads";
import Settings from "./pages/Settings";
import FunnelPreview from "./pages/FunnelPreview";
import InteractiveFunnelPreview from "./pages/InteractiveFunnelPreview";
import PublishedFunnel from "./pages/PublishedFunnel";
import NotFound from "./pages/NotFound";
import Admin from "./pages/Admin";
import Quiz from "./pages/Quiz";
import QuizDashboard from "./pages/QuizDashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          {/* Routes with top navigation */}
          <Route path="/" element={<MainLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="builder" element={<Builder />} />
            <Route path="builder/:id" element={<Builder />} />
            <Route path="builder-puck" element={<BuilderPuck />} />
            <Route path="builder-puck/:id" element={<BuilderPuck />} />
            <Route path="flow" element={<Flow />} />
            <Route path="design" element={<Design />} />
            <Route path="leads" element={<Leads />} />
            <Route path="settings" element={<Settings />} />
            <Route path="admin" element={<Admin />} />
            <Route path="quiz-dashboard" element={<QuizDashboard />} />
          </Route>
          {/* Standalone routes without navigation */}
          <Route path="/preview/:id" element={<FunnelPreview />} />
          <Route path="/preview" element={<FunnelPreview />} />
          <Route path="/funnel-preview" element={<FunnelPreview />} />
          <Route path="/interactive-preview" element={<InteractiveFunnelPreview />} />
          <Route path="/f/:slug" element={<PublishedFunnel />} />
          <Route path="/quiz/:slug" element={<Quiz />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;