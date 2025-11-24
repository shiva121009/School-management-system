import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteUser, getUserDetails, updateUser } from '../../../redux/userRelated/userHandle';
import { useNavigate, useParams } from 'react-router-dom';
import { getSubjectList } from '../../../redux/sclassRelated/sclassHandle';

import {
    Avatar,
    Tooltip,
    Skeleton,
    Snackbar,
    Alert,
    Box,
    Button,
    Card,
    CardContent,
    Container,
    Divider,
    Table,
    TableBody,
    TableHead,
    Typography,
    Tab,
    Paper,
    BottomNavigation,
    BottomNavigationAction,
    IconButton,
    Collapse,
    CircularProgress
} from '@mui/material';

import {
    Person as PersonIcon,
    School as SchoolIcon,
    Assignment as AssignmentIcon,
    KeyboardArrowUp,
    KeyboardArrowDown,
    Delete as DeleteIcon,
    InsertChart as InsertChartIcon,
    TableChart as TableChartIcon
} from '@mui/icons-material';

import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';

import { removeStuff, updateStudentFields } from '../../../redux/studentRelated/studentHandle';
import {
    calculateOverallAttendancePercentage,
    calculateSubjectAttendancePercentage,
    groupAttendanceBySubject
} from '../../../components/attendanceCalculator';

import CustomBarChart from '../../../components/CustomBarChart';
import CustomPieChart from '../../../components/CustomPieChart';
import { StyledTableCell, StyledTableRow } from '../../../components/styles';
import Popup from '../../../components/Popup';


const ViewStudent = () => {
    // State for notifications
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: '',
        severity: 'success',
    });

    const showNotification = (message, severity = 'success') => {
        setSnackbar({
            open: true,
            message,
            severity,
        });
    };

    const handleCloseSnackbar = () => {
        setSnackbar(prev => ({ ...prev, open: false }));
    };

    const navigate = useNavigate();
    const params = useParams();
    const dispatch = useDispatch();
    const { userDetails, response, loading, error } = useSelector((state) => state.user);

    const studentID = params.id;
    const address = "Student";

    useEffect(() => {
        dispatch(getUserDetails(studentID, address));
    }, [dispatch, studentID]);

    useEffect(() => {
        if (userDetails && userDetails.sclassName && userDetails.sclassName._id !== undefined) {
            dispatch(getSubjectList(userDetails.sclassName._id, "ClassSubjects"));
        }
    }, [dispatch, userDetails]);

    const [name, setName] = useState('');
    const [rollNum, setRollNum] = useState('');
    const [password, setPassword] = useState('');
    const [sclassName, setSclassName] = useState('');
    const [studentSchool, setStudentSchool] = useState('');
    const [subjectMarks, setSubjectMarks] = useState('');
    const [subjectAttendance, setSubjectAttendance] = useState([]);
    const [openStates, setOpenStates] = useState({});
    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const [value, setValue] = useState("1");
    const handleChange = (event, newValue) => setValue(newValue);

    const [selectedSection, setSelectedSection] = useState("table");
    const handleSectionChange = (event, newSection) => setSelectedSection(newSection);

    const handleOpen = (subId) =>
        setOpenStates((prev) => ({ ...prev, [subId]: !prev[subId] }));

    const deleteHandler = () => {
        setMessage("Sorry, delete function is disabled for now.");
        setShowPopup(true);
    };

    const removeHandler = async (id, deladdress) => {
        try {
            const resultAction = await dispatch(removeStuff(id, deladdress));
            if (removeStuff.fulfilled.match(resultAction)) {
                await dispatch(getUserDetails(studentID, address));
                showNotification('Operation completed successfully', 'success');
            } else {
                throw new Error(resultAction.error?.message || 'Failed to perform operation');
            }
        } catch (error) {
            console.error('Error in removeHandler:', error);
            showNotification(error.message || 'An error occurred', 'error');
        }
    };

    const removeSubAttendance = async (subId) => {
        try {
            const resultAction = await dispatch(
                updateStudentFields(studentID, { subId }, "RemoveStudentSubAtten")
            );
            if (updateStudentFields.fulfilled.match(resultAction)) {
                await dispatch(getUserDetails(studentID, address));
                showNotification('Attendance record removed successfully', 'success');
            } else {
                throw new Error(resultAction.error?.message || 'Failed to remove attendance');
            }
        } catch (error) {
            console.error('Error in removeSubAttendance:', error);
            showNotification(error.message || 'Failed to remove attendance', 'error');
        }
    };

    useEffect(() => {
        const loadData = async () => {
            try {
                if (userDetails) {
                    setName(userDetails.name || '');
                    setRollNum(userDetails.rollNum || '');
                    setSclassName(userDetails.sclassName || {});
                    setStudentSchool(userDetails.school || {});
                    setSubjectMarks(userDetails.examResult || []);
                    setSubjectAttendance(userDetails.attendance || []);
                }
            } catch (error) {
                console.error('Error setting user details:', error);
                showNotification('Error loading student data', 'error');
            }
        };

        loadData();
    }, [userDetails]);

    const overallAttendancePercentage = calculateOverallAttendancePercentage(subjectAttendance);
    const overallAbsentPercentage = 100 - overallAttendancePercentage;

    const chartData = [
        { name: 'Present', value: overallAttendancePercentage },
        { name: 'Absent', value: overallAbsentPercentage }
    ];

    const subjectData = Object.entries(groupAttendanceBySubject(subjectAttendance)).map(([subName, { subCode, present, sessions }]) => {
        const subjectAttendancePercentage = calculateSubjectAttendancePercentage(present, sessions);
        return {
            subject: subName,
            attendancePercentage: subjectAttendancePercentage,
            totalClasses: sessions,
            attendedClasses: present
        };
    });

    const StudentDetailsSection = ({ loading }) => (
        <Card sx={{ p: 3, borderRadius: 3, boxShadow: 4, height: '100%' }}>
            <CardContent>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 3 }}>
                    <Avatar sx={{ width: 100, height: 100, mb: 2, bgcolor: 'primary.main' }}>
                        <PersonIcon sx={{ fontSize: 60 }} />
                    </Avatar>
                    <Typography variant="h4" fontWeight={700} align="center" sx={{ mb: 1 }}>
                        {loading ? <Skeleton width={200} /> : userDetails?.name || 'N/A'}
                    </Typography>
                    <Typography variant="subtitle1" color="textSecondary" sx={{ mb: 2 }}>
                        Student Profile
                    </Typography>
                </Box>
                
                <Divider sx={{ mb: 3 }} />

                <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                        <AssignmentIcon color="primary" sx={{ mr: 1.5 }} />
                        <Typography variant="body1">
                            <strong>Roll Number:</strong> {loading ? <Skeleton width={100} /> : userDetails?.rollNum || 'N/A'}
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                        <SchoolIcon color="primary" sx={{ mr: 1.5 }} />
                        <Typography variant="body1">
                            <strong>Class:</strong> {loading ? <Skeleton width={150} /> : sclassName?.sclassName || 'N/A'}
                        </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
                        <SchoolIcon color="primary" sx={{ mr: 1.5 }} />
                        <Typography variant="body1">
                            <strong>School:</strong> {loading ? <Skeleton width={180} /> : studentSchool?.schoolName || 'N/A'}
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{ mt: 4, mb: 3 }}>
                    <Typography variant="h6" sx={{ mb: 2, textAlign: 'center', fontWeight: 600 }}>
                        Overall Attendance
                    </Typography>
                    {loading ? (
                        <Skeleton variant="rectangular" width={350} height={250} sx={{ mx: 'auto', borderRadius: 2 }} />
                    ) : subjectAttendance?.length > 0 ? (
                        <Box sx={{ maxWidth: 350, mx: "auto" }}>
                            <CustomPieChart data={chartData} />
                        </Box>
                    ) : (
                        <Typography variant="body2" color="textSecondary" align="center">
                            No attendance records found
                        </Typography>
                    )}
                </Box>

                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, mt: 4, flexWrap: 'wrap' }}>
                    <Tooltip title="Edit student details">
                        <Button
                            variant="contained"
                            color="primary"
                            sx={{ px: 4, borderRadius: 2, textTransform: 'none' }}
                            onClick={() => showNotification('Edit functionality coming soon!', 'info')}
                        >
                            Edit Profile
                        </Button>
                    </Tooltip>
                    <Tooltip title="Delete student record">
                        <Button
                            variant="outlined"
                            color="error"
                            sx={{ px: 4, borderRadius: 2, textTransform: 'none' }}
                            startIcon={<DeleteIcon />}
                            onClick={deleteHandler}
                        >
                            Delete
                        </Button>
                    </Tooltip>
                </Box>
            </CardContent>
        </Card>
    );

    const StudentAttendanceSection = () => {
        const renderTableSection = () => (
            <>
                <Typography variant="h4" fontWeight={700} sx={{ mb: 2, textAlign: "center" }}>
                    Attendance
                </Typography>

                <Table>
                    <TableHead>
                        <StyledTableRow>
                            <StyledTableCell>Subject</StyledTableCell>
                            <StyledTableCell>Present</StyledTableCell>
                            <StyledTableCell>Total Sessions</StyledTableCell>
                            <StyledTableCell>Attendance %</StyledTableCell>
                            <StyledTableCell align="center">Actions</StyledTableCell>
                        </StyledTableRow>
                    </TableHead>

                    {Object.entries(groupAttendanceBySubject(subjectAttendance)).map(([subName, { present, allData, subId, sessions }], index) => {
                        const percentage = calculateSubjectAttendancePercentage(present, sessions);

                        return (
                            <TableBody key={index}>
                                <StyledTableRow>
                                    <StyledTableCell>{subName}</StyledTableCell>
                                    <StyledTableCell>{present}</StyledTableCell>
                                    <StyledTableCell>{sessions}</StyledTableCell>
                                    <StyledTableCell>{percentage}%</StyledTableCell>

                                    <StyledTableCell align="center">
                                        <Button
                                            variant="contained"
                                            onClick={() => handleOpen(subId)}
                                            sx={{ mr: 1, borderRadius: 2 }}
                                        >
                                            {openStates[subId] ? <KeyboardArrowUp /> : <KeyboardArrowDown />} Details
                                        </Button>

                                        <IconButton onClick={() => removeSubAttendance(subId)}>
                                            <DeleteIcon color="error" />
                                        </IconButton>

                                        <Button
                                            variant="contained"
                                            sx={styles.attendanceButton}
                                            onClick={() => navigate(`/Admin/subject/student/attendance/${studentID}/${subId}`)}
                                        >
                                            Change
                                        </Button>
                                    </StyledTableCell>
                                </StyledTableRow>

                                <StyledTableRow>
                                    <StyledTableCell colSpan={6} sx={{ p: 0 }}>
                                        <Collapse in={openStates[subId]} timeout="auto" unmountOnExit>
                                            <Box sx={{ m: 2 }}>
                                                <Typography variant="h6" sx={{ mb: 1 }}>Attendance Details</Typography>

                                                <Table size="small">
                                                    <TableHead>
                                                        <StyledTableRow>
                                                            <StyledTableCell>Date</StyledTableCell>
                                                            <StyledTableCell>Status</StyledTableCell>
                                                        </StyledTableRow>
                                                    </TableHead>

                                                    <TableBody>
                                                        {allData.map((data, index) => {
                                                            const date = new Date(data.date);
                                                            const dateString = date.toString() !== "Invalid Date"
                                                                ? date.toISOString().substring(0, 10)
                                                                : "Invalid Date";

                                                            return (
                                                                <StyledTableRow key={index}>
                                                                    <StyledTableCell>{dateString}</StyledTableCell>
                                                                    <StyledTableCell>{data.status}</StyledTableCell>
                                                                </StyledTableRow>
                                                            );
                                                        })}
                                                    </TableBody>
                                                </Table>
                                            </Box>
                                        </Collapse>
                                    </StyledTableCell>
                                </StyledTableRow>
                            </TableBody>
                        );
                    })}
                </Table>

                <Typography variant="h6" fontWeight={600} sx={{ mt: 3, textAlign: "center" }}>
                    Overall Attendance: {overallAttendancePercentage.toFixed(2)}%
                </Typography>

                <Box sx={{ textAlign: "center", mt: 3 }}>
                    <Button
                        variant="contained"
                        sx={styles.styledButton}
                        onClick={() => navigate("/Admin/students/student/attendance/" + studentID)}
                    >
                        Add Attendance
                    </Button>

                    <Button
                        variant="contained"
                        color="error"
                        startIcon={<DeleteIcon />}
                        sx={{ ml: 2 }}
                        onClick={() => removeHandler(studentID, "RemoveStudentAtten")}
                    >
                        Delete All
                    </Button>
                </Box>
            </>
        );

        return (
            <>
                {subjectAttendance?.length > 0 ? (
                    <>
                        {selectedSection === "table" && renderTableSection()}
                        {selectedSection === "chart" && (
                            <CustomBarChart chartData={subjectData} dataKey="attendancePercentage" />
                        )}

                        <Paper sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }} elevation={4}>
                            <BottomNavigation value={selectedSection} onChange={handleSectionChange} showLabels>
                                <BottomNavigationAction label="Table" value="table" icon={<TableChartIcon />} />
                                <BottomNavigationAction label="Chart" value="chart" icon={<InsertChartIcon />} />
                            </BottomNavigation>
                        </Paper>
                    </>
                ) : (
                    <Button
                        variant="contained"
                        sx={styles.styledButton}
                        onClick={() => navigate("/Admin/students/student/attendance/" + studentID)}
                    >
                        Add Attendance
                    </Button>
                )}
            </>
        );
    };

    const StudentMarksSection = () => {
        const renderTableSection = () => (
            <>
                <Typography variant="h4" fontWeight={700} sx={{ mb: 2, textAlign: "center" }}>
                    Subject Marks
                </Typography>

                <Table>
                    <TableHead>
                        <StyledTableRow>
                            <StyledTableCell>Subject</StyledTableCell>
                            <StyledTableCell>Marks</StyledTableCell>
                        </StyledTableRow>
                    </TableHead>

                    <TableBody>
                        {subjectMarks.map((result, index) => {
                            if (!result.subName || !result.marksObtained) return null;
                            return (
                                <StyledTableRow key={index}>
                                    <StyledTableCell>{result.subName.subName}</StyledTableCell>
                                    <StyledTableCell>{result.marksObtained}</StyledTableCell>
                                </StyledTableRow>
                            );
                        })}
                    </TableBody>
                </Table>

                <Box sx={{ textAlign: "center", mt: 3 }}>
                    <Button
                        variant="contained"
                        sx={styles.styledButton}
                        onClick={() => navigate("/Admin/students/student/marks/" + studentID)}
                    >
                        Add Marks
                    </Button>
                </Box>
            </>
        );

        return (
            <>
                {subjectMarks?.length > 0 ? (
                    <>
                        {selectedSection === "table" && renderTableSection()}
                        {selectedSection === "chart" && (
                            <CustomBarChart chartData={subjectMarks} dataKey="marksObtained" />
                        )}

                        <Paper sx={{ position: "fixed", bottom: 0, left: 0, right: 0 }} elevation={4}>
                            <BottomNavigation value={selectedSection} onChange={handleSectionChange} showLabels>
                                <BottomNavigationAction label="Table" value="table" icon={<TableChartIcon />} />
                                <BottomNavigationAction label="Chart" value="chart" icon={<InsertChartIcon />} />
                            </BottomNavigation>
                        </Paper>
                    </>
                ) : (
                    <Button
                        variant="contained"
                        sx={styles.styledButton}
                        onClick={() => navigate("/Admin/students/student/marks/" + studentID)}
                    >
                        Add Marks
                    </Button>
                )}
            </>
        );
    };

    return (
        <>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
                <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
            {loading ? (
                <Container maxWidth="lg" sx={{ mt: 6, textAlign: 'center' }}>
                    <CircularProgress size={60} thickness={4} sx={{ mb: 2 }} />
                    <Typography variant="h6" color="textSecondary">Loading student data...</Typography>
                </Container>
            ) : (
                <Container maxWidth="lg" sx={{ mt: 4, mb: 6 }}>
                    <Box sx={{ mb: 4 }}>
                        <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 1 }}>
                            Student Dashboard
                        </Typography>
                        <Typography variant="subtitle1" color="textSecondary" sx={{ mb: 3 }}>
                            View and manage student information and attendance
                        </Typography>
                    </Box>

                    <TabContext value={value}>
                        <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 4 }}>
                            <TabList 
                                onChange={handleChange} 
                                aria-label="student details tabs"
                                variant="fullWidth"
                                sx={{
                                    '& .MuiTabs-indicator': {
                                        height: 4,
                                        borderRadius: '4px 4px 0 0',
                                    },
                                }}
                            >
                                <Tab 
                                    label={
                                        <Box sx={{ display: 'flex', alignItems: 'center', py: 1 }}>
                                            <PersonIcon sx={{ mr: 1 }} />
                                            <span>Student Details</span>
                                        </Box>
                                    } 
                                    value="1" 
                                />
                                <Tab 
                                    label={
                                        <Box sx={{ display: 'flex', alignItems: 'center', py: 1 }}>
                                            <AssignmentIcon sx={{ mr: 1 }} />
                                            <span>Attendance</span>
                                        </Box>
                                    } 
                                    value="2" 
                                />
                                <Tab label="Marks" value="3" />
                            </TabList>
                        </Box>

                        <Container sx={{ mt: 2, mb: 10 }}>
                            <TabPanel value="1"><StudentDetailsSection loading={loading} /></TabPanel>
                            <TabPanel value="2"><StudentAttendanceSection /></TabPanel>
                            <TabPanel value="3"><StudentMarksSection /></TabPanel>
                        </Container>
                    </TabContext>
                </Container>
            )}

            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </>
    );
};

export default ViewStudent;

const styles = {
    attendanceButton: {
        marginLeft: "10px",
        backgroundColor: "#270843",
        "&:hover": { backgroundColor: "#3f1068" }
    },
    styledButton: {
        mt: 2,
        backgroundColor: "#02250b",
        "&:hover": { backgroundColor: "#106312" }
    }
};
