import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "../../utils/axiosConfig";

import {
  Paper,
  Box,
  Typography,
  Button,
  Snackbar,
  Alert,
  TextField
} from "@mui/material";

import { BlueButton } from "../../components/buttonStyles";
import TableTemplate from "../../components/TableTemplate";
import { getClassStudents } from "../../redux/sclassRelated/sclassHandle";

const TeacherClassDetails = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [attendanceStatus, setAttendanceStatus] = useState({});
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });

  const { sclassStudents = [], loading, error } = useSelector(
    (state) => state.sclass
  );
  const { currentUser } = useSelector((state) => state.user);

  const classID = currentUser?.teachSclass?._id;
  const subjectID = currentUser?.teachSubject?._id;

  // ---------------- Load Students ----------------
  useEffect(() => {
    if (classID) dispatch(getClassStudents(classID));
  }, [dispatch, classID]);

  // -------- Load Attendance for selected date -----
  useEffect(() => {
    if (!sclassStudents.length || !subjectID) return;

    const initial = {};
    sclassStudents.forEach((st) => {
      const todayAttendance = st.attendance?.find(
        (a) => a.date === selectedDate && a.subName?._id === subjectID
      );
      initial[st._id] = todayAttendance?.status || "Unmarked";
    });
    setAttendanceStatus(initial);
  }, [sclassStudents, selectedDate, subjectID]);

  // ---------------- Mark Attendance ---------------
  const markAttendance = async (studentId, status) => {
    if (!subjectID) return;

    try {
      await axios.put(
        `/StudentAttendance/${studentId}`,
        {
          subName: subjectID,
          status,
          date: selectedDate
        },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        }
      );

      // Update local state only
      setAttendanceStatus((prev) => ({ ...prev, [studentId]: status }));

      setSnackbar({
        open: true,
        message: `Marked ${status} for ${selectedDate}`,
        severity: "success"
      });
    } catch (err) {
      setSnackbar({
        open: true,
        message: err.response?.data?.message || "Error marking attendance",
        severity: "error"
      });
    }
  };

  const handleCloseSnackbar = () => {
    setSnackbar((prev) => ({ ...prev, open: false }));
  };

  // ---------------- Table Config ----------------
  const studentColumns = [
    { id: "name", label: "Name", minWidth: 170 },
    { id: "rollNum", label: "Roll Number", minWidth: 100 }
  ];

  const studentRows = sclassStudents
    .map((s) => ({
      name: s.name,
      rollNum: s.rollNum,
      id: s._id
    }))
    .sort((a, b) => Number(a.rollNum) - Number(b.rollNum));

  // Buttons for each row
  const StudentsButtonHaver = React.memo(({ row }) => {
    const currentStatus = attendanceStatus[row.id] || "Unmarked";

    const statusColor = {
      Present: { bg: "#C8E6C9", color: "#2E7D32" }, // green
      Absent: { bg: "#FFCDD2", color: "#C62828" }, // red
      Unmarked: { bg: "#E0E0E0", color: "#616161" } // grey
    };

    const colorStyle = statusColor[currentStatus] || statusColor["Unmarked"];

    return (
      <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
        {/* STATUS BOX */}
        <Typography
          sx={{
            minWidth: "100px",
            fontWeight: "bold",
            p: 1,
            borderRadius: 1,
            textAlign: "center",
            bgcolor: colorStyle.bg,
            color: colorStyle.color
          }}
        >
          {currentStatus}
        </Typography>

        {/* PRESENT BUTTON */}
        <Button
          variant={currentStatus === "Present" ? "contained" : "outlined"}
          color="success"
          size="small"
          onClick={() => markAttendance(row.id, "Present")}
          sx={{
            fontWeight: currentStatus === "Present" ? "bold" : "normal",
            boxShadow: currentStatus === "Present" ? 3 : 0,
            transform: currentStatus === "Present" ? "scale(1.05)" : "scale(1)",
            transition: "0.2s"
          }}
        >
          Present
        </Button>

        {/* ABSENT BUTTON */}
        <Button
          variant={currentStatus === "Absent" ? "contained" : "outlined"}
          color="error"
          size="small"
          onClick={() => markAttendance(row.id, "Absent")}
          sx={{
            fontWeight: currentStatus === "Absent" ? "bold" : "normal",
            boxShadow: currentStatus === "Absent" ? 3 : 0,
            transform: currentStatus === "Absent" ? "scale(1.05)" : "scale(1)",
            transition: "0.2s"
          }}
        >
          Absent
        </Button>

        <BlueButton
          variant="contained"
          size="small"
          onClick={() => navigate(`/Teacher/class/student/${row.id}`)}
        >
          View
        </BlueButton>
      </Box>
    );
  });

  return (
    <>
      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleCloseSnackbar}
      >
        <Alert severity={snackbar.severity}>{snackbar.message}</Alert>
      </Snackbar>

      {/* PAGE TITLE */}
      <Typography variant="h4" align="center" gutterBottom>
        Class Details
      </Typography>

      {/* DATE PICKER */}
      <Box sx={{ textAlign: "center", my: 2 }}>
        <TextField
          label="Select Date"
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          InputLabelProps={{ shrink: true }}
        />
      </Box>

      {/* STUDENTS LIST */}
      {loading ? (
        <div>Loading...</div>
      ) : (
        <Paper sx={{ padding: 2 }}>
          <Typography variant="h5" gutterBottom>
            Students List
          </Typography>

          {sclassStudents?.length > 0 ? (
            <TableTemplate
              columns={studentColumns}
              rows={studentRows}
              buttonHaver={StudentsButtonHaver}
            />
          ) : (
            <Typography>No students found.</Typography>
          )}
        </Paper>
      )}
    </>
  );
};

export default TeacherClassDetails;
