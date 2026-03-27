import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import Home from "@/pages/Home";
import { ThemeProvider } from "@/contexts/ThemeContext";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/404"} component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
      <ThemeProvider defaultTheme="dark">
          <Router />
      </ThemeProvider>
  );
}

export default App;
