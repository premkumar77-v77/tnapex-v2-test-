import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Objectives from "./pages/Objectives";
import Organogram from "./pages/Organogram";
import BoardMembers from "./pages/BoardMembers";
import TNAPExOfficials from "./pages/TNAPExOfficials";
import UpcomingEvents from "./pages/UpcomingEvents";
import UsefulLinks from "./pages/UsefulLinks";
import EventsOrganized from "./pages/EventsOrganized";
import Careers from "./pages/Careers";
import PMFME from "./pages/schemes/PMFME";
import MoringaExportZone from "./pages/schemes/MoringaExportZone";
import AgroIndustrialCorridor from "./pages/schemes/AgroIndustrialCorridor";
import RAMP from "./pages/schemes/RAMP";
import ClusterDevelopment from "./pages/schemes/ClusterDevelopment";
import Infrastructure from "./pages/schemes/Infrastructure";
import FoodProcessingPolicy from "./pages/schemes/FoodProcessingPolicy";
import ExpressionOfInterest from "./pages/tenders/ExpressionOfInterest";
import ActiveTenders from "./pages/tenders/ActiveTenders";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/objectives" element={<Objectives />} />
          <Route path="/organogram" element={<Organogram />} />
          <Route path="/board-members" element={<BoardMembers />} />
          <Route path="/tnapex-officials" element={<TNAPExOfficials />} />
          <Route path="/upcoming-events" element={<UpcomingEvents />} />
          <Route path="/useful-links" element={<UsefulLinks />} />
          <Route path="/events-organized" element={<EventsOrganized />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/schemes/pmfme" element={<PMFME />} />
          <Route path="/schemes/moringa" element={<MoringaExportZone />} />
          <Route path="/schemes/corridor" element={<AgroIndustrialCorridor />} />
          <Route path="/schemes/ramp" element={<RAMP />} />
          <Route path="/schemes/cluster" element={<ClusterDevelopment />} />
          <Route path="/schemes/infrastructure" element={<Infrastructure />} />
          <Route path="/schemes/policy" element={<FoodProcessingPolicy />} />
          <Route path="/tenders/eoi" element={<ExpressionOfInterest />} />
          <Route path="/tenders/active" element={<ActiveTenders />} />
          <Route path="/contact" element={<Contact />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
