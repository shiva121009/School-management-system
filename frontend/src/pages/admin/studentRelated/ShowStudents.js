import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { getAllStudents } from "../../../redux/studentRelated/studentHandle";
import { deleteUser } from "../../../redux/userRelated/userHandle";

import {
    Paper,
    Box,
    IconButton,
    Typography,
    Stack,
    Skeleton,
    Card,
    Button,
    ButtonGroup,
    Grow,
    ClickAwayListener,
    MenuList,
    MenuItem,
    Popper,
} from "@mui/material";

import PersonRemoveIcon from "@mui/icons-material/PersonRemove";
import PersonAddAlt1Icon from "@mui/icons-material/PersonAddAlt1";
import GroupIcon from "@mui/icons-material/Group";
import { BlackButton, BlueButton, GreenButton } from "../../../components/buttonStyles";
import TableTemplate from "../../../components/TableTemplate";
import SpeedDialTemplate from "../../../components/SpeedDialTemplate";
import Popup from "../../../components/Popup";
import { KeyboardArrowUp, KeyboardArrowDown } from "@mui/icons-material";

const ShowStudents = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { studentsList, loading } = useSelector((state) => state.student);
    const { currentUser } = useSelector((state) => state.user);

    useEffect(() => {
        dispatch(getAllStudents(currentUser._id));
    }, [currentUser._id, dispatch]);

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    const deleteHandler = (deleteID, address) => {
        setMessage("Student deleted successfully.");
        setShowPopup(true);
        dispatch(deleteUser(deleteID, address));
    };

    const studentColumns = [
        { id: "name", label: "Name", minWidth: 160 },
        { id: "rollNum", label: "Roll No", minWidth: 100 },
        { id: "sclassName", label: "Class", minWidth: 120 },
    ];

    const studentRows = studentsList?.map((s) => ({
        name: s.name,
        rollNum: s.rollNum,
        sclassName: s.sclassName.sclassName,
        id: s._id,
    }));

    const [selectedClass, setSelectedClass] = useState("All");
    const [searchText, setSearchText] = useState("");

    const classOptions = ["All", ...new Set(studentsList?.map((s) => s.sclassName.sclassName))];

    const filteredRows =
        studentRows?.filter(
            (row) =>
                (selectedClass === "All" || row.sclassName === selectedClass) &&
                (row.name.toLowerCase().includes(searchText.toLowerCase()) ||
                    row.rollNum?.toString().includes(searchText))
        );

    // ---- UPDATED StudentButtonHaver ----
    const StudentButtonHaver = ({ row }) => {
        const options = ["Provide Marks"];
        const [open, setOpen] = useState(false);
        const anchorRef = useRef(null);

        const handleClick = () => navigate("/Admin/students/student/marks/" + row.id);

        const handleToggle = () => setOpen((prev) => !prev);
        const handleClose = (event) => {
            if (anchorRef.current && anchorRef.current.contains(event.target)) return;
            setOpen(false);
        };

        return (
            <Stack direction="row" spacing={1} alignItems="center">


                <BlueButton onClick={() => navigate("/Admin/students/student/" + row.id)} size="small">
                    View
                </BlueButton>
                
                <IconButton
                    onClick={() => deleteHandler(row.id, "Student")}
                    sx={{ bgcolor: "error.light", "&:hover": { bgcolor: "error.main", color: "#fff"  } }}
                >
                    <PersonRemoveIcon />

                </IconButton>


                <ButtonGroup variant="contained" size="small" ref={anchorRef}>
                    {/* <Button onClick={handleClick}>Provide Marks</Button> */}
                    {/* <BlackButton onClick={handleToggle}>
                        {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                    </BlackButton> */}
                </ButtonGroup>

                <Popper open={open} anchorEl={anchorRef.current} transition disablePortal sx={{ zIndex: 2 }}>
                    {({ TransitionProps, placement }) => (
                        <Grow {...TransitionProps} style={{ transformOrigin: "center top" }}>
                            <Paper elevation={4}>
                                <ClickAwayListener onClickAway={handleClose}>
                                    <MenuList>
                                        {options.map((option) => (
                                            <MenuItem key={option} onClick={handleClick}>
                                                {option}
                                            </MenuItem>
                                        ))}
                                    </MenuList>
                                </ClickAwayListener>
                            </Paper>
                        </Grow>
                    )}
                </Popper>
            </Stack>
        );
    };

    const actions = [
        { icon: <PersonAddAlt1Icon />, name: "Add Student", action: () => navigate("/Admin/addstudents") },
    ];

    return (
        <Box sx={{ width: "100%", p: { xs: 2, md: 4 } }}>

            {/* Header */}
            <Card elevation={6} sx={{ borderRadius: 4, p: 3, mb: 3 }}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Stack>
                        <Typography variant="h4" fontWeight={800} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <GroupIcon fontSize="large" /> Students Dashboard
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            Manage students, performance, and academic details
                        </Typography>
                    </Stack>

                    <GreenButton variant="contained" startIcon={<PersonAddAlt1Icon />}
                        onClick={() => navigate("/Admin/addstudents")}>
                        Add Student
                    </GreenButton>
                </Stack>
            </Card>

            {/* Filters */}
            <Card elevation={4} sx={{ borderRadius: 4, p: 2, mb: 3 }}>
                <Stack direction={{ xs: "column", sm: "row" }} spacing={2} alignItems="center">

                    <select
                        value={selectedClass}
                        onChange={(e) => setSelectedClass(e.target.value)}
                        style={{ padding: "8px 12px", borderRadius: 6 }}
                    >
                        {classOptions.map((cls) => (
                            <option key={cls} value={cls}>{cls}</option>
                        ))}
                    </select>

                    <input
                        type="text"
                        placeholder="Search Name / Roll No"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        style={{ padding: "8px 12px", borderRadius: 6, width: 260 }}
                    />
                </Stack>
            </Card>

            {/* Table */}
            <Card elevation={4} sx={{ borderRadius: 4, p: 2 }}>
                {loading ? (
                    <Stack spacing={2}>
                        <Skeleton height={50} />
                        <Skeleton height={50} />
                        <Skeleton height={50} />
                    </Stack>
                ) : (
                    classOptions.filter((cls) => cls !== "All").map((cls) => {
                        const rowsForClass = filteredRows.filter((row) => row.sclassName === cls);

                        return (
                            <Card key={cls} elevation={5} sx={{ mb: 3, p: 2, borderRadius: 3 }}>
                                <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
                                    {cls}
                                </Typography>

                                {rowsForClass.length > 0 ? (
                                    <TableTemplate buttonHaver={StudentButtonHaver} columns={studentColumns} rows={rowsForClass} />
                                ) : (
                                    <Box sx={{ textAlign: "center", py: 4 }}>
                                        <Typography>No students in this class</Typography>
                                    </Box>
                                )}
                            </Card>
                        );
                    })
                )}
            </Card>

            <SpeedDialTemplate actions={actions} />
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default ShowStudents;
