import axios from "axios";
const { baseNimbusURL } = require("../lib/constant");

const Service = axios.create({
  baseURL: baseNimbusURL,
  // headers: {
  //   abc: "123",
  // },
  validateStatus: function (status) {
    return true; // Resolve for all status codes
  },
});

export default Service;
