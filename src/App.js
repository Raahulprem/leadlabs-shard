import { useEffect } from "react";
import CustomRoutes from "./router";
import { baseAppURL } from "./lib/constant";
import ShardService from "./sevice/shard";

function App() {
  useEffect(() => {
    (async () => {
      console.log(
        window.location.href !== baseAppURL,
        window.location.href,
        baseAppURL
      );
      if (window.location.href !== baseAppURL) {
        const userResponse = await ShardService.getUserDetails(1);
        if (userResponse.status === 200) {
          console.log(userResponse.data);
          localStorage.setItem("userId", userResponse.data.data.user.id);
          localStorage.setItem(
            "firstName",
            userResponse.data.data.user.firstName
          );
          localStorage.setItem(
            "lastName",
            userResponse.data.data.user.lastName
          );
          localStorage.setItem("li_a", userResponse.data.data.user.li_a);
          localStorage.setItem("li_at", userResponse.data.data.user.li_at);
          localStorage.setItem(
            "li_ep_auth_context",
            userResponse.data.data.user.li_ep_auth_context
          );
          localStorage.setItem(
            "bscookie",
            userResponse.data.data.user.bscookie
          );
        } else {
          window.location.href = baseAppURL;
        }
      }
    })();
  }, []);
  return (
    <div style={{ width: "100%", margin: "0px" }}>
      <CustomRoutes />
    </div>
  );
}

export default App;
