import React, { useState, useEffect } from "react";

const CAT_IMAGES = [
  "/bawowcat.gif",
  "/peekingcat.gif",
  "/scubacat.gif",
];

const NO_TEXTS = [
  "Wanna open the gift?",
  "Are you sure?",
  "Really sure?",
  "Think again!",
  "Last chance!",
];

export default function Popup({ onClose, onYes }) {
  const [imgError, setImgError] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [noCount, setNoCount] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % CAT_IMAGES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleNo = () => {
    if (noCount < 5) setNoCount((prev) => prev + 1);
  };

  const noButtonGone = noCount >= 5;

  return (
    <div style={{
      position: "relative",
      width: "100%",
      height: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "16px"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
        .popup-window {
          background: #e3f2fd;
          border: 3px solid #64b5f6;
          border-radius: 10px;
          width: 100%;
          max-width: 700px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
          position: relative;
          font-family: 'Press Start 2P', monospace;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .popup-header {
          background: #bbdefb;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 3px solid #64b5f6;
        }
        .popup-title { color: #1565c0; font-size: 14px; letter-spacing: 1px; }
        .popup-controls { display: flex; gap: 6px; }
        .popup-btn-control {
          width: 20px; height: 20px; background: #fff;
          border: 2px solid #64b5f6; border-radius: 2px;
          display: flex; align-items: center; justify-content: center;
          font-size: 11px; color: #1565c0; cursor: pointer; user-select: none;
        }
        .popup-btn-control:active { background: #bbdefb; }
        .popup-body {
          padding: 36px;
          display: flex; flex-direction: column; align-items: center; justify-content: center;
          text-align: center;
          background-image: 
            linear-gradient(to right, rgba(100, 181, 246, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(100, 181, 246, 0.15) 1px, transparent 1px);
          background-size: 16px 16px;
        }
        .popup-text { color: #1565c0; font-size: 16px; margin-bottom: 24px; line-height: 1.5; }
        .popup-cat {
          width: 220px; height: 220px; object-fit: contain;
          margin-bottom: 28px;
          display: flex; align-items: center; justify-content: center;
          font-size: 18px; color: #1565c0;
        }
        .popup-action-row { display: flex; gap: 16px; justify-content: center; }
        .popup-btn {
          background: #fff; border: 2px solid #64b5f6;
          padding: 12px 24px; border-radius: 6px;
          color: #1565c0;
          font-family: 'Press Start 2P', monospace;
          font-size: 12px; cursor: pointer;
          transition: all 0.1s ease;
        }
        .popup-btn:hover { background: #bbdefb; }
        .popup-btn:active { transform: scale(0.95); }
        .popup-btn-no:hover { background: #ffcdd2; border-color: #e53935; color: #e53935; }
      `}</style>

      <div className="popup-window">
        <div className="popup-header">
          <span className="popup-title">ADOY</span>
          <div className="popup-controls">
            <div className="popup-btn-control">_</div>
            <div className="popup-btn-control">□</div>
            <div className="popup-btn-control" onClick={onClose}>×</div>
          </div>
        </div>
        <div className="popup-body">
          <div className="popup-text">{noButtonGone ? "Open the gift" : NO_TEXTS[noCount]}</div>
          {imgError ? (
            <div className="popup-cat">Cat</div>
          ) : (
            <img
              src={CAT_IMAGES[currentIndex]}
              alt="Cat"
              className="popup-cat"
              onError={() => setImgError(true)}
            />
          )}
          <div className="popup-action-row">
            <button className="popup-btn" onClick={onYes}>{noButtonGone ? "OPEN" : "YES"}</button>
            {!noButtonGone && (
              <button className="popup-btn popup-btn-no" onClick={handleNo}>NO</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}