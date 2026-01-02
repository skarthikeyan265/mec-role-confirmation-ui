import { FiSettings, FiSave } from "react-icons/fi";
import "./index.css";

const Header = () => {
  const handleSave = () => {
    console.log("Save clicked");
  };

  return (
    <div className="header-container">
      <div className="header-left">
        <div className="icon-box">
          <FiSettings size={22} />
        </div>

        <div className="header-text">
          <h1>Role Configuration</h1>
          <p>Configure detailed settings for each user role</p>
        </div>
      </div>

      <button className="save-btn" onClick={handleSave}>
        <FiSave size={18} />
        <span>Save All Changes</span>
      </button>
    </div>
  );
};

export default Header;
