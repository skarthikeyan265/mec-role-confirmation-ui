// React Icons
import { FaChevronRight } from "react-icons/fa";

// Assets (PNG icons)
import {
  client,
  engineerCompany,
  engineer,
  rd,
  brandAffiliate,
} from "../../assets";

// Styles
import "./index.css";

// ------------------------------------
// Sidebar role configuration
// ------------------------------------
const roles = [
  { id: "client", label: "Client", icon: client },
  { id: "company", label: "Engineering Company", icon: engineerCompany },
  { id: "engineer", label: "Engineer", icon: engineer },
  { id: "rnd", label: "R&D", icon: rd },
  { id: "influencer", label: "Brand Affiliate", icon: brandAffiliate },
];

// ------------------------------------
// Sidebar Component
// ------------------------------------
const Sidebar = ({ active, onChange }) => {
  return (
    <div className="sidebar-wrapper">
      <p className="sidebar-title">Select Role:</p>

      <div className="sidebar-card">
        {roles.map((role) => (
          <div
            key={role.id}
            className={`role-item ${active === role.id ? "active" : ""}`}
            onClick={() => onChange(role.id)}
          >
            <div className="role-left">
              <span className="role-icon">
                <img src={role.icon} alt={role.label} />
              </span>

              <span className="role-text">{role.label}</span>
            </div>

            {active === role.id && (
              <FaChevronRight className="role-arrow" />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
