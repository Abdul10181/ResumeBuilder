import commonAPI from "./commonAPI.JS";
import { serviceURL } from "./servicesAPIs";

export const addResumeAPI = async(ResumeData)=>{
    return await commonAPI('POST',`${serviceURL}/resume`,ResumeData)
}

export const addHistoryAPI = async(ResumeData)=>{
    return await commonAPI('POST',`${serviceURL}/history`,ResumeData)
}

export const getHistoryAPI = async()=>{
    return await commonAPI('GET',`${serviceURL}/history`,{})
}

export const deleteHistoryAPI = async(id)=>{
    return await commonAPI('DELETE',`${serviceURL}/history/${id}`,{})
}

export const getResumeHistoryAPI = async(id)=>{
    return await commonAPI('GET',`${serviceURL}/history/${id}`,{})
}

export const editResumeHistoryAPI = async (id, editData) => {
  return await commonAPI('PUT', `${serviceURL}/history/${id}`, editData);
};
