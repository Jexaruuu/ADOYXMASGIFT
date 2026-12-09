import React, { useState, useMemo, useEffect } from "react";
import Popup from "./popup";

export default function Frontpage({
  onOpenComplete,
  onClose,
  candyCaneSrc = "/bluecandycane.png",
  envelopeSrc = "/bluebox.png",
  catSrc = "/blackcat.gif",
  catSrcs = ["/blackcat.gif", "/garfieldcat.gif", "/whitecat.gif", "/owlcat.gif", "/greywhitecat.gif", "/greycat.gif"],
}) {
  const [stage, setStage] = useState("idle");

  const snowflakes = useMemo(() => {
    return Array.from({ length: 55 }, (_, i) => ({
      id: i,
      left: `${(i * 41) % 100}%`,
      size: 3 + (i % 6),
      duration: 5 + (i % 8),
      delay: -(i % 9),
      opacity: 0.35 + (i % 6) * 0.1,
    }));
  }, []);

  const cats = useMemo(() => {
    return Array.from({ length: 6 }, (_, i) => {
      const isLeft = i < 3;
      const col = i % 3;
      return {
        id: i,
        side: isLeft ? "left" : "right",
        offset: `${10 + col * 15}%`,
        bottom: "4%",
        size: 65 + col * 5,
        flipped: !isLeft,
        imgSrc: catSrcs[i] || catSrc,
      };
    });
  }, [catSrc, catSrcs]);

  useEffect(() => {
    if (stage === "opening") {
      const timer = setTimeout(() => {
        setStage("opened");
      }, 850);
      return () => clearTimeout(timer);
    }
  }, [stage]);

  const handleCandyCaneClick = () => {
    if (stage !== "idle") return;
    setStage("launching");

    setTimeout(() => {
      setStage("opening");
    }, 650);
  };

  return (
    <div className="xmas-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Quicksand:wght@600;700&display=swap');

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        .xmas-container {
          position: relative;
          width: 100%;
          min-height: 100dvh;
          overflow: hidden;
          background: radial-gradient(circle at 50% 18%, #21579c 0%, #0d274d 52%, #051124 100%);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          font-family: 'Press Start 2P', monospace;
          color: #e8f4ff;
          user-select: none;
          padding: env(safe-area-inset-top, 16px) 16px env(safe-area-inset-bottom, 16px);
        }

        .aurora-glow {
          position: absolute;
          top: -15%;
          left: 50%;
          transform: translateX(-50%);
          width: min(650px, 130vw);
          height: 360px;
          background: radial-gradient(ellipse at center, rgba(100, 181, 246, 0.25) 0%, rgba(30, 136, 229, 0.08) 45%, transparent 72%);
          pointer-events: none;
          z-index: 0;
        }

        .snow-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 1;
        }

        .snowflake {
          position: absolute;
          top: -15px;
          background: #ffffff;
          border-radius: 50%;
          box-shadow: 0 0 8px rgba(255, 255, 255, 0.9);
          animation: snowfall linear infinite;
        }

        @keyframes snowfall {
          0% {
            transform: translateY(-10vh) translateX(0px);
          }
          50% {
            transform: translateY(50vh) translateX(18px);
          }
          100% {
            transform: translateY(110vh) translateX(-12px);
          }
        }

        .cat-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 3;
        }

        .cat-walker {
          position: absolute;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cat-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.45));
          font-family: monospace;
          font-size: 14px;
          color: white;
          text-align: center;
        }

        .cat-img.flipped {
          transform: scaleX(-1);
        }

        .content-wrapper {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: ${stage === "opened" ? "center" : "flex-start"};
          gap: 12px;
          width: 100%;
          max-width: 460px;
          min-height: min(640px, 86dvh);
          padding: 12px 0 40px 0;
          margin-top: 0;
        }

        .envelope-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          margin-top: clamp(4px, 2vh, 16px);
        }

        .envelope-stage {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: min(440px, 102vw);
          aspect-ratio: 295 / 200;
          perspective: 1100px;
          filter: drop-shadow(0 22px 28px rgba(3, 12, 28, 0.65));
          transition: transform 0.3s ease;
        }

        .envelope-stage.opened-stage {
          width: min(400px, 90vw);
          aspect-ratio: auto;
          transform: scale(1.15);
        }

        .envelope-stage.shake {
          animation: envelopeImpact 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97);
        }

        @keyframes envelopeImpact {
          0% { transform: scale(1) rotate(0deg); }
          20% { transform: scale(1.07) rotate(-2.5deg); }
          45% { transform: scale(0.97) rotate(2.5deg); }
          70% { transform: scale(1.03) rotate(-1deg); }
          100% { transform: scale(1) rotate(0deg); }
        }

        .envelope-body {
          position: relative;
          display: inline-flex;
          background: linear-gradient(160deg, #e1f2ff 0%, #b8deff 100%);
          border: 2px solid #64b5f6;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: inset 0 0 24px rgba(255, 255, 255, 0.75), 0 10px 20px rgba(0,0,0,0.2);
          max-width: 100%;
        }

        .envelope-body.opened-body {
          background: transparent;
          border: none;
          box-shadow: none;
          overflow: visible;
        }

        .envelope-inner-pattern {
          position: absolute;
          inset: 0;
          background-image: radial-gradient(rgba(25, 118, 210, 0.12) 1.5px, transparent 1.5px);
          background-size: 12px 12px;
        }

        .envelope-custom-img {
          display: block;
          max-width: 100%;
          max-height: min(260px, 35vh);
          width: auto;
          height: auto;
          object-fit: contain;
          position: relative;
          z-index: 2;
          pointer-events: none;
          animation: gentleShake 3s ease-in-out infinite;
          padding: 8px;
        }

        .window-ui-wrapper {
          position: relative;
          z-index: 2;
          width: 100%;
          border: 2px solid #64b5f6;
          border-radius: 8px;
          overflow: hidden;
          background: #e3f2fd;
          box-shadow: inset 0 0 20px rgba(255, 255, 255, 0.8), 0 8px 16px rgba(0, 0, 0, 0.25);
          display: flex;
          flex-direction: column;
        }

        .window-titlebar {
          background: linear-gradient(180deg, #bbdefb 0%, #90caf9 100%);
          padding: 6px 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 2px solid #64b5f6;
        }

        .window-title {
          font-family: 'Press Start 2P', monospace;
          font-size: 10px;
          color: #0d47a1;
          letter-spacing: 1px;
        }

        .window-controls {
          display: flex;
          gap: 4px;
        }

        .window-btn {
          width: 16px;
          height: 16px;
          background: #e3f2fd;
          border: 1px solid #1565c0;
          border-radius: 3px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: monospace;
          font-size: 10px;
          font-weight: bold;
          color: #0d47a1;
          cursor: default;
          box-shadow: inset -1px -1px 0 rgba(0,0,0,0.1), inset 1px 1px 0 rgba(255,255,255,0.8);
        }

        .window-btn.close {
          background: #ffcdd2;
          border-color: #c62828;
          color: #b71c1c;
        }

        .window-content {
          flex: 1;
          background-image: 
            linear-gradient(rgba(144, 202, 249, 0.2) 1px, transparent 1px),
            linear-gradient(90deg, rgba(144, 202, 249, 0.2) 1px, transparent 1px);
          background-size: 20px 20px;
          background-color: #f0f8ff;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px 16px;
          min-height: 180px;
        }

        .window-content img {
          max-width: 100%;
          max-height: 140px;
          object-fit: contain;
          display: block;
        }

        .letter-card {
          position: absolute;
          left: 7%;
          right: 7%;
          bottom: 8%;
          height: 78%;
          background: linear-gradient(180deg, #ffffff 0%, #f3f9ff 100%);
          border: 3px solid #90caf9;
          border-radius: 10px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 14px;
          text-align: center;
          z-index: 2;
          box-shadow: 0 4px 16px rgba(13, 37, 76, 0.2);
          transition: transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
          transform: translateY(0);
        }

        .letter-card.rise {
          transform: translateY(-56%);
        }

        .letter-card-badge {
          font-size: clamp(14px, 4vw, 18px);
          color: #1e88e5;
          margin-bottom: 8px;
        }

        .letter-card-title {
          font-size: clamp(9px, 2.6vw, 11px);
          color: #0d47a1;
          margin-bottom: 10px;
          letter-spacing: 0.5px;
        }

        .letter-card-line {
          width: 78%;
          height: 4px;
          background: #bbdefb;
          margin: 3px 0;
          border-radius: 2px;
        }

        .envelope-front-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 3;
          pointer-events: none;
        }

        .envelope-flap-wrap {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 60%;
          transform-origin: top center;
          transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1), z-index 0.2s;
          z-index: 4;
          pointer-events: none;
        }

        .envelope-flap-wrap.open {
          transform: rotateX(180deg);
          z-index: 1;
        }

        .wax-seal {
          position: absolute;
          top: 44%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: clamp(44px, 13vw, 54px);
          height: clamp(44px, 13vw, 54px);
          z-index: 5;
          transition: opacity 0.35s ease, transform 0.35s ease;
          filter: drop-shadow(0 4px 8px rgba(10, 35, 75, 0.4));
        }

        .wax-seal.hidden {
          opacity: 0;
          transform: translate(-50%, -50%) scale(0.3) rotate(45deg);
        }

        @keyframes gentleShake {
          0%, 100% { transform: translateX(0) rotate(0deg); }
          10% { transform: translateX(-1.5px) rotate(-0.4deg); }
          20% { transform: translateX(1.5px) rotate(0.4deg); }
          30% { transform: translateX(-1.5px) rotate(-0.4deg); }
          40% { transform: translateX(1.5px) rotate(0.4deg); }
          50% { transform: translateX(-1px) rotate(-0.2deg); }
          60% { transform: translateX(1px) rotate(0.2deg); }
          70%, 100% { transform: translateX(0) rotate(0deg); }
        }

        .title-banner {
          margin-top: clamp(8px, 1.5vh, 16px);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 10px 18px;
          background: rgba(13, 42, 84, 0.65);
          border: 2px solid rgba(144, 202, 249, 0.35);
          border-radius: 999px;
          backdrop-filter: blur(6px);
          box-shadow: 0 8px 20px rgba(4, 15, 36, 0.35);
        }

        .title-text {
          font-size: clamp(11px, 3.3vw, 14px);
          color: #f0f8ff;
          text-shadow: 0 2px 6px rgba(0, 0, 0, 0.5);
          white-space: nowrap;
        }

        .title-star {
          color: #82b1ff;
          font-size: clamp(13px, 3.8vw, 16px);
          animation: pulseStar 2s ease-in-out infinite;
        }

        @keyframes pulseStar {
          0%, 100% { transform: scale(1); opacity: 0.85; }
          50% { transform: scale(1.22); opacity: 1; }
        }

        .launcher-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 100%;
          margin-top: 0;
        }

        .candy-cane-holder {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 112px;
          height: 112px;
        }

        .launcher-ring {
          position: absolute;
          width: 96px;
          height: 96px;
          border-radius: 50%;
          border: 2px dashed rgba(144, 202, 249, 0.45);
          background: radial-gradient(circle, rgba(66, 165, 245, 0.18) 0%, transparent 70%);
          animation: spinRing 12s linear infinite;
          pointer-events: none;
        }

        .launcher-ring.hidden {
          opacity: 0;
          transition: opacity 0.25s ease;
        }

        @keyframes spinRing {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .candy-cane-btn {
          position: relative;
          z-index: 2;
          background: transparent;
          border: none;
          cursor: pointer;
          padding: 8px;
          outline: none;
          -webkit-tap-highlight-color: transparent;
          transition: transform 0.2s ease, filter 0.2s ease;
          animation: floatCane 2.4s ease-in-out infinite;
        }

        .candy-cane-btn:hover {
          transform: scale(1.1);
          filter: drop-shadow(0 0 14px rgba(144, 202, 249, 0.85));
        }

        .candy-cane-btn:active {
          transform: scale(0.92);
        }

        .candy-cane-btn.fly {
          animation: flyToEnvelope 0.65s cubic-bezier(0.32, 0, 0.22, 1) forwards;
          pointer-events: none;
        }

        .candy-cane-btn.hidden {
          opacity: 0;
          pointer-events: none;
        }

        .candy-cane-custom-img {
          width: 86px;
          height: 104px;
          object-fit: contain;
          display: block;
          pointer-events: none;
        }

        @keyframes floatCane {
          0%, 100% { transform: translateY(0px) rotate(-14deg); }
          50% { transform: translateY(-8px) rotate(-7deg); }
        }

        @keyframes flyToEnvelope {
          0% {
            transform: translateY(0px) scale(1) rotate(-10deg);
            opacity: 1;
          }
          70% {
            transform: translateY(-32vh) scale(0.78) rotate(340deg);
            opacity: 1;
          }
          100% {
            transform: translateY(-38vh) scale(0.3) rotate(360deg);
            opacity: 0;
          }
        }

        .hint-text {
          margin-top: 8px;
          font-size: clamp(8px, 2.5vw, 10px);
          color: #bbdefb;
          text-align: center;
          line-height: 1.7;
          letter-spacing: 0.4px;
          max-width: 300px;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.45);
        }
      `}</style>

      <div className="aurora-glow" />

      <div className="snow-layer">
        {snowflakes.map((flake) => (
          <div
            key={flake.id}
            className="snowflake"
            style={{
              left: flake.left,
              width: `${flake.size}px`,
              height: `${flake.size}px`,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
            }}
          />
        ))}
      </div>

      <div className="cat-layer">
        {cats.map((cat) => (
          <div
            key={cat.id}
            className={`cat-walker ${cat.side}`}
            style={{
              bottom: cat.bottom,
              [cat.side]: cat.offset,
              width: `${cat.size}px`,
              height: `${cat.size}px`,
            }}
          >
            {cat.imgSrc ? (
              <img
                src={cat.imgSrc}
                alt="Cat"
                className={`cat-img ${cat.flipped ? "flipped" : ""}`}
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentNode.innerText = 'Cat';
                }}
              />
            ) : (
              <span>Cat</span>
            )}
          </div>
        ))}
      </div>

      <div className="content-wrapper">
        <div className="envelope-section">
          <div
            className={`envelope-stage ${stage === "opening" ? "shake" : ""} ${stage === "opened" ? "opened-stage" : ""}`}
          >
            <div className={`envelope-body ${stage === "opened" ? "opened-body" : ""}`}>
              <div className="envelope-inner-pattern" />

              {envelopeSrc && stage !== "opened" ? (
                <div className="window-ui-wrapper">
                  <div className="window-titlebar">
                    <span className="window-title">GIFT BOX</span>
                    <div className="window-controls">
                      <div className="window-btn">_</div>
                      <div className="window-btn">□</div>
                      <div className="window-btn close">×</div>
                    </div>
                  </div>
                  <div className="window-content">
                    <img
                      src={envelopeSrc}
                      alt="Envelope"
                      className="envelope-custom-img"
                    />
                  </div>
                </div>
              ) : (
                <Popup onClose={onClose} onYes={() => {
                  setStage("opened");
                  if (onOpenComplete) onOpenComplete();
                }} catSrc={catSrc} />
              )}
            </div>

            {!envelopeSrc && stage !== "opened" && (
              <div
                className={`envelope-flap-wrap ${
                  stage === "opening" ? "open" : ""
                }`}
              >
                <svg
                  viewBox="0 0 295 120"
                  width="100%"
                  height="100%"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="flapGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#64b5f6" />
                      <stop offset="100%" stopColor="#90caf9" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="3,3 292,3 147.5,112"
                    fill="url(#flapGrad)"
                    stroke="#42a5f5"
                    strokeWidth="4"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points="18,10 277,10 147.5,101"
                    fill="none"
                    stroke="#e3f2fd"
                    strokeWidth="1.8"
                    strokeDasharray="5 5"
                    opacity="0.8"
                  />
                </svg>
              </div>
            )}

            {!envelopeSrc && stage !== "opened" && (
              <div
                className={`wax-seal ${
                  stage === "opening" ? "hidden" : ""
                }`}
              >
                <svg viewBox="0 0 54 54" width="100%" height="100%">
                  <circle cx="27" cy="27" r="24" fill="#1565c0" />
                  <circle
                    cx="27"
                    cy="27"
                    r="19"
                    fill="#1e88e5"
                    stroke="#90caf9"
                    strokeWidth="2"
                  />
                  <path
                    d="M27 12V42M12 27H42M16.5 16.5L37.5 37.5M37.5 16.5L16.5 37.5"
                    stroke="#ffffff"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                  />
                  <circle cx="27" cy="27" r="3.5" fill="#e3f2fd" />
                </svg>
              </div>
            )}
          </div>

          {stage !== "opened" && (
            <div className="title-banner">
              <span className="title-text">A Gift For You</span>
            </div>
          )}
        </div>

        {stage !== "opened" && (
          <div className="launcher-section">
            <div className="candy-cane-holder">
              <div
                className={`launcher-ring ${
                  stage !== "idle" ? "hidden" : ""
                }`}
              />
              <button
                type="button"
                onClick={handleCandyCaneClick}
                aria-label="Send Candy Cane"
                className={`candy-cane-btn ${
                  stage === "launching"
                    ? "fly"
                    : stage === "opening"
                    ? "hidden"
                    : ""
                }`}
              >
                {candyCaneSrc ? (
                  <img
                    src={candyCaneSrc}
                    alt="Candy Cane"
                    className="candy-cane-custom-img"
                  />
                ) : (
                  <svg width="86" height="104" viewBox="0 0 90 110" fill="none">
                    <defs>
                      <clipPath id="caneBodyClip">
                        <path d="M58 96 V36 C58 17 28 17 28 36 V45" />
                      </clipPath>
                      <linearGradient id="caneShade" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                        <stop offset="65%" stopColor="#ffffff" stopOpacity="0" />
                        <stop offset="100%" stopColor="#0d254c" stopOpacity="0.25" />
                      </linearGradient>
                    </defs>

                    <path
                      d="M58 96 V36 C58 17 28 17 28 36 V45"
                      stroke="#ffffff"
                      strokeWidth="17"
                      strokeLinecap="round"
                    />

                    <g clipPath="url(#caneBodyClip)">
                      <path
                        d="M14 24 L74 10 M14 42 L74 28 M14 60 L74 46 M14 78 L74 64 M14 96 L74 82 M14 114 L74 100"
                        stroke="#e53935"
                        strokeWidth="9"
                      />
                      <path
                        d="M14 33 L74 19 M14 51 L74 37 M14 69 L74 55 M14 87 L74 73 M14 105 L74 91"
                        stroke="#1e88e5"
                        strokeWidth="3.5"
                      />
                    </g>

                    <path
                      d="M58 96 V36 C58 17 28 17 28 36 V45"
                      stroke="url(#caneShade)"
                      strokeWidth="17"
                      strokeLinecap="round"
                    />

                    <g transform="translate(55, 56) rotate(-18)">
                      <path
                        d="M0 0 C-12 -10 -18 4 -4 8 Z"
                        fill="#1e88e5"
                        stroke="#90caf9"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M0 0 C12 -10 18 4 4 8 Z"
                        fill="#1e88e5"
                        stroke="#90caf9"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M-2 5 L-8 18 L-2 15 L0 19 Z"
                        fill="#1565c0"
                      />
                      <path
                        d="M2 5 L8 18 L2 15 L0 19 Z"
                        fill="#1565c0"
                      />
                      <circle
                        cx="0"
                        cy="3"
                        r="3.8"
                        fill="#e3f2fd"
                        stroke="#1565c0"
                        strokeWidth="1.5"
                      />
                    </g>
                  </svg>
                )}
              </button>
            </div>

            <p className="hint-text">Tap the candy cane to open your gift ❄</p>
          </div>
        )}
      </div>
    </div>
  );
}