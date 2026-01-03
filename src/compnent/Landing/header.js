import React from "react";
import "./index.css";
import { LLIcons, LLLetterIcons } from "../../lib/icons";
import letterLogo from "../../assets/images/letterLogo.svg";
import logo from "../../assets/images/logo.svg";

const LandingHeader = () => {
  return (
    <div className="landing-header-container">
      <div className="landing-header-logo">
        <LLIcons height={32} width={32} />
        <LLLetterIcons height={28} width={160} />
        {/* <img src={letterLogo} height={28} />
        <img src={letterLogo} height={28} /> */}
      </div>
      <div className="landing-btn-right">
        <div className="landing-navs-container">
          <div className="landing-navs">Features</div>
          <div className="landing-navs">Why Us</div>
          <div className="landing-navs">Comparison</div>
        </div>
        <div className="landing-btn-right-btns">
          <div>
            <button class="landing-btn-login" role="button">
              login
            </button>
          </div>
          <div>
            <button class="landing-btn-contact" role="button">
              contact sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingHeader;
