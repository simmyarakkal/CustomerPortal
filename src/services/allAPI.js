 
import commonAPI from "./commonAPI"
import { serverUrl } from "./serverUrl"
//add
 
export const addCustDataAPI= async (reqBody)=>{
  return await  commonAPI("POST",`${serverUrl}/all-custData`,reqBody)
}

export const getAllCustDataAPI= async ( )=>{
  return await  commonAPI("GET",`${serverUrl}/all-custData`)
}
//delte
export const deleteCustDataAPI= async (id)=>{
  return await  commonAPI("DELETE",`${serverUrl}/all-custData/${id}`) 
}
//get
export const getCustDataAPI= async (id)=>{
  return await  commonAPI("GET",`${serverUrl}/all-custData/${id}`) //path parameter
}
//update
export const updateCustDataAPI=async (id,reqBody)=>
{
   return await  commonAPI("PUT",`${serverUrl}/all-custData/${id}`,reqBody) 
}