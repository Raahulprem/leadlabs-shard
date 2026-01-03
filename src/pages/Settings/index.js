import React, { useEffect, useState } from "react";
import "./index.css";
import AppHeader from "../../compnent/General/app-header";
import dp from "../../assets/images/✅ Avatar.svg";
import ShardService from "../../sevice/shard";
import { toast } from "react-toastify";

const Settings = () => {
  const [li_a, setLi_a] = useState("");
  const [li_at, setLi_at] = useState("");
  const [li_ep_auth_context, setLi_ep_auth_context] = useState("");
  const [bscookie, setBscookie] = useState("");

  useEffect(() => {
    setBscookie(localStorage.getItem("bscookie"));
    setLi_a(localStorage.getItem("li_a"));
    setLi_at(localStorage.getItem("li_at"));
    setLi_ep_auth_context(localStorage.getItem("li_ep_auth_context"));
  }, []);

  const saveDetails = async () => {
    const response = await ShardService.addCookie(
      localStorage.getItem("user_id"),
      li_a,
      li_at,
      li_ep_auth_context,
      bscookie
    );
    if (response.status === 200) {
      localStorage.setItem("li_a", li_a);
      localStorage.setItem("li_at", li_at);
      localStorage.setItem("li_ep_auth_context", li_ep_auth_context);
      localStorage.setItem("bscookie", bscookie);
    } else {
      toast("Error saving the data");
      console.log("Add");
    }
  };
  return (
    <div>
      <AppHeader />

      <div className="home-body-container">
        <div className="home-body-container-constraint">
          <div className="settings-container">
            <div className="settings-container-set">
              <div className="settings-container-set-right">
                <div className="settings-container-set-right-item">
                  <div>
                    <div className="settings-container-set-right-title">
                      li_a
                    </div>
                    <div>
                      <input
                        className="setting-input"
                        value={li_a}
                        onChange={(e) => setLi_a(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="settings-container-set-right-title">
                      li_at
                    </div>
                    <div>
                      <input
                        className="setting-input"
                        value={li_at}
                        onChange={(e) => setLi_at(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <div className="settings-container-set-right-item">
                  <div>
                    <div className="settings-container-set-right-title">
                      li_ep_auth_context
                    </div>
                    <div>
                      <input
                        className="setting-input"
                        value={li_ep_auth_context}
                        onChange={(e) => setLi_ep_auth_context(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="settings-container-set-right-title">
                      bscookie
                    </div>
                    <div>
                      <input
                        className="setting-input"
                        value={bscookie}
                        onChange={(e) => setBscookie(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="settings-container-set-left">
                <img src={dp} height={120} />
                <div
                  className="home-body-container-empty-btn-color"
                  onClick={() => saveDetails()}
                >
                  Save
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
