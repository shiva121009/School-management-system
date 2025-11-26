import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getUserDetails } from '../../redux/userRelated/userHandle';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box, Button, Card, CardContent, CardHeader, Collapse, Container,
  Divider, Grid, Paper, Table, TableBody, TableCell, TableRow,
  TableContainer, TableHead, Typography, styled
} from '@mui/material';
import {
  KeyboardArrowDown, KeyboardArrowUp, Person, School, 
  Assignment, Assessment, Add, ArrowBack, CheckCircle, Cancel
} from '@mui/icons-material';
import { calculateOverallAttendancePercentage, calculateSubjectAttendancePercentage, groupAttendanceBySubject } from '../../components/attendanceCalculator';
import CustomPieChart from '../../components/CustomPieChart';
import { PurpleButton } from '../../components/buttonStyles';

const StyledStatus = styled('span')(({ status, theme }) => ({
  display: 'inline-flex',
  alignItems: 'center',
  padding: '4px 8px',
  borderRadius: '12px',
  fontWeight: 500,
  backgroundColor: status === 'Present' ? theme.palette.success.light : theme.palette.error.light,
  color: status === 'Present' ? theme.palette.success.dark : theme.palette.error.dark,
}));

const SectionCard = styled(Card)(({ theme }) => ({
  marginBottom: theme.spacing(3),
  boxShadow: theme.shadows[2],
  borderRadius: '12px',
  '&:hover': {
    boxShadow: theme.shadows[4],
  },
}));

const InfoRow = ({ label, value, icon: Icon }) => (
  <Box display="flex" alignItems="center" mb={2}>
    <Box display="flex" alignItems="center" width={150}>
      {Icon && <Icon color="action" sx={{ mr: 1 }} />}
      <Typography variant="subtitle2" color="textSecondary">
        {label}:
      </Typography>
    </Box>
    <Typography variant="body1" fontWeight={500}>
      {value || 'N/A'}
    </Typography>
  </Box>
);

const TeacherViewStudent = () => {

    const navigate = useNavigate()
    const params = useParams()
    const dispatch = useDispatch();
    const { currentUser, userDetails, response, loading, error } = useSelector((state) => state.user);

    const address = "Student"
    const studentID = params.id
    const teachSubject = currentUser.teachSubject?.subName
    const teachSubjectID = currentUser.teachSubject?._id

    useEffect(() => {
        dispatch(getUserDetails(studentID, address));
    }, [dispatch, studentID]);

    if (response) { console.log(response) }
    else if (error) { console.log(error) }

    const [sclassName, setSclassName] = useState('');
    const [studentSchool, setStudentSchool] = useState('');
    const [subjectMarks, setSubjectMarks] = useState('');
    const [subjectAttendance, setSubjectAttendance] = useState([]);

    const [openStates, setOpenStates] = useState({});

    const handleOpen = (subId) => {
        setOpenStates((prevState) => ({
            ...prevState,
            [subId]: !prevState[subId],
        }));
    };

    useEffect(() => {
        if (userDetails) {
            setSclassName(userDetails.sclassName || '');
            setStudentSchool(userDetails.school || '');
            setSubjectMarks(userDetails.examResult || '');
            setSubjectAttendance(userDetails.attendance || []);
        }
    }, [userDetails]);

    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);
    const overallAbsentPercentage = 100 - overallAttendancePercentage;

    const chartData = [
        { name: 'Present', value: overallAttendancePercentage },
        { name: 'Absent', value: overallAbsentPercentage }
    ];

    if (loading) {
        return (
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="60vh">
                <Typography variant="h6" color="textSecondary">
                    Loading student details...
                </Typography>
            </Box>
        );
    }

    return (
        <Container maxWidth="lg">
            <Box sx={{ mt: 4, mb: 4 }}>
                <Button
                    startIcon={<ArrowBack />}
                    onClick={() => navigate(-1)}
                    sx={{ mb: 3 }}
                    color="primary"
                >
                    Back to Previous
                </Button>

                {/* Student Info Section */}
                <SectionCard>
                    <CardHeader
                        title="Student Information"
                        titleTypographyProps={{
                            variant: 'h5',
                            fontWeight: 'bold',
                            color: 'primary.dark'
                        }}
                        avatar={
                            <Person color="primary" sx={{ fontSize: 40 }} />
                        }
                    />
                    <CardContent>
                        <Grid container spacing={3}>
                            <Grid item xs={12} md={6}>
                                <InfoRow label="Full Name" value={userDetails.name} icon={Person} />
                                <InfoRow label="Roll Number" value={userDetails.rollNum} icon={Assignment} />
                            </Grid>
                            <Grid item xs={12} md={6}>
                                <InfoRow label="Class" value={sclassName?.sclassName} icon={School} />
                                <InfoRow label="School" value={studentSchool?.schoolName} icon={School} />
                            </Grid>
                        </Grid>
                    </CardContent>
                </SectionCard>

                {/* Attendance Section */}
                <SectionCard>
                    <CardHeader
                        title="Attendance Overview"
                        titleTypographyProps={{
                            variant: 'h5',
                            fontWeight: 'bold',
                            color: 'secondary.dark'
                        }}
                        avatar={
                            <Assignment color="secondary" sx={{ fontSize: 40 }} />
                        }
                        action={
                            <PurpleButton
                                variant="contained"
                                startIcon={<Add />}
                                onClick={() => navigate(`/Teacher/class/student/attendance/${studentID}/${teachSubjectID}`)}
                                sx={{ mr: 2 }}
                            >
                                Add Attendance
                            </PurpleButton>
                        }
                    />
                    <CardContent>
                        {subjectAttendance && Array.isArray(subjectAttendance) && subjectAttendance.length > 0 ? (
                            <Grid container spacing={3}>
                                <Grid item xs={12} md={7}>
                                    <TableContainer component={Paper} elevation={0}>
                                        <Table>
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>Subject</TableCell>
                                                    <TableCell align="center">Present</TableCell>
                                                    <TableCell align="center">Total</TableCell>
                                                    <TableCell align="center">Percentage</TableCell>
                                                    <TableCell align="center">Actions</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {Object.entries(groupAttendanceBySubject(subjectAttendance)).map(([subName, { present, allData, subId, sessions }], index) => {
                                                    if (subName === teachSubject) {
                                                        const subjectAttendancePercentage = calculateSubjectAttendancePercentage(present, sessions);
                                                        return (
                                                            <React.Fragment key={index}>
                                                                <TableRow hover>
                                                                    <TableCell>{subName}</TableCell>
                                                                    <TableCell align="center">{present}</TableCell>
                                                                    <TableCell align="center">{sessions}</TableCell>
                                                                    <TableCell align="center">
                                                                        <Typography 
                                                                            color={subjectAttendancePercentage >= 75 ? 'success.main' : 'error.main'}
                                                                            fontWeight={500}
                                                                        >
                                                                            {subjectAttendancePercentage}%
                                                                        </Typography>
                                                                    </TableCell>
                                                                    <TableCell align="center">
                                                                        <Button
                                                                            variant="outlined"
                                                                            onClick={() => handleOpen(subId)}
                                                                            endIcon={openStates[subId] ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                                                                        >
                                                                            {openStates[subId] ? 'Hide' : 'View'} Details
                                                                        </Button>
                                                                    </TableCell>
                                                                </TableRow>
                                                                <TableRow>
                                                                    <TableCell style={{ padding: 0 }} colSpan={5}>
                                                                        <Collapse in={openStates[subId]} timeout="auto" unmountOnExit>
                                                                            <Box sx={{ p: 2, backgroundColor: 'rgba(0, 0, 0, 0.02)' }}>
                                                                                <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                                                                                    Attendance Details
                                                                                </Typography>
                                                                                <Table size="small">
                                                                                    <TableHead>
                                                                                        <TableRow>
                                                                                            <TableCell>Date</TableCell>
                                                                                            <TableCell align="right">Status</TableCell>
                                                                                        </TableRow>
                                                                                    </TableHead>
                                                                                    <TableBody>
                                                                                        {allData.map((data, idx) => {
                                                                                            const date = new Date(data.date);
                                                                                            const dateString = date.toString() !== "Invalid Date" ? date.toLocaleDateString() : "Invalid Date";
                                                                                            return (
                                                                                                <TableRow key={idx} hover>
                                                                                                    <TableCell>{dateString}</TableCell>
                                                                                                    <TableCell align="right">
                                                                                                        <StyledStatus status={data.status}>
                                                                                                            {data.status === 'Present' ? <CheckCircle fontSize="small" sx={{ mr: 0.5 }} /> : <Cancel fontSize="small" sx={{ mr: 0.5 }} />}
                                                                                                            {data.status}
                                                                                                        </StyledStatus>
                                                                                                    </TableCell>
                                                                                                </TableRow>
                                                                                            );
                                                                                        })}
                                                                                    </TableBody>
                                                                                </Table>
                                                                            </Box>
                                                                        </Collapse>
                                                                    </TableCell>
                                                                </TableRow>
                                                            </React.Fragment>
                                                        );
                                                    }
                                                    return null;
                                                })}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                </Grid>
                                <Grid item xs={12} md={5}>
                                    <Box display="flex" flexDirection="column" alignItems="center" justifyContent="center" height="100%" p={3}>
                                        <Typography variant="h6" color="textSecondary" gutterBottom>
                                            Overall Attendance
                                        </Typography>
                                        <Box width="100%" maxWidth={300} mb={2}>
                                            <CustomPieChart data={chartData} />
                                        </Box>
                                        <Typography variant="h4" color="primary" fontWeight="bold">
                                            {overallAttendancePercentage.toFixed(1)}%
                                        </Typography>
                                        <Typography variant="body2" color="textSecondary">
                                            Attendance Rate
                                        </Typography>
                                    </Box>
                                </Grid>
                            </Grid>
                        ) : (
                            <Box textAlign="center" py={4}>
                                <Typography variant="body1" color="textSecondary">
                                    No attendance records found for this student.
                                </Typography>
                            </Box>
                        )}
                    </CardContent>
                </SectionCard>

                {/* Marks Section */}
                <SectionCard>
                    <CardHeader
                        title="Academic Performance"
                        titleTypographyProps={{
                            variant: 'h5',
                            fontWeight: 'bold',
                            color: 'success.dark'
                        }}
                        avatar={
                            <Assessment color="success" sx={{ fontSize: 40 }} />
                        }
                        action={
                            <PurpleButton
                                variant="contained"
                                startIcon={<Add />}
                                onClick={() => navigate(`/Teacher/class/student/marks/${studentID}/${teachSubjectID}`)}
                                sx={{ mr: 2 }}
                            >
                                Add Marks
                            </PurpleButton>
                        }
                    />
                    <CardContent>
                        {subjectMarks && Array.isArray(subjectMarks) && subjectMarks.length > 0 ? (
                            <TableContainer component={Paper} elevation={0}>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell>Subject</TableCell>
                                            <TableCell align="right">Marks Obtained</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        {subjectMarks.map((result, index) => {
                                            if (result.subName?.subName === teachSubject) {
                                                return (
                                                    <TableRow key={index} hover>
                                                        <TableCell>
                                                            <Box display="flex" alignItems="center">
                                                                <School color="action" sx={{ mr: 1 }} />
                                                                {result.subName.subName}
                                                            </Box>
                                                        </TableCell>
                                                        <TableCell align="right">
                                                            <Typography variant="h6" component="span" color="primary">
                                                                {result.marksObtained}
                                                            </Typography>
                                                        </TableCell>
                                                    </TableRow>
                                                );
                                            }
                                            return null;
                                        })}
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        ) : (
                            <Box textAlign="center" py={4}>
                                <Typography variant="body1" color="textSecondary">
                                    No marks available for this student.
                                </Typography>
                            </Box>
                        )}
                    </CardContent>
                </SectionCard>
            </Box>
        </Container>
    )
}

export default TeacherViewStudent