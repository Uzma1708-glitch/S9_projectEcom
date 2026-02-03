export default function Splash() {
  return (
    <>
      <style>{`
        body {
          margin: 0;
          background: radial-gradient(circle at top, #111, #000);
          font-family: "Poppins", sans-serif;
        }

        .center {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          text-align: center;
          flex-direction: column;
        }

        .splash h1 {
          font-size: 64px;
          letter-spacing: 6px;
          color: #f5e0a3;
          margin: 0;
          animation: glow 2s ease-in-out infinite alternate;
        }

        .divider {
          width: 60px;
          height: 2px;
          background: linear-gradient(to right, transparent, #f5e0a3, transparent);
          margin: 18px 0;
        }

        .splash p {
          color: #d6d6d6;
          font-size: 14px;
          letter-spacing: 2px;
          margin: 0;
          text-transform: uppercase;
        }

        .sub {
          margin-top: 8px;
          font-size: 12px;
          color: #999;
          letter-spacing: 1.5px;
        }

        .loader {
          display: flex;
          gap: 6px;
          margin-top: 30px;
        }

        .dot {
          width: 8px;
          height: 8px;
          background: #f5e0a3;
          border-radius: 50%;
          animation: bounce 1.4s infinite ease-in-out both;
        }

        .dot:nth-child(1) { animation-delay: -0.32s; }
        .dot:nth-child(2) { animation-delay: -0.16s; }

        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0); }
          40% { transform: scale(1); }
        }

        @keyframes glow {
          from { text-shadow: 0 0 10px rgba(245,224,163,.4); }
          to   { text-shadow: 0 0 25px rgba(245,224,163,.8); }
        }
      `}</style>

      <div className="center splash">
        <h1>UZ</h1>

        <div className="divider"></div>

        <p>Modest • Elegant • Timeless</p>
        <div className="sub">Organic Luxury Store</div>

        <div className="loader">
          <span className="dot"></span>
          <span className="dot"></span>
          <span className="dot"></span>
        </div>
      </div>
    </>
  );
}
