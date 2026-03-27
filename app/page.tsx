'use client';
import Home from "@/pages/Home";
import { ThemeProvider } from "@/contexts/ThemeContext";



function App() {
  return (
      <ThemeProvider defaultTheme="dark">
          <Home />
      </ThemeProvider>
  );
}

export default App;
