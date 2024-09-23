import { apiClient, apiClientUpload } from "./api";
import {
  LOGIN, REGISTER, BASE_URL, POST_METHOD, IMAGEUPLOAD, UPDATE_PROFESSIONAL_DETAILS, GET_CLIENT,
  GET_METHOD, GET_GROUP_LIST, GET_PROFILE, GET_CLIENT_DETAILS, GET_RATES, CREATE_OR_UPDATE_CLIENT,
  GET_TRANNING_SESSION, CREATE_UPDATE_RATE, UPDATE_PROILE, DELETE_RATES, DELETE, DASHBOARD_DATA, PUTMETHOD,
  UPDATE_GROUP, DELETE_GROUP, CREATE_GROUP, CREATE_UPDATE_TRANNING_SESSION,
  CONTECT_US,
  CLIENT_IMAGE,
  GET_CLIENT_IMAGE,
  DELETE_CLIENT_IMAGE,
  GET_CLIENT_TRAINING_SESSION,
  GET_CLIENT_METRICS,
  PAYMENTS,
  GRAPH_DATA,
  FAQS,
  PAGES
} from "./url";


export const imageUpload = (payload) => {
  console.log("imageUpload--->", payload,)
  return apiClientUpload({
    baseURL: BASE_URL,
    method: POST_METHOD,
    url: IMAGEUPLOAD,
    data: payload,
  });
};

export const createCategeory = (payload) => {
  console.log("login_payload--->", payload,)
  return apiClientUpload({
    baseURL: BASE_URL,
    method: POST_METHOD,
    url: CAT_CREATE,
    data: payload,
  });
};

export const register = (payload) => {
  console.log("register--->", payload,)
  return apiClient({
    baseURL: BASE_URL,
    method: POST_METHOD,
    url: REGISTER,
    data: payload,
  });
};

export const login = (payload) => {
  console.log("login_payload--->", payload,)
  return apiClient({
    baseURL: BASE_URL,
    method: POST_METHOD,
    url: LOGIN,
    data: payload,
  });
};

export const update_professional_details = (payload, id) => {
  // console.log("update-professional-details--->", payload,)
  return apiClient({
    baseURL: BASE_URL,
    method: POST_METHOD,
    url: `${UPDATE_PROFESSIONAL_DETAILS}?id=${id}`,
    data: payload,
  });
};

export const getClinent = (payload, sort) => {
  console.log("getClinent--->======>>>>>>>>>>>",sort)
  return apiClient({
    baseURL: BASE_URL,
    method: GET_METHOD,
    url: `${GET_CLIENT}?isArchive=${payload}${sort ? sort : ""}`,
    // data: payload,
  });
};

export const getGroupList = (payload, search) => {


  console.log("GET_GROUP_LIST->", payload,)
  return apiClient({
    baseURL: BASE_URL,
    method: GET_METHOD,
    url: `${GET_GROUP_LIST}?coachId=${payload ? payload :""}${search ? search : ""}`,
    // data: payload,
  });
};


export const getProfile = () => {
  console.log("getProfile->")
  return apiClient({
    baseURL: BASE_URL,
    method: GET_METHOD,
    url: `${GET_PROFILE}`,
    // data: payload,
  });
};
export const getClientDetails = (id) => {
  console.log("getClientDetails->", id)
  return apiClient({
    baseURL: BASE_URL,
    method: GET_METHOD,
    url: `${GET_CLIENT_DETAILS}?id=${id}`,
    // data: payload,
  });
};
export const getRates = (id) => {
  console.log("getRates-====???>", id)
  return apiClient({
    baseURL: BASE_URL,
    method: GET_METHOD,
    url: `${GET_RATES}?coachId=${id}`,
    // data: payload,
  });
};



export const createOrUpdateClient = (payload, id) => {
  const url = id ? `${CREATE_OR_UPDATE_CLIENT}?id=${id}` : CREATE_OR_UPDATE_CLIENT
  console.log("createOrUpdateClient-====>>>>>>>>", id, payload)
  return apiClient({
    baseURL: BASE_URL,
    method: POST_METHOD,
    url: url,
    data: payload,
  });
};

export const getTranningSession = (payload,) => {
  console.log("getTranningSession--->", payload,)
  return apiClient({
    baseURL: BASE_URL,
    method: GET_METHOD,
    url: `${GET_TRANNING_SESSION}?${payload}`,
    // data: payload,
  });
};

export const createAndUpdateRate = (payload, id) => {
  console.log("createAndUpdateRate--->", payload, id)
  return apiClient({
    baseURL: BASE_URL,
    method: POST_METHOD,
    url: `${CREATE_UPDATE_RATE}?${id}`,
    data: payload,
  });
};

export const updateProfile = (payload) => {
  console.log("updateProfile--->>>>>", payload)
  return apiClient({
    baseURL: BASE_URL,
    method: POST_METHOD,
    url: `${UPDATE_PROILE}`,
    data: payload,
  });
};

export const deleteRate = (payload) => {
  console.log("deleteRate--->>>>>", payload)
  return apiClient({
    baseURL: BASE_URL,
    method: DELETE,
    url: `${DELETE_RATES}?id=${payload}`,
    // data: payload,
  });
};

export const DashboardData = (payload) => {
  console.log("DashboardData--->>>>>", payload)
  return apiClient({
    baseURL: BASE_URL,
    method: GET_METHOD,
    url: `${DASHBOARD_DATA}${payload}`,
  });
};

export const getGraphDatas = (payload) => {
  console.log("getGraphDatas--->>>>>", payload)
  return apiClient({
    baseURL: BASE_URL,
    method: GET_METHOD,
    url: `${GRAPH_DATA}${payload}`,
  });
};

export const updateGroup = (payload, id) => {
  console.log("DashboardData--->>>>>", payload)
  return apiClient({
    baseURL: BASE_URL,
    method: PUTMETHOD,
    url: `${UPDATE_GROUP}?id=${id}`,
    data: payload,
  });
};
export const createGroup = (payload) => {
  console.log("createGroup--->>>>>", payload)
  return apiClient({
    baseURL: BASE_URL,
    method: POST_METHOD,
    url: CREATE_GROUP,
    data: payload,
  });
};


export const deleteGroup = (id) => {
  console.log("DashboardData--->>>>>", id)
  return apiClient({
    baseURL: BASE_URL,
    method: DELETE,
    url: `${DELETE_GROUP}?id=${id}`
  });
};

export const addCard = (payload) => {
  console.log("addCard--->>>>>", payload)
  return apiClient({
    baseURL: BASE_URL,
    method: POST_METHOD,
    url: `rates/addCardDb`,
    data: payload,
  });
};

export const DeleteCard = (id) => {
  console.log("DeleteCard--->>>>>", id)
  return apiClient({
    baseURL: BASE_URL,
    method: DELETE,
    url: `rates/DeletecardDb?id=${id}`
  });
};

export const deleteClient = (id) => {
  console.log("deleteClient--->>>>>", id)
  return apiClient({
    baseURL: BASE_URL,
    method: DELETE,
    url: `rates/delete-client?id=${id}`
  });
};

export const createUpdateTrainingSession = (payload, id) => {
  const url = id ? `${CREATE_UPDATE_TRANNING_SESSION}?id=${id}`:CREATE_UPDATE_TRANNING_SESSION;
  console.log("createUpdateTrainingSession>>>>>", payload , id)
  return apiClient({
    baseURL: BASE_URL,
    method: id ? PUTMETHOD : POST_METHOD,
    url: url,
    data: payload
  });
};

export const contectUs =(payload)=>{
  console.log(payload ,'=====>>>>>>>>>contectUs')
  return apiClient({
    baseURL: BASE_URL,
    method:  POST_METHOD,
    url: CONTECT_US,
    data: payload
  });
}

export const addClientImage =(payload)=>{
  console.log(payload ,'=====>>>>>>>>>addClientImage')
  return apiClient({
    baseURL: BASE_URL,
    method:  POST_METHOD,
    url: CLIENT_IMAGE,
    data: payload
  });
}

export const getClientImage =(id)=>{
  console.log(id ,'=====>>>>>>>>>getClientImage')
  return apiClient({
    baseURL: BASE_URL,
    method:  GET_METHOD,
    url: `${GET_CLIENT_IMAGE}${id}`,
    // data: payload
  });
}


export const getClientMetric =(id)=>{
  console.log(id ,'=====>>>>>>>>>getClientMetric')
  return apiClient({
    baseURL: BASE_URL,
    method:  GET_METHOD,
    url: `${GET_CLIENT_METRICS}${id}`,
    // data: payload
  });
}

export const deleteClientImage =(id)=>{
  console.log(id ,'=====>>>>>>>>>deleteClientImage')
  return apiClient({
    baseURL: BASE_URL,
    method:  DELETE,
    url: `${DELETE_CLIENT_IMAGE}${id}`,
    // data: payload
  });
}

export const getClientTrainingSession =(id)=>{
  console.log(id ,'=====>>>>>>>>>getClientTrainingSession')
  return apiClient({
    baseURL: BASE_URL,
    method:  GET_METHOD,
    url: `${GET_CLIENT_TRAINING_SESSION}${id}`,
    // data: payload
  });
}

export const payments =(payload)=>{
  console.log(payload ,'=====>>>>>>>>>payments')
  return apiClient({
    baseURL: BASE_URL,
    method:  POST_METHOD,
    url: `${PAYMENTS}`,
    data: payload
  });
}

export const getClientPayments =(id)=>{
  console.log(id ,'=====>>>>>>>>>getClientPayments')
  return apiClient({
    baseURL: BASE_URL,
    method:  GET_METHOD,
    url: `${PAYMENTS}${id}`,
    // data: payload
  });
}

export const getFaqsData =(id)=>{
  console.log(id ,'=====>>>>>>>>>getFaqs')
  return apiClient({
    baseURL: BASE_URL,
    method:  GET_METHOD,
    url: `${FAQS}`,
    // data: payload
  });
}

export const getContents =(id)=>{
  console.log(id ,'=====>>>>>>>>>getContents')
  return apiClient({
    baseURL: BASE_URL,
    method:  GET_METHOD,
    url: `${PAGES}`,
    // data: payload
  });
}









