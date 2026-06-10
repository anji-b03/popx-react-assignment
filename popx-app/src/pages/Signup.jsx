import { useNavigate } from "react-router-dom";
import "../App.css";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="mobile-container">
      <h1>Create your PopX account</h1>

      <input type="text" placeholder="Full Name" />
      <input type="text" placeholder="Phone Number" />
      <input type="email" placeholder="Email Address" />
      <input type="password" placeholder="Password" />
      <input type="text" placeholder="Company Name" />

      <div className="agency-section">
        <p>Are you an Agency?</p>

        <label className="radio-option">
          <input type="radio" name="agency" value="yes" />
          Yes
        </label>

        <label className="radio-option">
          <input type="radio" name="agency" value="no" />
          No
        </label>
      </div>

      <button
        className="create-btn"
        onClick={() => navigate("/profile")}
      >
        Create Account
      </button>
    </div>
  );
}

export default Signup;