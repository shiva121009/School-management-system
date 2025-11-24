import { useState } from "react";
import {
    CssBaseline,
    Box,
    Toolbar,
    List,
    Typography,
    Divider,
    IconButton,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";

import { Navigate, Route, Routes } from "react-router-dom";
import { AppBar, Drawer } from "../../components/styles";

import Logout from "../Logout";
import SideBar from "./SideBar";
import AdminProfile from "./AdminProfile";
import AdminHomePage from "./AdminHomePage";

import AddStudent from "./studentRelated/AddStudent";
import SeeComplains from "./studentRelated/SeeComplains";
import ShowStudents from "./studentRelated/ShowStudents";
import StudentAttendance from "./studentRelated/StudentAttendance";
import StudentExamMarks from "./studentRelated/StudentExamMarks";
import ViewStudent from "./studentRelated/ViewStudent";

import AddNotice from "./noticeRelated/AddNotice";
import ShowNotices from "./noticeRelated/ShowNotices";

import ShowSubjects from "./subjectRelated/ShowSubjects";
import SubjectForm from "./subjectRelated/SubjectForm";
import ViewSubject from "./subjectRelated/ViewSubject";

import AddTeacher from "./teacherRelated/AddTeacher";
import ChooseClass from "./teacherRelated/ChooseClass";
import ChooseSubject from "./teacherRelated/ChooseSubject";
import ShowTeachers from "./teacherRelated/ShowTeachers";
import TeacherDetails from "./teacherRelated/TeacherDetails";

import AddClass from "./classRelated/AddClass";
import ClassDetails from "./classRelated/ClassDetails";
import ShowClasses from "./classRelated/ShowClasses";

import AccountMenu from "../../components/AccountMenu";

const AdminDashboard = () => {
    const [open, setOpen] = useState(true);

    const toggleDrawer = () => setOpen(!open);

    return (
        <Box
            sx={{
                display: "flex",
                minHeight: "100vh",
                background: "linear-gradient(135deg, #FFF1E6, #FDEAD8)",
            }}
        >
            <CssBaseline />

            {/* TOP APP BAR */}
            <AppBar
                position="absolute"
                open={open}
                sx={{
                    background: "#0B57D0",
                    boxShadow: "0px 4px 20px rgba(0,0,0,0.25)",
                    // borderBottomLeftRadius: "16px",
                    borderBottomRightRadius: "16px",
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                }}
            >
                <Toolbar sx={{ pr: 4 }}>
                    <IconButton
                        edge="start"
                        color="inherit"
                        aria-label="open drawer"
                        onClick={toggleDrawer}
                        sx={{
                            marginRight: "36px",
                            ...(open && { display: "none" }),
                        }}
                    >
                        <MenuIcon />
                    </IconButton>

                    <Typography
                        component="h1"
                        variant="h6"
                        sx={{
                            flexGrow: 1,
                            fontWeight: "700",
                            letterSpacing: "1px",
                        }}
                    >
                        Admin Dashboard
                    </Typography>

                    <AccountMenu />
                </Toolbar>
            </AppBar>

            {/* SIDEBAR */}
            <Drawer
                variant="permanent"
                open={open}
                sx={{
                    background: "#2D2A32",
                    color: "white",
                    borderRight: "1px solid rgba(255,255,255,0.1)",
                    transition: ".4s",
                    boxShadow: open
                        ? "6px 0px 18px rgba(0,0,0,0.28)"
                        : "3px 0px 10px rgba(0,0,0,0.18)",
                }}
            >
                <Toolbar
                    sx={{
                        display: "flex",
                        justifyContent: "flex-end",
                        px: 1,
                        background: "rgba(255,255,255,0.08)",
                    }}
                >
                    <IconButton onClick={toggleDrawer} sx={{ color: "white" }}>
                        <ChevronLeftIcon />
                    </IconButton>
                </Toolbar>

                <Divider sx={{ background: "rgba(255,255,255,0.2)" }} />

                <List
                    component="nav"
                    sx={{
                        px: 1,
                        mt: 1,
                        "& .MuiListItem-root:hover": {
                            background: "rgba(255,255,255,0.15)",
                            borderRadius: "12px",
                            transition: ".3s",
                        },
                    }}
                >
                    <SideBar open={open} />
                </List>
            </Drawer>

            {/* MAIN CONTENT */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    mt: 8,
                    minHeight: "100vh",
                    background: "linear-gradient(180deg, #FFF7F0, #FFF1E6)",
                    boxShadow: "inset 0px 0px 12px rgba(0,0,0,0.1)",
                    borderRadius: "14px 0 0 0",
                    transition: ".4s",
                }}
            >
                <Routes>
                    <Route path="/" element={<AdminHomePage />} />
                    <Route path="*" element={<Navigate to="/" />} />

                    <Route path="/Admin/dashboard" element={<AdminHomePage />} />
                    <Route path="/Admin/profile" element={<AdminProfile />} />
                    <Route path="/Admin/complains" element={<SeeComplains />} />

                    {/* Notice */}
                    <Route path="/Admin/addnotice" element={<AddNotice />} />
                    <Route path="/Admin/notices" element={<ShowNotices />} />

                    {/* Subject */}
                    <Route path="/Admin/subjects" element={<ShowSubjects />} />
                    <Route path="/Admin/subjects/subject/:classID/:subjectID" element={<ViewSubject />} />
                    <Route path="/Admin/subjects/chooseclass" element={<ChooseClass situation="Subject" />} />
                    <Route path="/Admin/addsubject/:id" element={<SubjectForm />} />

                    {/* Class */}
                    <Route path="/Admin/addclass" element={<AddClass />} />
                    <Route path="/Admin/classes" element={<ShowClasses />} />
                    <Route path="/Admin/classes/class/:id" element={<ClassDetails />} />
                    <Route path="/Admin/class/addstudents/:id" element={<AddStudent situation="Class" />} />

                    {/* Student */}
                    <Route path="/Admin/addstudents" element={<AddStudent situation="Student" />} />
                    <Route path="/Admin/students" element={<ShowStudents />} />
                    <Route path="/Admin/students/student/:id" element={<ViewStudent />} />
                    <Route path="/Admin/students/student/attendance/:id" element={<StudentAttendance situation="Student" />} />
                    <Route path="/Admin/students/student/marks/:id" element={<StudentExamMarks situation="Student" />} />

                    {/* Teacher */}
                    <Route path="/Admin/teachers" element={<ShowTeachers />} />
                    <Route path="/Admin/teachers/teacher/:id" element={<TeacherDetails />} />
                    <Route path="/Admin/teachers/chooseclass" element={<ChooseClass situation="Teacher" />} />
                    <Route path="/Admin/teachers/choosesubject/:id" element={<ChooseSubject situation="Norm" />} />
                    <Route path="/Admin/teachers/choosesubject/:classID/:teacherID" element={<ChooseSubject situation="Teacher" />} />
                    <Route path="/Admin/teachers/addteacher/:id" element={<AddTeacher />} />

                    <Route path="/logout" element={<Logout />} />
                </Routes>
            </Box>
        </Box>
    );
};

export default AdminDashboard;
