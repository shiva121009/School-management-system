import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { getClassDetails, getClassStudents, getSubjectList } from "../../../redux/sclassRelated/sclassHandle";

import {
    Box, Container, Typography, Tab, IconButton, Paper, Divider, Stack,
    Card, CardContent, CardHeader, Skeleton, Fade, Toolbar
} from "@mui/material";

import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";

import { BlueButton, GreenButton, PurpleButton } from "../../../components/buttonStyles";
import TableTemplate from "../../../components/TableTemplate";

import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import DeleteIcon from "@mui/icons-material/Delete";
import PostAddIcon from "@mui/icons-material/PostAdd";

import SpeedDialTemplate from "../../../components/SpeedDialTemplate";
import Popup from "../../../components/Popup";

const ClassDetails = () => {

    const params = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { subjectsList, sclassStudents, sclassDetails, loading, error, response, getresponse } =
        useSelector((state) => state.sclass);

    const classID = params.id;

    useEffect(() => {
        dispatch(getClassDetails(classID, "Sclass"));
        dispatch(getSubjectList(classID, "ClassSubjects"));
        dispatch(getClassStudents(classID));
    }, [dispatch, classID]);

    if (error) console.log(error);

    const [value, setValue] = useState("1");
    const handleChange = (_, nv) => setValue(nv);

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const deleteHandler = () => {
        setMessage("Sorry, delete functionality is currently disabled.");
        setShowPopup(true);
    };

    const subjectColumns = [
        { id: "name", label: "Subject Name", minWidth: 170 },
        { id: "code", label: "Subject Code", minWidth: 100 },
    ];

    const subjectRows = subjectsList?.map((subject) => ({
        name: subject.subName,
        code: subject.subCode,
        id: subject._id,
    }));

    const SubjectsButtonHaver = ({ row }) => (
        <Stack direction="row" spacing={1}>
            <IconButton onClick={() => deleteHandler(row.id, "Subject")}>
                <DeleteIcon color="error" />
            </IconButton>
            <BlueButton
                variant="contained"
                onClick={() => navigate(`/Admin/class/subject/${classID}/${row.id}`)}
            >
                View
            </BlueButton>
        </Stack>
    );

    const subjectActions = [
        {
            icon: <PostAddIcon color="primary" />, name: "Add New Subject",
            action: () => navigate("/Admin/addsubject/" + classID)
        },
        {
            icon: <DeleteIcon color="error" />, name: "Delete All Subjects",
            action: () => deleteHandler()
        }
    ];

    const studentColumns = [
        { id: "name", label: "Name", minWidth: 170 },
        { id: "rollNum", label: "Roll Number", minWidth: 100 }
    ];

    const studentRows = sclassStudents?.map((student) => ({
        name: student.name,
        rollNum: student.rollNum,
        id: student._id
    }));

    const StudentsButtonHaver = ({ row }) => (
        <Stack direction="row" spacing={1}>
            <IconButton onClick={() => deleteHandler(row.id, "Student")}>
                <PersonRemoveIcon color="error" />
            </IconButton>
            <BlueButton variant="contained" onClick={() => navigate("/Admin/students/student/" + row.id)}>
                View
            </BlueButton>
            <PurpleButton
                variant="contained"
                onClick={() => navigate("/Admin/students/student/attendance/" + row.id)}
            >
                Attendance
            </PurpleButton>
        </Stack>
    );

    const studentActions = [
        {
            icon: <PersonAddAlt1Icon color="primary" />, name: "Add New Student",
            action: () => navigate("/Admin/class/addstudents/" + classID)
        },
        {
            icon: <PersonRemoveIcon color="error" />, name: "Delete All Students",
            action: () => deleteHandler()
        }
    ];

    const ClassDetailsSection = () => {
        const numberOfSubjects = subjectsList?.length;
        const numberOfStudents = sclassStudents?.length;

        return (
            <Fade in>
                <Card elevation={5} sx={{ borderRadius: 3 }}>
                    <CardHeader
                        title="Class Overview"
                        titleTypographyProps={{ variant: "h4", fontWeight: 700, textAlign: "center" }}
                        sx={{ backgroundColor: "primary.main", color: "white", borderRadius: "12px 12px 0 0" }}
                    />
                    <CardContent sx={{ p: 4 }}>
                        {loading ? (
                            <>
                                <Skeleton height={50} />
                                <Skeleton height={40} />
                                <Skeleton height={40} width="70%" />
                            </>
                        ) : (
                            <>
                                <Typography variant="h5" fontWeight={600}>
                                    Class Name: {sclassDetails?.sclassName}
                                </Typography>

                                <Typography variant="h6" mt={2}>
                                    Total Subjects: <b>{numberOfSubjects}</b>
                                </Typography>

                                <Typography variant="h6" mt={1} mb={3}>
                                    Total Students: <b>{numberOfStudents}</b>
                                </Typography>

                                <Stack direction="row" spacing={2} mt={2}>
                                    {getresponse && (
                                        <GreenButton onClick={() => navigate("/Admin/class/addstudents/" + classID)}>
                                            Add Students
                                        </GreenButton>
                                    )}
                                    {response && (
                                        <GreenButton onClick={() => navigate("/Admin/addsubject/" + classID)}>
                                            Add Subjects
                                        </GreenButton>
                                    )}
                                </Stack>
                            </>
                        )}
                    </CardContent>
                </Card>
            </Fade>
        );
    };

    return (
        <>
            {loading ? (
                <Typography align="center" mt={10} variant="h5">
                    Loading...
                </Typography>
            ) : (
                <Box>
                    <TabContext value={value}>
                        <Paper elevation={6} sx={{ position: "fixed", top: 0, width: "100%", zIndex: 10 }}>
                            <Toolbar />
                            <TabList centered onChange={handleChange}>
                                <Tab label="Details" value="1" />
                                <Tab label="Subjects" value="2" />
                                <Tab label="Students" value="3" />
                                <Tab label="Teachers" value="4" />
                            </TabList>
                        </Paper>

                        <Container maxWidth="xl" sx={{ mt: "7rem", mb: "4rem" }}>
                            <TabPanel value="1"><ClassDetailsSection /></TabPanel>

                            <TabPanel value="2">
                                {!response ? (
                                    <>
                                        <Card elevation={4} sx={{ borderRadius: 3 }}>
                                            <CardHeader title="Subjects" sx={{ background: "#fafafa" }} />
                                            <CardContent>
                                                <TableTemplate
                                                    buttonHaver={SubjectsButtonHaver}
                                                    columns={subjectColumns}
                                                    rows={subjectRows}
                                                />
                                            </CardContent>
                                        </Card>
                                        <SpeedDialTemplate actions={subjectActions} />
                                    </>
                                ) : (
                                    <Stack alignItems="flex-end">
                                        <GreenButton variant="contained" onClick={() => navigate("/Admin/addsubject/" + classID)}>
                                            Add Subjects
                                        </GreenButton>
                                    </Stack>
                                )}
                            </TabPanel>

                            <TabPanel value="3">
                                {!getresponse ? (
                                    <>
                                        <Card elevation={4} sx={{ borderRadius: 3 }}>
                                            <CardHeader title="Students" sx={{ background: "#fafafa" }} />
                                            <CardContent>
                                                <TableTemplate
                                                    buttonHaver={StudentsButtonHaver}
                                                    columns={studentColumns}
                                                    rows={studentRows}
                                                />
                                            </CardContent>
                                        </Card>
                                        <SpeedDialTemplate actions={studentActions} />
                                    </>
                                ) : (
                                    <Stack alignItems="flex-end">
                                        <GreenButton variant="contained" onClick={() => navigate("/Admin/class/addstudents/" + classID)}>
                                            Add Students
                                        </GreenButton>
                                    </Stack>
                                )}
                            </TabPanel>

                            <TabPanel value="4">
                                <Typography variant="h5" textAlign="center">Teacher Management Coming Soon...</Typography>
                            </TabPanel>
                        </Container>
                    </TabContext>
                </Box>
            )}

            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </>
    );
};

export default ClassDetails;
