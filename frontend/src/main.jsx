
import { createRoot } from 'react-dom/client'
import './index.css'
import AppContextProvider from "./context/AppContext.jsx";
import { BrowserRouter } from 'react-router-dom';
import App from './App'; 



createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppContextProvider>

      <App />

    </AppContextProvider>
  </BrowserRouter>



)
