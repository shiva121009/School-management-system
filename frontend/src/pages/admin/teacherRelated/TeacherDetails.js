import React, { useEffect } from 'react';
import { getTeacherDetails } from '../../../redux/teacherRelated/teacherHandle';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

import {
    Box,
    Button,
    Card,
    CardContent,
    Container,
    Divider,
    Typography,
    CircularProgress,
    Avatar
} from '@mui/material';

import PersonIcon from "@mui/icons-material/Person";
import SchoolIcon from '@mui/icons-material/School';
import MenuBookIcon from '@mui/icons-material/MenuBook';

const TeacherDetails = () => {

    const navigate = useNavigate();
    const params = useParams();
    const dispatch = useDispatch();
    const { loading, teacherDetails, error } = useSelector((state) => state.teacher);

    const teacherID = params.id;

    useEffect(() => {
        dispatch(getTeacherDetails(teacherID));
    }, [dispatch, teacherID]);

    if (error) {
        console.log(error);
    }

    const isSubjectNamePresent = teacherDetails?.teachSubject?.subName;

    const handleAddSubject = () => {
        navigate(`/Admin/teachers/choosesubject/${teacherDetails?.teachSclass?._id}/${teacherDetails?._id}`);
    };

    return (
        <>
            {loading ? (
                <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", height: "70vh" }}>
                    <CircularProgress size={60} />
                </Box>
            ) : (
                <Container maxWidth="sm" sx={{ mt: 7 }}>
                    <Card elevation={6} sx={{ borderRadius: 4, p: 2, background: "linear-gradient(135deg, #ffffff 0%, #eef2ff 100%)" }}>
                        <CardContent>

                            <Box sx={{ display: "flex", justifyContent: "center", mb: 2 }}>
                                <Avatar sx={{ bgcolor: "#3f51b5", width: 80, height: 80 }}>
                                    <PersonIcon sx={{ fontSize: 45 }} />
                                </Avatar>
                            </Box>

                            <Typography
                                variant="h4"
                                align="center"
                                sx={{ fontWeight: 800, letterSpacing: 1, mb: 2 }}
                            >
                                Teacher Profile
                            </Typography>

                            <Divider sx={{ mb: 3 }} />

                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                👤 Teacher Name:
                                <span style={{ fontWeight: 400 }}> {teacherDetails?.name}</span>
                            </Typography>

                            <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                <SchoolIcon sx={{ fontSize: 22, mr: 1 }} />
                                Class Assigned:
                                <span style={{ fontWeight: 400 }}> {teacherDetails?.teachSclass?.sclassName}</span>
                            </Typography>

                            {isSubjectNamePresent ? (
                                <>
                                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                        <MenuBookIcon sx={{ fontSize: 22, mr: 1 }} />
                                        Subject:
                                        <span style={{ fontWeight: 400 }}> {teacherDetails?.teachSubject?.subName}</span>
                                    </Typography>

                                    <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>
                                        🎯 Sessions:
                                        <span style={{ fontWeight: 400 }}> {teacherDetails?.teachSubject?.sessions}</span>
                                    </Typography>
                                </>
                            ) : (
                                <Box sx={{ mt: 3, textAlign: "center" }}>
                                    <Button
                                        variant="contained"
                                        color="primary"
                                        size="large"
                                        sx={{
                                            px: 5,
                                            py: 1.3,
                                            fontSize: "1rem",
                                            borderRadius: 3,
                                            fontWeight: 700,
                                            textTransform: "none",
                                            backgroundColor: "#3f51b5"
                                        }}
                                        onClick={handleAddSubject}
                                    >
                                        Assign Subject
                                    </Button>
                                </Box>
                            )}

                        </CardContent>
                    </Card>
                </Container>
            )}
        </>
    );
};

export default TeacherDetails;
