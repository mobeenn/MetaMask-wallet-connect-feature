import React from "react";
import { ConnectButton } from "@rainbow-me/rainbowkit";

function App() {
   return (
      <div
         style={{
            display: "flex",
            justifyContent: "center",
            marginTop: "50px",
         }}
      >
         <ConnectButton
            label="Connect Wallet"
            chainStatus="icon" // sirf network icon show hoga
            accountStatus="address" // sirf address show hoga
            showBalance={false} // balance hide
         />
      </div>
   );
}

export default App;
