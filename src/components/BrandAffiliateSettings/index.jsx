import {
  FaUser,
  FaBriefcase,
  FaEye,
  FaFlask,
  FaLock,
  FaStar,
  FaBuilding,
  FaHardHat,
} from "react-icons/fa";
import { GoPeople } from "react-icons/go";
import { FiMessageSquare } from "react-icons/fi";
import { useState } from "react";

import CommissionSettings from "../CommissionSettings";
import "../Styles/index.css";

/* Toggle */
const Toggle = ({ enabled }) => (
  <div className={`toggle ${enabled ? "on" : "off"}`}>
    <span />
  </div>
);

const BrandAffiliateSettings = () => {
  const [postEnabled, setPostEnabled] = useState(false);
  const [viewEnabled, setViewEnabled] = useState(true);

  const [directory, setDirectory] = useState({
    engineers: true,
    rd: false,
    clients: false,
    brandAffiliate: true,
  });

  const [projects, setProjects] = useState([
    {
      title: "Engineers’ Projects",
      icon: <FaUser className="icon-md" />,
      visible: true,
      canApproach: true,
      color: "#DCFCE7",
    },
    {
      title: "Engineering Company Projects",
      icon: <FaBuilding className="icon-md" />,
      visible: true,
      canApproach: true,
      color: "#E49B4730",
    },
    {
      title: "Client Projects",
      icon: <FaUser className="icon-md" />,
      visible: false,
      canApproach: false,
      color: "#DBEAFE",
    },
    {
      title: "R&D Projects",
      icon: <FaFlask className="icon-md" />,
      visible: false,
      canApproach: false,
      color: "#F3E8FF",
    },
    {
      title: "Brand Affiliate Projects",
      icon: <FaStar className="icon-md" />,
      visible: true,
      canApproach: true,
      color: "#FEF9C2",
    },
  ]);

  const toggleVisibility = (index) => {
    setProjects((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              visible: !item.visible,
              canApproach: !item.visible ? false : item.canApproach,
            }
          : item
      )
    );
  };

  const toggleCanApproach = (index) => {
    setProjects((prev) =>
      prev.map((item, i) =>
        i === index ? { ...item, canApproach: !item.canApproach } : item
      )
    );
  };

  const visibleCount = projects.filter((p) => p.visible).length;
  const approachCount = projects.filter(
    (p) => p.visible && p.canApproach
  ).length;

  return (
    <div className="settings-container">
      {/* HEADER */}
      <div className="settings-header">
        <div className="icon-box orange">
          <FaStar size={25} />
        </div>
        <div className="settings-header-card">
          <h2 className="settings-header-heading">Brand Affiliate Settings</h2>
          <p className="settings-header-para">
            Configure capabilities and access permissions
          </p>
        </div>
      </div>

      {/* PROJECT CAPABILITIES */}
      <div className="card">
        <div className="card-title">
          <FaBriefcase className="orange-text icon-md" size={40} />
          <div>
            <h3>Project Capabilities</h3>
            <p>Control what this role can do with projects</p>
          </div>
        </div>

        <div className="row">
          <div className="row-card">
            <div className="row-icon">
              <FaBriefcase className="icon-md" />
            </div>
            <div>
              <h4>Allow Posting Projects</h4>
              <p>Can create and publish new projects</p>
            </div>
          </div>
          <div onClick={() => setPostEnabled(!postEnabled)}>
            <Toggle enabled={postEnabled} />
          </div>
        </div>

        <div className="row">
          <div className="row-card">
            <div className="row-icon">
              <FaEye className="icon-md" />
            </div>
            <div>
              <h4>Allow Viewing Project Market</h4>
              <p>Can browse and search all projects</p>
            </div>
          </div>
          <div onClick={() => setViewEnabled(!viewEnabled)}>
            <Toggle enabled={viewEnabled} />
          </div>
        </div>
      </div>

      {/* DIRECTORY VISIBILITY */}
      <div className="card">
        <div className="card-title">
          <GoPeople className="blue-text icon-md" size={40} />
          <div>
            <h3>Directory Visibility</h3>
            <p>Choose which directories are visible</p>
          </div>
        </div>

        <div className="grid-2">
          <div
            className={`select-card ${directory.engineers ? "green" : ""}`}
            onClick={() =>
              setDirectory({ ...directory, engineers: !directory.engineers })
            }
          >
            <div className="grid-2-icons engineer">
              <FaHardHat className="icon-md" />
            </div>
            <div>
              <h4>Engineers</h4>
              <p>{directory.engineers ? "Visible" : "Hidden"}</p>
            </div>
          </div>

          <div
            className={`select-card ${directory.rd ? "green" : ""}`}
            onClick={() => setDirectory({ ...directory, rd: !directory.rd })}
          >
            <div className="grid-2-icons rd">
              <FaFlask className="icon-md" />
            </div>
            <div>
              <h4>R&D</h4>
              <p>{directory.rd ? "Visible" : "Hidden"}</p>
            </div>
          </div>

          <div
            className={`select-card ${directory.clients ? "green" : ""}`}
            onClick={() =>
              setDirectory({ ...directory, clients: !directory.clients })
            }
          >
            <div className="grid-2-icons client">
              <FaUser className="icon-md" />
            </div>
            <div>
              <h4>Clients</h4>
              <p>{directory.clients ? "Visible" : "Hidden"}</p>
            </div>
          </div>

          <div
            className={`select-card ${directory.brandAffiliate ? "green" : ""}`}
            onClick={() =>
              setDirectory({
                ...directory,
                brandAffiliate: !directory.brandAffiliate,
              })
            }
          >
            <div className="grid-2-icons influencer">
              <FaStar className="icon-md" />
            </div>
            <div>
              <h4>Brand Affiliate</h4>
              <p>{directory.brandAffiliate ? "Visible" : "Hidden"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* INTERACTION LIMITS */}
      <div className="card interaction-card">
        <div className="card-title">
          <FiMessageSquare className="purple-text icon-md" size={40} />
          <div>
            <h3>Interaction Limits</h3>
            <p>Define how this role can interact with others</p>
          </div>
        </div>

        <div className="interaction-box">
          <p className="interaction-label">
            <strong>Approach Method</strong> – How can they contact other users?
          </p>
          <input type="text" className="interaction-input" />
          <div className="interaction-checkbox">
            <FaLock size={15} />
            <span>
              This role can send direct messages to other users without
              restrictions.
            </span>
          </div>
        </div>
      </div>

      {/* PROJECT VISIBILITY */}
      <div className="card">
        <div className="card-title">
          <FaBriefcase className="orange-text icon-md" size={40} />
          <div>
            <h3>Project Visibility Settings</h3>
            <p>Control which projects are visible</p>
          </div>
        </div>

        {projects.map((item, i) => (
          <div
            key={i}
            className={`project-card ${item.visible ? "green" : "disabled"}`}
          >
            <div className="project-header">
              <div
                className="icon-box small"
                style={{ backgroundColor: item.color }}
              >
                {item.icon}
              </div>
              <div>
                <h4>{item.title}</h4>
                <p>{item.visible ? "Visible" : "Hidden"}</p>
              </div>
            </div>

            <div className="toggle-row">
              <div className="toggle-row-card-1">
                <div className="toggle-row-card-2">
                  <FaEye className="icon-sm" />
                  <div className="toggle-row-card-3">
                    <p>Project Visibility</p>
                    <span>{item.visible ? "ON" : "OFF"}</span>
                  </div>
                </div>
                <div onClick={() => toggleVisibility(i)}>
                  <Toggle enabled={item.visible} />
                </div>
              </div>

              <div className="toggle-row-card-1">
                <div className="toggle-row-card-2">
                  <FiMessageSquare className="icon-sm" />
                  <div className="toggle-row-card-3">
                    <p>Can Approach</p>
                    <span>{item.canApproach ? "ON" : "OFF"}</span>
                  </div>
                </div>
                <div onClick={() => item.visible && toggleCanApproach(i)}>
                  <Toggle enabled={item.visible && item.canApproach} />
                </div>
              </div>
            </div>

            {!item.visible && (
              <div className="warning">
                ⚠ Enable visibility first to allow approach
              </div>
            )}
          </div>
        ))}
        {/* SUMMARY */}
        <div className="summary-box">
          <strong>Summary:</strong>
          <p>
            Engineering Company can view <span>{visibleCount}</span> of{" "}
            <span>{projects.length}</span> project categories and can approach{" "}
            <span>{approachCount}</span> of them.
          </p>
        </div>
      </div>
      <CommissionSettings />
    </div>
  );
};

export default BrandAffiliateSettings;
