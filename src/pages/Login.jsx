import { Link } from "react-router-dom";

export default function Login() {
  return (
    <>
      <style>{`
        body {
          margin: 0;
          background: radial-gradient(circle at top, #121212, #000);
          font-family: "Poppins", sans-serif;
        }

        .center {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 18px;
        }

        .center h2 {
          color: #f5e0a3;
          font-size: 28px;
          letter-spacing: 1px;
          margin-bottom: 10px;
        }

        /* Floating input wrapper */
        .field {
          position: relative;
          width: 270px;
        }

        .field input {
          width: 100%;
          padding: 12px 12px;
          background: transparent;
          border: 1px solid #777;
          border-radius: 6px;
          color: #fff;
          font-size: 14px;
          outline: none;
        }

        .field label {
          position: absolute;
          top: 50%;
          left: 12px;
          color: #aaa;
          font-size: 14px;
          pointer-events: none;
          transform: translateY(-50%);
          transition: 0.3s ease;
          background: #000;
          padding: 0 6px;
        }

        /* Floating effect */
        .field input:focus + label,
        .field input:not(:placeholder-shown) + label {
          top: -6px;
          font-size: 12px;
          color: #f5e0a3;
        }

        .field input:focus {
          border-color: #f5e0a3;
        }

        .btn {
          margin-top: 20px;
          padding: 10px 42px;
          background: linear-gradient(135deg, #f5e0a3, #c9a24d);
          color: #000;
          text-decoration: none;
          font-weight: 600;
          border-radius: 25px;
          transition: all 0.3s ease;
        }

        .btn:hover {
          background: linear-gradient(135deg, #c9a24d, #f5e0a3);
          transform: translateY(-1px);
          box-shadow: 0 6px 15px rgba(201, 162, 77, 0.4);
        }
      `}</style>

      <div className="center">
        <h2>Login</h2>

        <div className="field">
          <input type="email" required placeholder=" " />
          <label>Email</label>
        </div>

        <div className="field">
          <input type="password" required placeholder=" " />
          <label>Password</label>
        </div>

        <Link to="/home" className="btn">Login</Link>
      </div>
    </>
  );
}
