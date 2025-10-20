import React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { Divider, Button, Tooltip } from '@mui/material';
import { Link } from 'react-router-dom';
import { FaFileDownload, FaHistory, FaUserGraduate, FaBriefcase, FaTools, FaUser, FaLink } from "react-icons/fa";
import { MdPhoneEnabled, MdEmail, MdLocationOn } from "react-icons/md";
import html2canvas from 'html2canvas';
import jsPdf from 'jspdf';
import Edit from './Edit';
import { addHistoryAPI } from "../services/allAPIs";

function Preview({ ResumeData, setResumeData, resumeId, setResumeId }) {

  // PDF download
  const handleDownload = async () => {
    const input = document.getElementById("result");
    const canvas = await html2canvas(input, { scale: 2 });
    const imgUrl = canvas.toDataURL('image/png');

    const pdf = new jsPdf('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    pdf.addImage(imgUrl, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('resume.pdf');

    const current = new Date();
    const formatedDateTime = `${current.toLocaleDateString()}, ${current.toLocaleTimeString()}`;

    try {
      const response = await addHistoryAPI({ ...ResumeData, formatedDateTime, imgUrl });
      setResumeId(response?.data?.id);
    } catch (err) {
      console.log("Error saving history:", err);
    }
  };

  const { personalDeatails, educationDetails, workExperience, skills, summary } = ResumeData;
  const iconStyle = { marginRight: "5px", verticalAlign: "middle" };

  return (
    <div>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', marginTop: '20px', padding: '10px' }}>
        <Tooltip title="Download" placement="top-start">
          <Button onClick={handleDownload}>
            <FaFileDownload className='fs-2 clr' />
          </Button>
        </Tooltip>

        <Edit resumeId={resumeId} ResumeData={ResumeData} setResumeData={setResumeData} />

        <Link to={'/history'}>
          <Tooltip title="History" placement="top-start">
            <Button><FaHistory className='fs-2 clr' /></Button>
          </Tooltip>
        </Link>
      </Box>

      <Box
        sx={{
          display: 'flex',
          flexWrap: 'wrap',
          '& > :not(style)': {
            m: 1,
            width: 700,
            height: 'auto',
            margin: "60px"
          },
        }}
      >
        <Paper id="result" elevation={10} sx={{ padding: '30px' }}>
          {/* Personal Info */}
          <Typography variant="h4" align="center" marginTop="20px">
            <FaUser style={iconStyle} />
            {personalDeatails.fullname || "Full Name"}
          </Typography>

          <Typography variant="h6" align="center" color="blue">
            {personalDeatails.jobTitle || "Job Title"}
          </Typography>

          <Typography
            variant="body2"
            component="div"
            align="center"
            display="flex"
            justifyContent="space-evenly"
            alignItems="center"
          >
            {personalDeatails.phoneNumber ? <><MdPhoneEnabled style={iconStyle} />{personalDeatails.phoneNumber}</> : "Phone Number"} |
            {personalDeatails.email ? <><MdEmail style={iconStyle} />{personalDeatails.email}</> : "Email"} |
            {personalDeatails.location ? <><MdLocationOn style={iconStyle} />{personalDeatails.location}</> : "Location"}
          </Typography>

          <Typography
            variant="body2"
            component="div"
            align="center"
            margin="10px"
            color="blue"
            display="flex"
            justifyContent="space-evenly"
            flexWrap="wrap"
            gap={1}
          >
            {[
              { label: personalDeatails.github, icon: <FaLink style={iconStyle} />, fallback: "Git Link" },
              { label: personalDeatails.linkedIn, icon: <FaLink style={iconStyle} />, fallback: "LinkedIn link" },
              { label: personalDeatails.portfolio, icon: <FaLink style={iconStyle} />, fallback: "Portfolio link" }
            ].map((item, index) => (
              <Link key={index} to="#" target="_blank">{item.icon}{item.label || item.fallback}</Link>
            ))}
          </Typography>

          {/* Summary */}
          <Divider>Summary</Divider>
          <Typography textAlign="justify" variant="body2">
            {summary || "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quasi mollitia beatae, odio nesciunt in, sit soluta dignissimos quis deleniti voluptatibus recusandae. Accusantium minima itaque ea temporibus numquam ipsa rerum animi."}
          </Typography>

          {/* Education */}
          <Divider sx={{ marginTop: '20px' }}><FaUserGraduate style={iconStyle} /> Education</Divider>
          <Typography
            variant="body2"
            component="div"
            align="center"
            display="flex"
            justifyContent="space-evenly"
          >
            {educationDetails.course || "Course Name"}<br />
            {educationDetails.college || "College Name"} |
            {educationDetails.university || "University Name"} |
            {educationDetails.passout || "Year of Passout"}
          </Typography>

          {/* Work Experience */}
          <Divider sx={{ marginTop: '20px' }}><FaBriefcase style={iconStyle} /> Experience</Divider>
          <Typography
            variant="body2"
            component="div"
            align="center"
            display="flex"
            justifyContent="space-evenly"
          >
            {workExperience.jobTitle || "Job Title"}<br />
            {workExperience.company || "Company Name"} |
            {workExperience.location || "Company Location"} |
            {workExperience.duration || "Duration"}
          </Typography>

          {/* Skills */}
          <Divider sx={{ marginTop: '20px' }}><FaTools style={iconStyle} /> Skills</Divider>
          <Typography
            variant="body2"
            component="div"
            display="flex"
            justifyContent="center"
            alignContent="center"
            flexWrap="wrap"
            gap={1}
          >
            {skills.length > 0
              ? skills.map((item, index) => (
                <Button key={index} variant="outlined">{item}</Button>
              ))
              : "Not yet added"}
          </Typography>
        </Paper>
      </Box>
    </div>
  );
}

export default Preview;
