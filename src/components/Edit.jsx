import React, { useEffect, useState } from 'react'
import Tooltip from '@mui/material/Tooltip';
import { FaEdit } from "react-icons/fa";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import { editResumeHistoryAPI, getResumeHistoryAPI } from '../services/allAPIs';
import { MdDeleteForever } from "react-icons/md";

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  maxHeight: '80vh',
  overflowY: 'auto',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Edit({ resumeId, ResumeData, setResumeData }) {
  const [resumeHistory, setResumeHistory] = useState(null)
  const [open, setOpen] = useState(false);
  const suggestion = ['React', 'Angular', 'MongoDB', 'Node', 'Express']
  const [userSkills, setUserSkills] = useState("")
  const addSkill = (skill) => {
    console.log(skill);
    // console.log(userSkills)
    if (resumeHistory.skills.includes(skill)) {
      alert('Skills alredy Addea')
    } else {
      setResumeHistory(data => ({ ...data, skills: [...data.skills, skill] }))
    }
  }


  const deleteskill = (dskill) => {
    alert("Deleting" + dskill);
    const addedskills = resumeHistory.skills;
    //console.log(addedskills);
    const updatedSkills = addedskills.filter(skill => skill !== dskill);
    //console.log("After deleting:", updatedSkills);
    setResumeHistory(data => ({ ...data, skills: updatedSkills }))
  };

  const updateResume = async () => {
    try {
      const result = await editResumeHistoryAPI(resumeId, resumeHistory)
      console.log(result)
      handleClose()
      setResumeData(result?.data)
    }
    catch (err) {
      console.log("Error:" + err);
    }
  }


  const handleOpen = async () => {
    if (resumeId) {
      await getAResume(resumeId)
      setOpen(true)
    } else {
      alert("No Resume ID found — please download a resume first!");
    }
  }

  const handleClose = () => setOpen(false);

  const getAResume = async (id) => {
    try {
      const response = await getResumeHistoryAPI(id)
      console.log("Fetched Resume:", response);
      setResumeHistory(response?.data)
    } catch (err) {
      console.log("Error fetching resume:", err);
    }
  }




  useEffect(() => {
    if (resumeId) getAResume(resumeId)
  }, [resumeId])

  return (
    <div>
      <Tooltip title="Edit" placement="top-start">
        <Button onClick={handleOpen}><FaEdit className='fs-2 clr' /></Button>
      </Tooltip>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="edit-resume-modal"
        aria-describedby="edit-resume-modal-description"
      >
        <Box sx={style}>
          {resumeHistory ? (
            <>
              <Typography variant="h5" align='center' gutterBottom>
                <b>Edit Resume</b>
              </Typography>


              <Typography variant="h6" gutterBottom>
                <b>Personal Details</b>
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Full Name"
                    value={resumeHistory?.personalDeatails?.fullname}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, personalDeatails: { ...resumeHistory.personalDeatails, fullname: e.target.value } })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Job Title"
                    value={resumeHistory?.personalDeatails?.jobTitle}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, personalDeatails: { ...resumeHistory.personalDeatails, jobTitle: e.target.value } })}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Location"
                    value={resumeHistory?.personalDeatails?.location}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, personalDeatails: { ...resumeHistory.personalDeatails, location: e.target.value } })}
                  />
                </Grid>
              </Grid>


              <Typography variant="h6" sx={{ mt: 3 }}>
                <b>Contact Details</b>
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Email"
                    value={resumeHistory?.personalDeatails?.email}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, personalDeatails: { ...resumeHistory.personalDeatails, email: e.target.value } })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Phone Number"
                    value={resumeHistory?.personalDeatails?.phoneNumber}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, personalDeatails: { ...resumeHistory.personalDeatails, phoneNumber: e.target.value } })}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="GitHub Profile"
                    value={resumeHistory?.personalDeatails?.github}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, personalDeatails: { ...resumeHistory.personalDeatails, github: e.target.value } })}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="LinkedIn Profile"
                    value={resumeHistory?.personalDeatails?.linkedIn}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, personalDeatails: { ...resumeHistory.personalDeatails, linkedIn: e.target.value } })}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Portfolio Link"
                    value={resumeHistory?.personalDeatails?.portfolio}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, personalDeatails: { ...resumeHistory.personalDeatails, portfolio: e.target.value } })}
                  />
                </Grid>
              </Grid>


              <Typography variant="h6" sx={{ mt: 3 }}>
                <b>Education Details</b>
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Course Name"
                    value={resumeHistory?.educationDetails?.course}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, course: e.target.value } })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="College Name"
                    value={resumeHistory?.educationDetails?.college}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, college: e.target.value } })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="University Name"
                    value={resumeHistory?.educationDetails?.university}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, university: e.target.value } })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Year of Passout"
                    value={resumeHistory?.educationDetails?.passout}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, educationDetails: { ...resumeHistory.educationDetails, passout: e.target.value } })}
                  />
                </Grid>
              </Grid>


              <Typography variant="h6" sx={{ mt: 3 }}>
                <b>Work Experience</b>
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Job Title"
                    value={resumeHistory?.workExperience?.jobTitle}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, jobTitle: e.target.value } })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Company Name"
                    value={resumeHistory?.workExperience?.company}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, company: e.target.value } })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Location"
                    value={resumeHistory?.workExperience?.location}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, location: e.target.value } })}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Duration"
                    value={resumeHistory?.workExperience?.duration}
                    variant="outlined"
                    onChange={e => setResumeHistory({ ...resumeHistory, workExperience: { ...resumeHistory.workExperience, duration: e.target.value } })}
                  />
                </Grid>
              </Grid>

              <h3>Skills</h3>
              <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
                <TextField onChange={e => setUserSkills(e.target.value)} id="standard-basic" label="Add Skill" variant="standard" />
                <Button onClick={() => addSkill(userSkills)} variant="outlined">Add</Button>
              </Box>

              <h4>Suggestion</h4>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {
                  suggestion.length > 0 ?
                    suggestion.map((item, index) => (
                      <Button onClick={() => addSkill(item)} variant="outlined" key={index}>{item}</Button>

                    ))
                    : "empty"
                }

              </Box>

              <Typography variant="h6" sx={{ mt: 3 }}>
                <b>Added Skills</b>
              </Typography>
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                {resumeHistory?.skills?.length > 0
                  ? resumeHistory.skills.map((skill, index) => (
                    <Button key={index} variant="outlined">{skill}<MdDeleteForever onClick={() => deleteskill(skill)} /></Button>
                  ))
                  : <Typography variant="body2">No skills added</Typography>}
              </Box>

              <Typography variant="h6" gutterBottom>
                <b>Review & Submit</b>
              </Typography>
              <TextField
                fullWidth
                multiline
                rows={4}
                label="Write a short summary of yourself"
                variant="outlined"
                value={resumeHistory?.summary}
                onChange={e => setResumeHistory({ ...resumeHistory, summary: e.target.value })}

              />

              <Box textAlign="center" sx={{ mt: 3 }}>
                <Button variant="contained" color="primary" onClick={handleClose}>Close</Button>
                <Button variant="contained" color="primary" onClick={updateResume}>Update</Button>
              </Box>
            </>
          ) : (
            <Typography align="center">No resume data found.</Typography>
          )}
        </Box>
      </Modal>
    </div>
  )
}

export default Edit
