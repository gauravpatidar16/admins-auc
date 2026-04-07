import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import { Toaster } from "@/components/ui/sonner";
import { configureAmplify } from "@/config";
import "./index.css";
import App from "./App.tsx";

// Configure AWS Amplify
configureAmplify();

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<BrowserRouter>
			<App />
			<Toaster position="top-center" richColors />
		</BrowserRouter>
	</StrictMode>,
);
