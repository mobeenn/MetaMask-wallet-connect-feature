import React from "react";
import ReactDOM from "react-dom/client";
import { WagmiProvider } from "wagmi";
import { getDefaultConfig, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { sepolia } from "wagmi/chains"; // 👈 Sepolia Testnet
import App from "./App.jsx";
import "@rainbow-me/rainbowkit/styles.css";

// WalletConnect project ID (WalletConnect Cloud se lena hai)
const config = getDefaultConfig({
   appName: "Mera Dapp",
   projectId: "YOUR_PROJECT_ID",
   chains: [sepolia], // 👈 abhi sirf testnet Sepolia rakha
   ssr: false,
});

const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById("root")).render(
   <React.StrictMode>
      <WagmiProvider config={config}>
         <QueryClientProvider client={queryClient}>
            <RainbowKitProvider>
               <App />
            </RainbowKitProvider>
         </QueryClientProvider>
      </WagmiProvider>
   </React.StrictMode>
);
