import React, { useState } from "react";
import Frontpage from "./frontpage";
import FirstGift from "./firstgift";
import SecondGift from "./secondgift";
import "./App.css";

export default function App() {
  const [giftStage, setGiftStage] = useState("idle");

  return (
    <>
      {giftStage !== "gift1" && giftStage !== "gift2" && (
        <Frontpage 
          onOpenComplete={() => setGiftStage("gift1")} 
          onClose={() => setGiftStage("idle")}
        />
      )}
      {giftStage === "gift1" && (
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
          <FirstGift onClose={() => setGiftStage("gift2")} />
        </div>
      )}
      {giftStage === "gift2" && (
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
          <SecondGift onClose={() => setGiftStage("idle")} />
        </div>
      )}
    </>
  );
}