import { Box, Stack } from '@mui/material'
import React, { useState } from 'react'
import Steps from './Steps'
import Preview from './Preview'

function Form() {
  const [isFinished, setisFinished] = useState(false)
  const [ResumeData, setResumeData] = useState({
    personalDeatails: {
      fullname: "",
      jobTitle: "",
      location: "",
      email: "",
      phoneNumber: "",
      github: "",
      linkedIn: "",
      portfolio: ""
    },
    educationDetails: {
      course: "",
      college: "",
      university: "",
      passout: "",
    },
    workExperience: {
      jobTitle: "",
      company: "",
      location: "",
      duration: "",
    },
    skills: [],
    summary: ""
  })


  const [resumeId, setResumeId] = useState("")

  return (
    <div>
      <Stack
        direction="row"
        spacing={2}
        sx={{
          justifyContent: "space-around",
          alignItems: "center",
        }}
      >
        {
          isFinished ?
            <Box>
              <Preview
                ResumeData={ResumeData}
                setResumeData={setResumeData}
                resumeId={resumeId}
                setResumeId={setResumeId}
              />
            </Box>
            :
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <Box>
                <Steps
                  ResumeData={ResumeData}
                  setResumeData={setResumeData}
                  setisFinished={setisFinished}
                />
              </Box>
              <Box>
                <Preview
                  ResumeData={ResumeData}
                  setResumeData={setResumeData}
                  resumeId={resumeId}
                  setResumeId={setResumeId}
                />
              </Box>
            </div>
        }
      </Stack>
    </div>
  )
}

export default Form
