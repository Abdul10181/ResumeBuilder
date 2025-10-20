import React, { useState } from "react";
import Box from "@mui/material/Box";
import Stepper from "@mui/material/Stepper";
import Step from "@mui/material/Step";
import StepLabel from "@mui/material/StepLabel";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import { addResumeAPI } from "../services/allAPIs";
import Swal from "sweetalert2";
import { MdDeleteForever } from "react-icons/md";

const steps = [
  "Basic Information",
  "Contact Details",
  "Education details",
  "Work Experience",
  "Skills",
  "Review & Submit",
];

function Steps({ ResumeData, setResumeData, setisFinished }) {
  const { personalDeatails, educationDetails, workExperience, skills, summary } = ResumeData;

  const [userSkills, setUserSkills] = useState("");
  const suggestion = ['React', 'Angular', 'MongoDB', 'Node', 'Express'];

  const addSkill = (skill) => {
    if (ResumeData.skills.includes(skill)) {
      alert('Skill already added');
    } else {
      setResumeData(data => ({ ...data, skills: [...data.skills, skill] }));
    }
  }

  const deleteskill = (dskill) => {
    const updatedSkills = ResumeData.skills.filter(skill => skill !== dskill);
    setResumeData(data => ({ ...data, skills: updatedSkills }));
  };

  const [activeStep, setActiveStep] = useState(0);
  const [skipped, setSkipped] = useState(new Set());

  const isStepOptional = (step) => step === 1;
  const isStepSkipped = (step) => skipped.has(step);

  const handleNext = () => {
    let newSkipped = skipped;
    if (isStepSkipped(activeStep)) {
      newSkipped = new Set(newSkipped.values());
      newSkipped.delete(activeStep);
    }
    setActiveStep(prev => prev + 1);
    setSkipped(newSkipped);
  };

  const handleBack = () => setActiveStep(prev => prev - 1);

  const handleSkip = () => {
    if (!isStepOptional(activeStep)) throw new Error("Can't skip non-optional step");
    setActiveStep(prev => prev + 1);
    setSkipped(prevSkipped => {
      const newSkipped = new Set(prevSkipped.values());
      newSkipped.add(activeStep);
      return newSkipped;
    });
  };

  const handleReset = () => setActiveStep(0);

  const handleAddResume = async () => {
    try {
      await addResumeAPI(ResumeData);
      Swal.fire({
        title: "Good job!",
        text: "You Successfully Created Your Resume!",
        icon: "success"
      });
      setisFinished(true);
    } catch (err) {
      Swal.fire({
        title: "Error!",
        text: "Error Message: " + err,
        icon: "error"
      });
    }
  }

  const renderStepContent = (step) => {
    switch (step) {
      case 0:
        return (
          <>
            <Typography variant="h6" gutterBottom>Personal Details</Typography>
            <Grid container spacing={2}>
              <Grid column={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Full Name"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, personalDeatails: { ...ResumeData.personalDeatails, fullname: e.target.value } })}
                  value={personalDeatails.fullname}
                />
              </Grid>
              <Grid column={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Job Title"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, personalDeatails: { ...ResumeData.personalDeatails, jobTitle: e.target.value } })}
                  value={personalDeatails.jobTitle}
                />
              </Grid>
              <Grid column={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Location"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, personalDeatails: { ...ResumeData.personalDeatails, location: e.target.value } })}
                  value={personalDeatails.location}
                />
              </Grid>
            </Grid>
          </>
        );

      case 1:
        return (
          <>
            <Typography variant="h6" gutterBottom>Contact Details</Typography>
            <Grid container spacing={2}>
              <Grid column={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Email"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, personalDeatails: { ...ResumeData.personalDeatails, email: e.target.value } })}
                  value={personalDeatails.email}
                />
              </Grid>
              <Grid column={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Phone Number"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, personalDeatails: { ...ResumeData.personalDeatails, phoneNumber: e.target.value } })}
                  value={personalDeatails.phoneNumber}
                />
              </Grid>
              <Grid column={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Github Profile Link"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, personalDeatails: { ...ResumeData.personalDeatails, github: e.target.value } })}
                  value={personalDeatails.github}
                />
              </Grid>
              <Grid column={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="LinkedIn Profile Link"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, personalDeatails: { ...ResumeData.personalDeatails, linkedIn: e.target.value } })}
                  value={personalDeatails.linkedIn}
                />
              </Grid>
              <Grid column={{ xs: 12 }}>
                <TextField
                  fullWidth
                  label="Portfolio Link"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, personalDeatails: { ...ResumeData.personalDeatails, portfolio: e.target.value } })}
                  value={personalDeatails.portfolio}
                />
              </Grid>
            </Grid>
          </>
        );

      case 2:
        return (
          <>
            <Typography variant="h6" gutterBottom>Education Details</Typography>
            <Grid container spacing={2}>
              <Grid column={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Course Name"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, educationDetails: { ...ResumeData.educationDetails, course: e.target.value } })}
                  value={educationDetails.course}
                />
              </Grid>
              <Grid column={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="College Name"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, educationDetails: { ...ResumeData.educationDetails, college: e.target.value } })}
                  value={educationDetails.college}
                />
              </Grid>
              <Grid column={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="University Name"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, educationDetails: { ...ResumeData.educationDetails, university: e.target.value } })}
                  value={educationDetails.university}
                />
              </Grid>
              <Grid column={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Year of Passout"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, educationDetails: { ...ResumeData.educationDetails, passout: e.target.value } })}
                  value={educationDetails.passout}
                />
              </Grid>
            </Grid>
          </>
        );

      case 3:
        return (
          <>
            <Typography variant="h6" gutterBottom>Work Experience</Typography>
            <Grid container spacing={2}>
              <Grid column={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Job or Internship"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, workExperience: { ...ResumeData.workExperience, jobTitle: e.target.value } })}
                  value={workExperience.jobTitle}
                />
              </Grid>
              <Grid column={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Company Name"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, workExperience: { ...ResumeData.workExperience, company: e.target.value } })}
                  value={workExperience.company}
                />
              </Grid>
              <Grid column={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Location"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, workExperience: { ...ResumeData.workExperience, location: e.target.value } })}
                  value={workExperience.location}
                />
              </Grid>
              <Grid column={{ xs: 12, sm: 6 }}>
                <TextField
                  fullWidth
                  label="Duration"
                  variant="outlined"
                  onChange={e => setResumeData({ ...ResumeData, workExperience: { ...ResumeData.workExperience, duration: e.target.value } })}
                  value={workExperience.duration}
                />
              </Grid>
            </Grid>
          </>
        );

      case 4:
        return (
          <div>
            <h3>Skills</h3>
            <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
              <TextField onChange={e => setUserSkills(e.target.value)} label="Add Skill" variant="standard" />
              <Button onClick={() => addSkill(userSkills)} variant="outlined">Add</Button>
            </Box>

            <h4>Suggestion</h4>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {suggestion.map((item, index) => (
                <Button onClick={() => addSkill(item)} variant="outlined" key={index}>{item}</Button>
              ))}
            </Box>

            <Typography variant="h5">
              Added skills:
              {skills.length > 0 ? skills.map((item, index) => (
                <Button variant="outlined" key={index}>{item}<MdDeleteForever onClick={() => deleteskill(item)} /></Button>
              )) : " Empty"}
            </Typography>
          </div>
        );

      case 5:
        return (
          <>
            <Typography variant="h6" gutterBottom>Review & Submit</Typography>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Write a short summary of yourself"
              variant="outlined"
              onChange={e => setResumeData({ ...ResumeData, summary: e.target.value })}
              value={summary}
            />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ width: "100%", maxWidth: 800, mx: "auto", p: 3 }}>
      <Paper sx={{ p: 3, borderRadius: 3, boxShadow: 3 }}>
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label, index) => {
            const stepProps = {};
            const labelProps = {};
            if (isStepOptional(index)) {
              labelProps.optional = <Typography variant="caption" color="text.secondary">Optional</Typography>;
            }
            if (isStepSkipped(index)) stepProps.completed = false;
            return (
              <Step key={label} {...stepProps}>
                <StepLabel {...labelProps}>{label}</StepLabel>
              </Step>
            );
          })}
        </Stepper>

        {activeStep === steps.length ? (
          <Box textAlign="center" mt={3}>
            <Typography variant="h6">All steps completed 🎉</Typography>
            <Button sx={{ mt: 2 }} variant="contained" onClick={handleReset}>Reset</Button>
          </Box>
        ) : (
          <Box mt={4}>
            {renderStepContent(activeStep)}
            <Box sx={{ display: "flex", justifyContent: "space-between", mt: 4 }}>
              <Button disabled={activeStep === 0} onClick={handleBack}>Back</Button>
              <Box>
                {isStepOptional(activeStep) && <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>Skip</Button>}
                {activeStep === steps.length - 1 ? (
                  <Button variant="contained" onClick={handleAddResume}>Finish</Button>
                ) : (
                  <Button onClick={handleNext}>Next</Button>
                )}
              </Box>
            </Box>
          </Box>
        )}
      </Paper>
    </Box>
  );
}

export default Steps;
