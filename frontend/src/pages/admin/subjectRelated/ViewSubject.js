import React, { useEffect, useState } from "react";
import { getClassStudents, getSubjectDetails } from "../../../redux/sclassRelated/sclassHandle";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  Box, Tab, Container, Typography, BottomNavigation, BottomNavigationAction, Paper,
  Card, CardContent, CircularProgress, Divider, Stack, Grid
} from "@mui/material";

import { BlueButton, GreenButton, PurpleButton } from "../../../components/buttonStyles";
import TableTemplate from "../../../components/TableTemplate";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";

import InsertChartIcon from "@mui/icons-material/InsertChart";
import InsertChartOutlinedIcon from "@mui/icons-material/InsertChartOutlined";
import TableChartIcon from "@mui/icons-material/TableChart";
import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";

const ViewSubject = () => {
  const navigate = useNavigate();
  const params = useParams();
  const dispatch = useDispatch();

  const { subloading, subjectDetails, sclassStudents, getresponse, error } = useSelector((state) => state.sclass);

  const { classID, subjectID } = params;

  useEffect(() => {
    dispatch(getSubjectDetails(subjectID, "Subject"));
    dispatch(getClassStudents(classID));
  }, [dispatch, subjectID, classID]);

  if (error) console.log(error);

  const [value, setValue] = useState("1");
  const handleChange = (event, newValue) => setValue(newValue);

  const [selectedSection, setSelectedSection] = useState("attendance");
  const handleSectionChange = (event, newSection) => setSelectedSection(newSection);

  const studentColumns = [
    { id: "rollNum", label: "Roll Number", minWidth: 100 },
    { id: "name", label: "Student Name", minWidth: 170 },
  ];

  const studentRows = sclassStudents.map((student) => ({
    rollNum: student.rollNum,
    name: student.name,
    id: student._id,
  }));

  const StudentsAttendanceButtonHaver = ({ row }) => (
    <>
      <BlueButton variant="contained" onClick={() => navigate("/Admin/students/student/" + row.id)}>
        View Profile
      </BlueButton>
      <PurpleButton
        variant="contained"
        onClick={() => navigate(`/Admin/subject/student/attendance/${row.id}/${subjectID}`)}
      >
        Attendance
      </PurpleButton>
    </>
  );

  const StudentsMarksButtonHaver = ({ row }) => (
    <>
      <BlueButton variant="contained" onClick={() => navigate("/Admin/students/student/" + row.id)}>
        View Profile
      </BlueButton>
      <PurpleButton
        variant="contained"
        onClick={() => navigate(`/Admin/subject/student/marks/${row.id}/${subjectID}`)}
      >
        Grades
      </PurpleButton>
    </>
  );

  const SubjectStudentsSection = () => (
    <>
      {getresponse ? (
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 2 }}>
          <GreenButton variant="contained" onClick={() => navigate("/Admin/class/addstudents/" + classID)}>
            Add Students
          </GreenButton>
        </Box>
      ) : (
        <Card elevation={6} sx={{ p: 3, borderRadius: 4 }}>
          <Typography variant="h4" fontWeight="600" sx={{ mb: 1 }}>
            Students Enrolled
          </Typography>
          <Divider sx={{ mb: 3 }} />

          {selectedSection === "attendance" && (
            <TableTemplate buttonHaver={StudentsAttendanceButtonHaver} columns={studentColumns} rows={studentRows} />
          )}
          {selectedSection === "marks" && (
            <TableTemplate buttonHaver={StudentsMarksButtonHaver} columns={studentColumns} rows={studentRows} />
          )}

          <Paper
            sx={{
              position: "fixed",
              bottom: 0,
              left: 0,
              right: 0,
              borderRadius: "12px 12px 0 0",
              backdropFilter: "blur(6px)",
            }}
            elevation={10}
          >
            <BottomNavigation value={selectedSection} onChange={handleSectionChange} showLabels>
              <BottomNavigationAction
                label="Attendance"
                value="attendance"
                icon={selectedSection === "attendance" ? <TableChartIcon /> : <TableChartOutlinedIcon />}
              />
              <BottomNavigationAction
                label="Marks"
                value="marks"
                icon={selectedSection === "marks" ? <InsertChartIcon /> : <InsertChartOutlinedIcon />}
              />
            </BottomNavigation>
          </Paper>
        </Card>
      )}
    </>
  );

  const SubjectDetailsSection = () => {
    const numberOfStudents = sclassStudents.length;

    return (
      <Card elevation={6} sx={{ p: 4, borderRadius: 4 }}>
        <Typography variant="h3" align="center" fontWeight="700" sx={{ mb: 1 }}>
          Subject Overview
        </Typography>
        <Divider sx={{ mb: 4 }} />

        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <Typography variant="h5" fontWeight={600}>Subject Name</Typography>
            <Typography variant="h6" mb={2}>{subjectDetails?.subName}</Typography>

            <Typography variant="h5" fontWeight={600}>Subject Code</Typography>
            <Typography variant="h6" mb={2}>{subjectDetails?.subCode}</Typography>

            <Typography variant="h5" fontWeight={600}>Total Sessions</Typography>
            <Typography variant="h6" mb={2}>{subjectDetails?.sessions}</Typography>
          </Grid>

          <Grid item xs={12} sm={6}>
            <Typography variant="h5" fontWeight={600}>Total Students</Typography>
            <Typography variant="h6" mb={2}>{numberOfStudents}</Typography>

            <Typography variant="h5" fontWeight={600}>Class Name</Typography>
            <Typography variant="h6" mb={2}>{subjectDetails?.sclassName?.sclassName}</Typography>

            {subjectDetails?.teacher ? (
              <>
                <Typography variant="h5" fontWeight={600}>Assigned Teacher</Typography>
                <Typography variant="h6" mb={2}>{subjectDetails.teacher.name}</Typography>
              </>
            ) : (
              <GreenButton
                variant="contained"
                sx={{ mt: 2 }}
                onClick={() => navigate("/Admin/teachers/addteacher/" + subjectDetails._id)}
              >
                Assign Teacher
              </GreenButton>
            )}
          </Grid>
        </Grid>
      </Card>
    );
  };

  return subloading ? (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "70vh" }}>
      <CircularProgress size={50} />
    </Box>
  ) : (
    <Box sx={{ width: "100%" }}>
      <TabContext value={value}>
        <Paper elevation={8} sx={{ position: "fixed", top: 0, width: "100%", zIndex: 10, py: 1 }}>
          <TabList onChange={handleChange} centered>
            <Tab label="Overview" value="1" />
            <Tab label="Students" value="2" />
          </TabList>
        </Paper>

        <Container sx={{ mt: "7rem", mb: "6rem" }}>
          <TabPanel value="1">
            <SubjectDetailsSection />
          </TabPanel>
          <TabPanel value="2">
            <SubjectStudentsSection />
          </TabPanel>
        </Container>
      </TabContext>
    </Box>
  );
};

export default ViewSubject;
