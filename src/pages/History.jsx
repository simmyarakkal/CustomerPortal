import React, { useEffect, useState } from 'react'
import Header from '../components/Header'
    import Footer from '../components/Footer'
import Edit from '../components/Edit'
    import { deleteCustDataAPI } from '../services/allAPI'
   
    import {  getAllCustDataAPI } from '../services/allAPI';
    import { MdDelete } from "react-icons/md";
  
     import Swal from 'sweetalert2'
function History() {
 
  const[allData,setAllData]=useState([])
  
  const getAllCustData=async ()=>{
  try{
    const result= await getAllCustDataAPI()
   setAllData(result.data)
console.log(result);

  }
  catch(error)
  {
     Swal.fire({
             title: error,
             icon: "info",
             draggable: true
           });
  }
}
// const editCustData=async (id) =>
// {
// try{
//   const result= await editCustDataAPI(id)
//   if(result.status=200)

//     {
//   getAllResume()
//     }
// }
// catch(error)
//   {
//      Swal.fire({
//              title: error,
//              icon: "info",
//              draggable: true
//            });
//   }
// }
const confrimDelete= (id)=>
{
  Swal.fire({
  title: "Do you want to delete?",
//  showDenyButton: true,
  showCancelButton: true,
  confirmButtonText: "OK",
 // denyButtonText: `Don't save`
}).then((result) => {
  if (result.isConfirmed) {
  //  Swal.fire("Saved!", "", "success");
  deleteCustData(id)
  } 
  // else if (result.isDenied) {
  //   Swal.fire("Changes are not saved", "", "info");
  // }
});
}

const deleteCustData=async (id) =>
{
try{
 
  const result= await deleteCustDataAPI(id)
  if(result.status=200)

    {
  getAllCustData()
    }
  
}
catch(error)
  {
     Swal.fire({
             title: error,
             icon: "info",
             draggable: true
           });
  }
}
useEffect(()=>
 { getAllCustData()
 },[]

)

  return (
    <div>
    <div> 
            < Header/>
            <div>
      <div className='container' >
        <div className='row mt-5' >
          {
allData?.length>0?
allData.map((custData,index)=>(
        <div className='col-4' key={index} >
   <div className="card" style={{width: "18rem"}}>
    <div className="card-header d-flex justify-content-between">
      <Edit custDataId={custData?.id} setAllData={setAllData} />
       
      <h4>
 
      {custData?.name}
      </h4>
      <span onClick={()=>confrimDelete(custData?.id)} className='fs-5 text-danger btn d-flex justify-content-center align-items-center' > 
       <MdDelete />
      </span>
      </div>
  <div className="card-body">
    <h5 className="card-title"  >Address : {custData?.address}</h5>
   <h5 className="card-title">Phone    : {custData?.phone}</h5>
   <h5 className="card-title">email    : {custData?.email}</h5>

  </div>
</div>
          </div>
)

)
    :
          <p>No data found</p>
          }

        </div>
      </div>
   
    </div>

    < Footer/>
        </div></div>
  )
}

export default History