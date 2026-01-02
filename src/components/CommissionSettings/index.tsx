import { useState } from "react";
import {
  FaDollarSign,
  FaStar,
  FaLock,
  FaAward,
} from "react-icons/fa";
import "./index.css";

const Toggle = ({ enabled, onChange }) => {
  return (
    <div
      className={`toggle ${enabled ? "on" : "off"}`}
      onClick={onChange}
    >
      <div className="toggle-circle" />
    </div>
  );
};

const CommissionSettings = () => {
  const [active, setActive] = useState(false);

  return (
    <div className="page">
      <div className="card">

        {/* Header */}
        <div className="header">
          <div className="header-left">
            <div className="icon yellow">
              <FaDollarSign />
            </div>
            <div>
              <h3>Commission Settings</h3>
              <p>
                Configure tiered commission structure for brand affiliate
                referrals
              </p>
            </div>
          </div>

          <Toggle
            enabled={active}
            onChange={() => setActive(!active)}
          />
        </div>

        {/* 👇 SHOW ONLY WHEN ACTIVE */}
        {active && (
          <>
            {/* Active Info */}
            <div className="success-box">
              <FaAward />
              <span>
                <strong>Commission System Active</strong>
                <br />
                Brand Affiliates earn commission based on successful referrals.
              </span>
            </div>

            {/* Base Commission */}
            <div className="section orange">
              <div className="section-header orange">
                <div className="section-header-orange">
                  <FaStar className="icon orange" />
                  <div>
                    <h4>Base Commission</h4>
                    <p className="desc">
                      Base commission percentage on each project referral
                    </p>
                  </div>
                </div>
                <span className="rate">10%</span>
              </div>

              <div className="grid">
                <div className="input-box">
                  <label>Base Commission %</label>
                  <input value="10" />
                </div>

                <div className="input-box">
                  <label>Per Referral Bonus</label>
                  <input value="250" />
                </div>

                <div className="input-box">
                  <label>Max Referrals Per Month</label>
                  <input value="50" />
                </div>
              </div>

              <div className="example">
                <strong>Example:</strong>
                <br />
                On a ₹1,00,000 project referral, base commission is
                <span className="green"> ₹10,000</span> and per referral bonus is
                ₹250
              </div>
            </div>

            {/* Holding Amount */}
            <div className="section blue">
              <div className="section-header">
                <div className="icon blue">
                  <FaLock />
                </div>
                <div>
                  <h4>Holding Amount & Payment Settings</h4>
                  <p className="desc">
                    Security deposit and payout configuration
                  </p>
                </div>
              </div>

              <div className="grid">
                <div className="input-box">
                  <label>Holding Amount %</label>
                  <input value="20" />
                </div>

                <div className="input-box">
                  <label>Holding Duration (Days)</label>
                  <input value="30" />
                </div>

                <div className="input-box">
                  <label>Minimum Payout Amount</label>
                  <input value="5000" />
                </div>
              </div>

              <div className="input-box full">
                <label>Payment Cycle</label>
                <input placeholder="Monthly / Weekly" />
              </div>

              <div className="info">
                <strong>Holding Amount Explained:</strong>
                <br />
                20% of commission is held for 30 days as security.
                <br />
                <strong>Example:</strong> On ₹10,000 commission, ₹2,000 is held,
                ₹8,000 is paid immediately.
              </div>
            </div>
          </>
        )}
        {/* Save Button */}
        {active && (
          <div className="save-wrapper">
            <button className="save-btn">Save</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommissionSettings;
