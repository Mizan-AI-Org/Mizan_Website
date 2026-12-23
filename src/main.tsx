import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import "./styles/home.css";
import "./styles/hx.css";
import "./styles/pages.css";
import './styles/features.css';
import "./styles/polish.css";
import "./styles/loading.css";

createRoot(document.getElementById("root")!).render(<App />);
