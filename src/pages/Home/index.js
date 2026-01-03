import React, { useEffect, useState } from "react";
import "./index.css";
import AppHeader from "../../compnent/General/app-header";
import { EmptyListIcon, OpenIcon } from "../../lib/icons";
import ShardService from "../../sevice/shard";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [listItems, setListItems] = useState([]);
  const navigate = useNavigate();
  useEffect(() => {
    (async () => {
      const listResponse = await ShardService.getAllList(1);
      if (listResponse.status === 200) {
        console.log(listResponse.data);
        setListItems(listResponse.data.data.list);
      }
    })();
  }, []);
  return (
    <div>
      <AppHeader />

      <div className="home-body-container">
        <div className="home-body-container-constraint">
          {listItems.length > 0 ? (
            <div style={{ width: "100%" }}>
              <div className="home-body-container-title">Your Lists</div>
              {listItems.map((item, index) => {
                return (
                  <div className="home-body-container-item">
                    <div className="home-body-container-item-txt">
                      {`${item?.name || "Untitled List"}-${item.createdAt}`}
                    </div>
                    <div
                      className="home-body-container-item-icon"
                      onClick={() => {
                        navigate(`/list/${item.id}`);
                      }}
                    >
                      <OpenIcon />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="home-body-container-empty">
              <div className="home-body-container-empty-icon">
                <EmptyListIcon />
              </div>
              <div className="home-body-container-empty-txt">No List yet</div>
              <div className="home-body-container-empty-sub">
                Install our extension and create your lists. fill in the cookie
                or proceed with manual scraping.
              </div>
              <div className="home-body-container-empty-btns">
                <div className="home-body-container-empty-btn-color">
                  Get extension
                </div>
                <div className="home-body-container-empty-btn-outline">
                  Fill profile
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
