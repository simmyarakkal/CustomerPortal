import React, { useState } from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Swal from 'sweetalert2'
import { addCustDataAPI } from '../services/allAPI';
import TextField from '@mui/material/TextField';
function REgisteration() {

  const steps = ['Personal Details', 'Professional Details'];
  const [activeStep, setActiveStep] = React.useState(0);
  const [skipped, setSkipped] = React.useState(new Set());
const [isButtonDisabled, setIsButtonDisabled] = useState(false);
  const isStepOptional = (step) => {
    return step === 1;
  };

  const isStepSkipped = (step) => {
    return skipped.has(step);
  };

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) {
      // You probably want to guard against something like this,
      // it should never occur unless someone's actively trying to break something.
      throw new Error("You can't skip a step that isn't optional.");
    }

    setActiveStep((prevActiveStep) => prevActiveStep + 1);
    setSkipped((prevSkipped) => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => {
    setActiveStep(0);
  };

  ////////////////////////////

  const [customerData, setCustomerData] = React.useState
    ({

      name: "",
      address: "",
      email: "",
      phone: "",
      job: "",
      designation: "",
      company: "",
      income: "",
      cmpaddress: ""

    })
  const [isAdded, setIsAdded] = useState(false)
  const [custDataId, setCustDataId] = useState("")

  const handleSubmit = async () => {

    const { name, address, email, phone, job, designation, company, income, cmpaddress } = customerData


    if (!name || !address || !email || !phone || !phone || !job || !designation || !income || !cmpaddress) {
      //   alert('Fiil data correctly')
      Swal.fire({
        title: "Fiil data correctly",
        icon: "info",
        draggable: true
      });
    }
    else {
      // alert('Ready');
      try {
        const result = await addCustDataAPI(customerData)
        console.log(result);
        if (result.status == 201) {
          setCustDataId(result.data.id)
          Swal.fire({
            title: "Customer Data Added Successfully!",
            icon: "success",
            draggable: true
          });
          //alert('Added sucessfully');
          setIsAdded(true);
          setIsButtonDisabled(true)
        }
        else {
          Swal.fire({
            title: "Something  went wrong",
            icon: "info",
            draggable: true
          });
          //   alert('Something  went wrong ');
        }
      }
      catch (error) {
        console.log(error);
      }
    }
  };


   const renderStepArrayContent=(activeStep)=>
  {
switch(activeStep)
{
  case 0:return (
    <div> 
      <h1>Personal Details</h1>
      <div className='d-flex row p-3 gap-2' >
<TextField id="standard-basic" label="Full Name" value={customerData.name} onChange={(e)=>setCustomerData( {...customerData,
name:e.target.value})} variant="standard" />
<TextField id="standard-address" label="Address"  multiline rows={5} value={customerData.address} onChange={(e)=>setCustomerData( {...customerData,
address:e.target.value})} variant="standard" />
<TextField id="standard-email" label="email"  value={customerData.email} onChange={(e)=>setCustomerData( {...customerData,
email:e.target.value})} variant="standard" />
<TextField id="standard-phone" label="Phone"  value={customerData.phone} onChange={(e)=>setCustomerData( {...customerData,
phone:e.target.value})} variant="standard" />
      </div>
    </div>
  )
  case 1:return (
    <div> 
      <h1>Professional Details</h1> 
      <div className='d-flex row p-3 gap-2' >
<TextField id="standard-job" label="Job" value={customerData.job} onChange={(e)=>setCustomerData( {...customerData,
job:e.target.value})} variant="standard" />
<TextField id="standard-designation" label="Designation" rows={5} value={customerData.designation} onChange={(e)=>setCustomerData( {...customerData,
designation:e.target.value})} variant="standard" />
<TextField id="standard-company" label="Company"  value={customerData.company} onChange={(e)=>setCustomerData( {...customerData,
company:e.target.value})} variant="standard" />
<TextField id="standard-income" label="Anuval Income"  value={customerData.income} onChange={(e)=>setCustomerData( {...customerData,
income:e.target.value})} variant="standard" />
<TextField id="standard-cmpaddress" multiline label="Company Address" rows={5} value={customerData.cmpaddress} onChange={(e)=>setCustomerData( {...customerData,
cmpaddress:e.target.value})} variant="standard" />
      </div>
    </div>
  )
}
  }
  return (

    <div>



      <Box sx={{ marginLeft: "200px",marginRight: "200px" ,marginTop: "10px"  }}>
        <Stepper activeStep={activeStep}>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepOptional(index)) {
              labelProps.optional = (
                <Typography variant="caption">Optional</Typography>
              );
            }
            if (isStepSkipped(index)) {
              stepProps.completed = false;
            }
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>
        {activeStep === steps.length ? (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              All steps completed - you&apos;re finished
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Box sx={{ flex: '1 1 auto' }} />
              <Button onClick={handleReset}>Reset</Button>
              <Button onClick={handleSubmit} disabled={isButtonDisabled}>Submit</Button>
            </Box>
          </React.Fragment>
        ) : (
          <React.Fragment>
            <Typography sx={{ mt: 2, mb: 1 }}>
              {/* Step {activeStep + 1} */}
 {renderStepArrayContent(activeStep)}

            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
              <Button
                color="inherit"
                disabled={activeStep === 0}
                onClick={handleBack}
                sx={{ mr: 1 }}
              >
                Back
              </Button>
              <Box sx={{ flex: '1 1 auto' }} />
              {isStepOptional(activeStep) && (
                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                  Skip
                </Button>
              )}
              <Button onClick={handleNext}>
                {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
              </Button>
            </Box>
          </React.Fragment>
        )}
      </Box>

</div>



    
  )
}

export default REgisteration