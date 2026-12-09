import React, { useMemo } from "react";

export default function FirstGift({
  onClose,
  catSrc = "/blackcat.gif",
  catSrcs = ["/blackcat.gif", "/garfieldcat.gif", "/whitecat.gif", "/owlcat.gif", "/greywhitecat.gif", "/greycat.gif"],
}) {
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

  return (
    <div style={{
      position: "relative",
      width: "100%",
      height: "100%",
      minHeight: "100dvh",
      overflow: "hidden",
      background: "radial-gradient(circle at 50% 18%, #21579c 0%, #0d274d 52%, #051124 100%)",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      paddingTop: "10vh",
      paddingLeft: "16px",
      paddingRight: "16px",
      fontFamily: "'Press Start 2P', monospace",
      userSelect: "none"
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
        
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
          0% { transform: translateY(-10vh) translateX(0px); }
          50% { transform: translateY(50vh) translateX(18px); }
          100% { transform: translateY(110vh) translateX(-12px); }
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
          z-index: 10;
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
          padding: 24px;
          display: flex; flex-direction: column; align-items: center; justify-content: flex-start;
          text-align: center;
          background-image: 
            linear-gradient(to right, rgba(100, 181, 246, 0.15) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(100, 181, 246, 0.15) 1px, transparent 1px);
          background-size: 16px 16px;
          min-height: 380px;
        }

        .popup-text { 
          color: #000000; 
          font-size: 16px; 
          line-height: 1.5; 
          width: 100%;
          text-align: center;
        }

        .bottom-content-wrapper {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-top: 30px;
        }

        .gift-content-row {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          gap: 32px;
          width: 100%;
          margin-bottom: 24px;
        }

        .gift-image {
          width: 320px;
          height: 320px;
          object-fit: contain;
          animation: giftPop 0.4s ease-out;
          flex-shrink: 0;
        }

        .story-text {
          color: #1565c0;
          font-size: 14px;
          line-height: 1.8;
          text-align: left;
          max-width: 300px;
        }

        .popup-action-row { display: flex; gap: 16px; justify-content: center; width: 100%; }
        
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
        
        @keyframes giftPop {
          0% { transform: scale(0.5); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }

        @media (max-width: 600px) {
          .gift-content-row {
            flex-direction: column;
            gap: 20px;
          }
          .gift-image {
            width: 260px;
            height: 260px;
          }
          .story-text {
            text-align: center;
            font-size: 12px;
          }
          .bottom-content-wrapper {
            margin-top: 20px;
          }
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

      <div className="popup-window">
        <div className="popup-header">
          <span className="popup-title">You found the gift!</span>
          <div className="popup-controls">
            <div className="popup-btn-control">_</div>
            <div className="popup-btn-control">□</div>
            <div className="popup-btn-control" onClick={onClose}>×</div>
          </div>
        </div>
        <div className="popup-body">
          <div className="popup-text">Blue Boquet of Roses</div>
          
          <div className="bottom-content-wrapper">
            <div className="gift-content-row">
              <img
                src="/blueroses.png"
                alt="Gift"
                className="gift-image"
              />
              <div className="story-text">
                Here is a little story for you. These blue roses represent the magical moments we share. Every petal holds a memory, and every stem a promise of more to come.
              </div>
            </div>

            <div className="popup-action-row">
              <button className="popup-btn" onClick={onClose}>NEXT</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}