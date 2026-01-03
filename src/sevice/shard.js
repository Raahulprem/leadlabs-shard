import Service from "./index";

const ShardService = {
  getUserDetails: (user_id) =>
    Service.get(`/shard/get-user-details?user_id=${user_id || 1}`),
  getAllList: (user_id) =>
    Service.get(`/shard/get-all-list?user_id=${user_id || 1}`),

  getList: (id) => Service.get(`/shard/get-list?id=${id || 1}`),
  createList: (user_id, li_param, count, name, start) =>
    Service.get(
      `/shard/get-linkedin-sales-search?user_id=${
        user_id || 1
      }&li_param=${li_param}&count=${count}&name=${name}&start=${start}`
    ),

  addCookie: (user_id, li_a, li_at, li_ep_auth_context, bscookie) =>
    Service.post(
      `/shard/add-linkedin-cookie?user_id=${user_id || 1}&li_a=${
        li_a || 1
      }&li_at=${li_at || 1}&li_ep_auth_context=${
        li_ep_auth_context || 1
      }&bscookie=${bscookie || 1}`
    ),
};

export default ShardService;
