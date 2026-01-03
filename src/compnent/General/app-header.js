import React, { useEffect, useState } from "react";
import logo from "../../assets/images/logo.svg";
import dp from "../../assets/images/profileImg.png";
import letterLogo from "../../assets/images/letterLogo.svg";
import { useNavigate, useRoutes } from "react-router-dom";
import "./index.css";

function getGreetingBasedOnTime() {
  const currentHour = new Date().getHours();

  if (currentHour < 12) {
    return "Good morning";
  } else if (currentHour < 18) {
    return "Good afternoon";
  } else {
    return "Good evening";
  }
}

function getSubtextBasedOnTime() {
  const now = new Date();
  const hour = now.getHours();
  let message = "";

  const greetings = {
    earlyMorning: [
      "Rise and shine! Ready to check your metrics? ☀️",
      "Good morning! Let's make those numbers shine today! ☕",
    ],
    morning: [
      "Morning glory! How are your metrics today? 🌻",
      "Bright morning! Time to dive into your analytics! 🌄",
    ],
    midday: [
      "Midday boost! How's the data looking? ⚡",
      "Hello, high noon! Perfect time to review those metrics! 🌞",
    ],
    afternoon: [
      "Afternoon sunshine! How are your metrics looking today? 🌤",
      "Hey there! How are those afternoon numbers? 🌈",
    ],
    evening: [
      "Evening insights! What do the metrics say? 🌆",
      "Good evening! Time to wind down with some analytics? 🌙",
    ],
    night: [
      "Night owl alert! Checking those metrics? 🌜",
      "Late night analysis? How are those metrics looking? 🌌",
    ],
  };

  if (hour < 6) {
    message =
      greetings.earlyMorning[
        Math.floor(Math.random() * greetings.earlyMorning.length)
      ];
  } else if (hour < 12) {
    message =
      greetings.morning[Math.floor(Math.random() * greetings.morning.length)];
  } else if (hour < 14) {
    message =
      greetings.midday[Math.floor(Math.random() * greetings.midday.length)];
  } else if (hour < 18) {
    message =
      greetings.afternoon[
        Math.floor(Math.random() * greetings.afternoon.length)
      ];
  } else if (hour < 22) {
    message =
      greetings.evening[Math.floor(Math.random() * greetings.evening.length)];
  } else {
    message =
      greetings.night[Math.floor(Math.random() * greetings.night.length)];
  }

  return message;
}

const AppHeader = () => {
  const url = window.location.href;
  const navigate = useNavigate();
  const [greeting, setGreeting] = useState("");
  const [subtext, setSubtext] = useState("");

  useEffect(() => {
    const greetingMessage = `${getGreetingBasedOnTime()}, ${localStorage.getItem(
      "firstName"
    )} ${localStorage.getItem("lastName")}`;
    const subtextMessage = getSubtextBasedOnTime();

    setGreeting(greetingMessage);
    setSubtext(subtextMessage);
  }, []);

  return (
    <div className="app-header-container">
      <div className="app-header-container-top">
        <div className="app-header-container-top-left">
          <img src={logo} height={32} />
          <img src={letterLogo} height={24} />
        </div>
        <div className="app-header-container-top-right">
          {/* <div className="app-header-container-top-right-btns">
            <div className="app-header-container-top-right-btns-txt">
              Feedback
            </div>
            <div className="app-header-container-top-right-btns-txt">
              Support
            </div>
          </div> */}
          <div className="app-header-container-top-right-img">
            <img src={dp} />
          </div>
        </div>
      </div>

      {(url.includes("/home") || url.includes("/settings")) && (
        <>
          <div className="home-body-title-section-container">
            <div className="home-body-title-section">
              <div className="home-body-title-section-header">{greeting}</div>
              <div className="home-body-title-section-sub">{subtext}</div>
            </div>
          </div>

          <div className="app-header-container-nav-container">
            <div className="app-header-container-nav">
              <div
                className="app-header-container-nav-item"
                onClick={() => {
                  navigate("/home");
                }}
                style={{
                  borderBottom: url.includes("/home")
                    ? "2px solid var(--Grey-900, #171717)"
                    : "",
                }}
              >
                <div className="app-header-container-nav-item-txt">Home</div>
              </div>
              <div
                className="app-header-container-nav-item"
                onClick={() => {
                  navigate("/settings");
                }}
                style={{
                  borderBottom: url.includes("/settings")
                    ? "2px solid var(--Grey-900, #171717)"
                    : "",
                }}
              >
                <div className="app-header-container-nav-item-txt">
                  Settings
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AppHeader;
