import { StrictMode } from "react";
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Provider } from 'react-redux'
import { appStore } from "./app/store";
import { Toaster } from "./components/ui/sonner";
import { ThemeProvider } from "./components/ui/theme-provider.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={appStore}>
      <ThemeProvider defaultTheme="system" storageKey="vite-ui-theme">
      
        <App/>
      
    </ThemeProvider>
      <Toaster/>
    </Provider>
  </StrictMode>,
)
