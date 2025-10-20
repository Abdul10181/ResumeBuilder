import React, { useEffect, useState } from 'react';
import { deleteHistoryAPI, getHistoryAPI } from '../services/allAPIs';
import { Paper, Stack } from '@mui/material';
import { MdDelete } from "react-icons/md";

function History() {

  const [resume, setResume] = useState([]);

  const getHistory = async () => {
    try {
      const response = await getHistoryAPI();
      console.log(response);
      setResume(response.data);
    } catch (err) {
      console.log("Error: " + err);
    }
  };

  const deleteHistory = async(id) => {
    const response = await deleteHistoryAPI(id)
    console.log(response);
    alert("Deleted.....")
    getHistory()
  }

  useEffect(() => {
    getHistory();
  }, []);

  return (
    <div>
      <h1>Downloaded Resume Details</h1>
      <div className="row">
        {
          resume.length > 0 ? (
            resume.map((item, index) => (
              <div className="col" key={index}>
                <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                  <span>Reviewed at: {item.formattedDateTime}</span>
                  <MdDelete onClick={()=>deleteHistory(item.id)} style={{ cursor: "pointer", color: "red" }} />
                </Stack>
                <Paper elevation={3} sx={{ p: 2, mb: 2 }}>
                  <img
                    src={item.imgUrl}
                    alt="Resume Preview"
                    style={{ width: "100%", borderRadius: "8px" }}
                  />
                </Paper>
              </div>
            ))
          ) : (
            <p>No resume history found.</p>
          )
        }
      </div>
    </div>
  );
}

export default History;
