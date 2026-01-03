import React, { useEffect, useState } from "react";
import AppHeader from "../../compnent/General/app-header";
import { useParams } from "react-router-dom";
import ShardService from "../../sevice/shard";
import "./index.css";

const List = () => {
  const { id } = useParams();
  const [data, setData] = useState();
  useEffect(() => {
    (async () => {
      const response = await ShardService.getList(id);
      if (response.status === 200) {
        console.log(response.data);
        setData(response.data.data.list);
      }
    })();
  }, []);
  return (
    <div>
      <AppHeader />
      <div className="home-body-container">
        <div
          className="home-body-container-constraint"
          style={{ flexDirection: "column", gap: "32px" }}
        >
          <div className="list-header-container">
            <div className="list-header">{data?.name || ""}</div>
            <div className="list-export-csv" onClick={() => {}}>
              Export CSV
            </div>
          </div>
          <div className="list-container">
            <table>
              <thead>
                <tr>
                  <th>First Name</th>
                  <th>Region</th>
                  <th>Current Company</th>
                  <th>Connection Level</th>
                  <th>Summary</th>
                </tr>
              </thead>
              <tbody>
                {data?.list?.map((item) => {
                  return (
                    <tr>
                      <td>
                        <a href={item?.profileUrl || ""} target="blank">
                          {item?.firstName ?? ""}
                        </a>{" "}
                      </td>
                      <td>{item?.geoRegion || ""}</td>
                      <td>{item?.currentPositions[0]?.companyName || ""}</td>
                      <td>{item?.degree || ""}</td>
                      <td>{item?.summary || ""}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default List;
