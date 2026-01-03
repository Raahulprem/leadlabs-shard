import React, { useEffect, useState } from "react";
import "./index.css";
import { useLocation, useNavigate } from "react-router-dom";
import AppHeader from "../../compnent/General/app-header";
import ShardService from "../../sevice/shard";

const CreateList = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const [scrapeUrl, setScrapeUrl] = useState("");
  const [count, setCount] = useState(200);
  const [start, setStart] = useState(0);
  const [listName, setListName] = useState("");

  // Accessing a specific query parameter
  const li_url = queryParams.get("li_url");
  useEffect(() => {
    if (li_url) setScrapeUrl(li_url);
  }, []);

  const saveDetails = async () => {
    console.log(scrapeUrl);
    console.log(scrapeUrl.split("?")[1]);
    const response = await ShardService.createList(
      1,
      scrapeUrl.split("?")[1],
      count,
      listName,
      start
    );
    console.log(response.status === 200, response.status);
    if (response.status === 200) {
      console.log(response.data.data.list.id);
      navigate(`/list/${response.data.data.list.id}`);
    }
  };

  return (
    <div>
      <AppHeader />
      <div className="home-body-container">
        <div
          className="home-body-container-constraint"
          style={{ flexDirection: "column" }}
        >
          <div
            className="create-list-header-container"
            style={{ marginBottom: "24px" }}
          >
            <div className="create-list-header">Create List</div>
            <div
              className="home-body-container-empty-btn-color"
              onClick={() => saveDetails()}
            >
              Save
            </div>
          </div>
          <div className="settings-container">
            <div className="settings-container-set">
              <div className="settings-container-set-right">
                <div className="settings-container-set-right-item">
                  <div>
                    <div className="settings-container-set-right-title">
                      Linkedin URL
                    </div>
                    <div>
                      <input
                        className="setting-input"
                        style={{ width: "700px" }}
                        value={scrapeUrl}
                        onChange={(e) => setScrapeUrl(e.target.value)}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="settings-container-set-right-title">
                      Start page from
                    </div>
                    <div>
                      <input
                        className="setting-input"
                        style={{ width: "200px" }}
                        value={start}
                        onChange={(e) => setStart(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
                <div className="settings-container-set-right-item">
                  <div>
                    <div className="settings-container-set-right-title">
                      List Name
                    </div>
                    <div>
                      <input
                        className="setting-input"
                        value={listName}
                        onChange={(e) => setListName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="settings-container-set-right-title">
                      Count
                    </div>
                    <div>
                      <input
                        className="setting-input"
                        value={count}
                        onChange={(e) => setCount(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateList;
