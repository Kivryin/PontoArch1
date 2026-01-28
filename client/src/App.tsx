import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import NovaObra from "./pages/NovaObra";
import Obras from "./pages/Obras";
import ObraDetalhes from "./pages/ObraDetalhes";
import Fornecedores from "./pages/Fornecedores";
import Agenda from "./pages/Agenda";
import Notificacoes from "./pages/Notificacoes";
import Perfil from "./pages/Perfil";
import Configuracoes from "./pages/Configuracoes";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path="/obras/nova" component={NovaObra} />
      <Route path="/obras/:id" component={ObraDetalhes} />
      <Route path="/fornecedores" component={Fornecedores} />
      <Route path="/obras" component={Obras} />
      <Route path="/agenda" component={Agenda} />
      <Route path="/notificacoes" component={Notificacoes} />
      <Route path="/perfil" component={Perfil} />
      <Route path="/configuracoes" component={Configuracoes} />
      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
