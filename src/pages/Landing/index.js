import React from "react";
import "./index.css";
import LandingHeader from "../../compnent/Landing/header";
import heroImage from "../../assets/images/hero.svg";
import company1 from "../../assets/images/brands/1.png";
import company2 from "../../assets/images/brands/2.png";
import company3 from "../../assets/images/brands/3.png";
import company4 from "../../assets/images/brands/4.png";
import company5 from "../../assets/images/brands/5.png";
import company6 from "../../assets/images/brands/6.png";
import { HeroImage, PlayIcon } from "../../lib/icons";
import feature1 from "../../assets/images/feature1.png";
import feature2 from "../../assets/images/feature2.png";
import why1 from "../../assets/images/why1.png";
import why2 from "../../assets/images/why2.png";
import why3 from "../../assets/images/why3.png";
import compChart from "../../assets/images/comparison.png";

const Landing = () => {
  return (
    <div>
      <LandingHeader />
      <div className="landing-hero-container">
        <div className="landing-hero-container-constraint">
          <div className="landing-hero-text-container">
            <div className="landing-hero-title">
              The Smartest LinkedIn Sales Navigator Scraper
            </div>
            <div className="landing-hero-desc">
              Export clean data and find emails from LinkedIn Sales Navigator in
              just one click with our Chrome Extension. Export clean data and
              find Navigator one click with our Chrome Extension
            </div>
            <div className="landing-hero-btns">
              <div className="landing-hero-demo">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <PlayIcon />
                </div>
                <div>Watch Demo</div>
              </div>
              <div className="landing-hero-demo">
                <div>Export Leads</div>
              </div>
            </div>
          </div>
          <div className="landing-hero-img-container">
            d{/* <img src={heroImage} className="landing-hero-img" /> */}
            {/* <HeroImage /> */}
          </div>
        </div>
      </div>

      <div className="landing-brand-carousel-container">
        <div className="landing-brand-carousel">
          <div className="landing-brand-carousel-title">
            Join 4,000+ companies already growing
          </div>
          <div className="landing-brand-carousel-body">
            <img src={company1} />
            <img src={company2} />
            <img src={company3} />
            <img src={company4} />
            <img src={company5} />
            <img src={company6} />
          </div>
        </div>
      </div>

      <div className="landing-body-title">
        <div className="landing-body-title-1">
          Build lead lists in seconds.{" "}
        </div>
        <div className="landing-body-title-2">Not hours.</div>
      </div>
      <div className="landing-body-container-1">
        <div className="landing-body-container-constraint">
          <div className="landing-body-container-text">
            <div className="landing-body-container-text-tag">Community</div>
            <div className="landing-body-container-text-title">
              Our Customer Service
            </div>
            <div className="landing-body-container-text-desc">
              We’ve just never understood why brands act so robotic. I don’t
              want your automated email telling me to buy from you again.
            </div>
          </div>
          <div className="landing-body-container-img">
            <img src={feature1} />
          </div>
        </div>
      </div>

      <div className="landing-body-container-2">
        <div className="landing-body-container-constraint">
          <div
            className="landing-body-container-img"
            style={{ justifyContent: "start" }}
          >
            <img src={feature2} />
          </div>
          <div className="landing-body-container-text">
            <div className="landing-body-container-text-tag">Community</div>
            <div className="landing-body-container-text-title">
              Our Customer Service
            </div>
            <div className="landing-body-container-text-desc">
              We’ve just never understood why brands act so robotic. I don’t
              want your automated email telling me to buy from you again.
            </div>
          </div>
        </div>
      </div>

      <div className="landing-body-container-2">
        <div className="landing-body-container-constraint">
          <div className="landing-body-container-text">
            <div className="landing-body-container-text-tag">Community</div>
            <div className="landing-body-container-text-title">
              Our Customer Service
            </div>
            <div className="landing-body-container-text-desc">
              We’ve just never understood why brands act so robotic. I don’t
              want your automated email telling me to buy from you again.
            </div>
          </div>
          <div className="landing-body-container-img">
            <img src={feature1} />
          </div>
        </div>
      </div>

      <div className="landing-body-container-3">
        <div
          className="landing-body-container-constraint"
          style={{ flexDirection: "column" }}
        >
          <div className="landing-body-why-us-title">What separates us?</div>
          <div className="landing-body-why-us-body">
            <div className="landing-body-why-us-item">
              <img src={why1} />
              <div className="landing-body-why-us-item-title">Safe</div>
              <div className="landing-body-why-us-item-desc">
                Make sure your account never goes above the scraping limitations
                set by Linkedin
              </div>
            </div>
            <div className="landing-body-why-us-item">
              <img src={why2} />
              <div className="landing-body-why-us-item-title">Safe</div>
              <div className="landing-body-why-us-item-desc">
                Make sure your account never goes above the scraping limitations
                set by Linkedin
              </div>
            </div>
            <div className="landing-body-why-us-item">
              <img src={why3} />
              <div className="landing-body-why-us-item-title">Safe</div>
              <div className="landing-body-why-us-item-desc">
                Make sure your account never goes above the scraping limitations
                set by Linkedin
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="landing-body-container-2" style={{ width: "100%" }}>
        <div
          className="landing-body-container-constraint"
          style={{ flexDirection: "column" }}
        >
          <div className="landing-body-why-us-title">Comparison Chart</div>
          <div style={{ width: "100%", maxWidth: "1600px" }}>
            <img src={compChart} width={1400} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
