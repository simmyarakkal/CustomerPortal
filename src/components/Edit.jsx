import React, { useState } from 'react'
 import { updateCustDataAPI,getCustDataAPI ,getAllCustDataAPI} from '../services/allAPI';
import { useNavigate } from 'react-router-dom';
  import { FaEdit } from "react-icons/fa";
  import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
 import Swal from 'sweetalert2'
const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '100%',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: "auto",
  maxHeight: "90vh"
};
function Edit({custDataId,setAllData}) {
  const [editData,setEditData]=useState({})
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {setOpen(true);
    getCustData();
  }
  const handleClose = () => setOpen(false);

 
  const getCustData= async ()=>
  {
    try{
        console.log(custDataId );
const result  = await  getCustDataAPI(custDataId)
setEditData(result.data)

    }
    catch(error)
    {
      console.log(error);
      
    }
  }
  
  const updateCustData= async() => {
      
      // const{name,jobTitle,location,email,phone}=editData.professionalData
      // const {jobRole,company,jobLocation,duration}=editData.experiance
    
      // if(!name|| !jobTitle || !location || !email || !phone || !jobRole || !company || !jobLocation || !duration)
      // {
      //   alert('Fiil data correctly')
     
      // }
      // else{
        // alert('Ready');
        try{
  const result=await updateCustDataAPI(custDataId,editData)
      console.log(result);
      if(result.status==200)
      {
       // setResumeId(result.data.id)
      // setAllData(result.data)
        //let navigate = useNavigate(); 
  
   // let path = `/history`; 
    //navigate(path);
     
       handleClose()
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
         // setIsAdded(true);
      }
      else
      {
       // alert('Something  went wrong ');
       Swal.fire({
         title: "Something went wrong",
         icon: "info",
         draggable: true
       });
      }
        }
        catch(error)
        {
          console.log(error);
        }
     // }
    };
     const handleReset = () => {
   handleClose()
  };
  return (
    <div>
      {/* <span  onClick={()=>updateCustData(custData?.id)} className='fs-5 text-danger btn d-flex justify-content-center align-items-center' >   <FaEdit />
        </span> */}
  <button onClick={handleOpen} className='  fs-5 text-info btn d-flex justify-content-center align-items-center'   > <FaEdit /> </button>
          <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        {/* <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Text in a modal
          </Typography>
          <Typography id="modal-modal-description" sx={{ mt: 2 }}>
            Duis mollis, est non commodo luctus, nisi erat porttitor ligula.
          </Typography>
        </Box> */}
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Data
          </Typography>

          <div>
        
        
 
      <div> 
            <h1>Personal Details</h1>
            <div className='d-flex row p-3 gap-2' >
      Full Name<TextField id="standard-basic" label="" value={editData?.name}  onChange={(e)=>setEditData({...editData, name:e.target.value})} variant="standard" />
      Address<TextField id="standard-address" label=""  multiline rows={5} value={editData?.address} onChange={(e)=>setEditData({...editData,
      address:e.target.value})} variant="standard" />
     email <TextField id="standard-email" label=""  value={editData?.email} onChange={(e)=>setEditData({...editData,
      email:e.target.value})} variant="standard" />
     phone <TextField id="standard-phone" label=""  value={editData?.phone} onChange={(e)=>setEditData({...editData,
      phone:e.target.value})} variant="standard" />
            </div>
             
                  <h1>Professional Details</h1> 
                  <div className='d-flex row p-3 gap-2' >
           Job <TextField id="standard-job" label="" value={editData?.job} onChange={(e)=>setEditData({...editData,
            job:e.target.value})} variant="standard" />
           Designation <TextField id="standard-designation" label="" rows={5} value={editData?.designation} onChange={(e)=>setEditData({...editData,
            designation:e.target.value})} variant="standard" />
            Company<TextField id="standard-company" label=""  value={editData?.company} onChange={(e)=>setEditData({...editData,
            company:e.target.value})} variant="standard" />
           Income <TextField id="standard-income" label=""  value={editData?.income} onChange={(e)=>setEditData({...editData,
            income:e.target.value})} variant="standard" />
            Company Address<TextField id="standard-cmpaddress" multiline label="" rows={5} value={editData?.cmpaddress} onChange={(e)=>setEditData({...editData,
            cmpaddress:e.target.value})} variant="standard" />
                  </div>
                </div>
          

           
            <div className='d-flex justify-content-end gap-3' >
              <button className='btn btn-warning' onClick={handleReset}> Close</button>
              <button className='btn btn-primary' type='button' onClick={updateCustData} > Update</button>
            </div>
          </div>
        </Box>
      </Modal>
      </div>
  )
}

export default Edit