import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ConfidentialProvider } from "./contexts/ConfidentialContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import Contacts from "./pages/Contacts";
import ContactDetail from "./pages/ContactDetail";
import Home from "./pages/Home";
import ImportPage from "./pages/Import";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/contacts" component={Contacts} />
      <Route path="/contacts/:id" component={ContactDetail} />
      <Route path="/import" component={ImportPage} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <ConfidentialProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </ConfidentialProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
