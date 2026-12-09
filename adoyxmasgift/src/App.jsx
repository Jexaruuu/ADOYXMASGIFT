import React, { useState } from "react";
import Frontpage from "./frontpage";
import FirstGift from "./firstgift";
import "./App.css";

export default function App() {
  const [giftStage, setGiftStage] = useState("idle");

  return (
    <>
      {giftStage !== "gift" && (
        <Frontpage 
          onOpenComplete={() => setGiftStage("gift")} 
          onClose={() => setGiftStage("idle")}
        />
      )}
      {giftStage === "gift" && (
        <div style={{
          position: "fixed",
          inset: 0,
          background: "radial-gradient(circle at 50% 18%, #21579c 0%, #0d274d 52%, #051124 100%)",
          zIndex: 1000,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px"
        }}>
          <FirstGift onClose={() => setGiftStage("idle")} />
        </div>
      )}
    </>
  );
}