import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import { getSubjectList } from '../../../redux/sclassRelated/sclassHandle';
import { deleteUser } from '../../../redux/userRelated/userHandle';
import PostAddIcon from '@mui/icons-material/PostAdd';
import DeleteIcon from "@mui/icons-material/Delete";
import {
    Paper,
    Box,
    IconButton,
    Typography,
    Stack,
    Skeleton,
    Card,
    CardContent,
    ButtonGroup,
    Button,
    ClickAwayListener,
    Grow,
    Popper,
    MenuItem,
    MenuList,
    TextField,
    FormControl,
    InputLabel,
    Select,
    TablePagination,
} from '@mui/material';
import TableTemplate from '../../../components/TableTemplate';
import { BlueButton, GreenButton, BlackButton } from '../../../components/buttonStyles';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';
import { KeyboardArrowUp, KeyboardArrowDown } from '@mui/icons-material';

const ShowSubjects = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { subjectsList, loading, error, response } = useSelector((state) => state.sclass);
    const { currentUser } = useSelector((state) => state.user);

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState("");

    // New states for search / filter / pagination
    const [searchText, setSearchText] = useState("");
    const [selectedClass, setSelectedClass] = useState("All");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(10);

    useEffect(() => {
        if (currentUser?._id) {
            dispatch(getSubjectList(currentUser._id, "AllSubjects"));
        }
    }, [currentUser?._id, dispatch]);

    if (error) console.error(error);

    const deleteHandler = (deleteID, address) => {
        setMessage("Subject Deleted successfully.");
        setShowPopup(true);

        // Uncomment below to enable actual deletion
        dispatch(deleteUser(deleteID, address))
            .then(() => dispatch(getSubjectList(currentUser._id, "AllSubjects")));
    };

    const subjectColumns = [
        { id: 'subName', label: 'Sub Name', minWidth: 170 },
        { id: 'sessions', label: 'Sessions', minWidth: 170 },
        { id: 'sclassName', label: 'Class', minWidth: 170 },
    ];

    const subjectRows = Array.isArray(subjectsList)
        ? subjectsList.map((subject) => ({
            subName: subject.subName,
            sessions: subject.sessions,
            sclassName: subject.sclassName?.sclassName || "N/A",
            sclassID: subject.sclassName?._id,
            id: subject._id,
        }))
        : [];

    // derive class options from subjectRows
    const classOptions = useMemo(() => {
        const setNames = new Set();
        subjectRows.forEach(r => {
            if (r.sclassName) setNames.add(r.sclassName);
        });
        return ["All", ...Array.from(setNames)];
    }, [subjectRows]);

    // filtered rows by search + class
    const filteredRows = useMemo(() => {
        const q = searchText.trim().toLowerCase();
        return subjectRows.filter(row => {
            const matchClass = selectedClass === "All" ? true : row.sclassName === selectedClass;
            const matchSearch = !q
                || (row.subName && row.subName.toLowerCase().includes(q))
                || (row.sessions !== undefined && String(row.sessions).includes(q));
            return matchClass && matchSearch;
        });
    }, [subjectRows, searchText, selectedClass]);

    // pagination: slice filteredRows
    const paginatedRows = useMemo(() => {
        const start = page * rowsPerPage;
        return filteredRows.slice(start, start + rowsPerPage);
    }, [filteredRows, page, rowsPerPage]);

    // reset page when filters change
    useEffect(() => {
        setPage(0);
    }, [searchText, selectedClass, rowsPerPage]);

    const SubjectsButtonHaver = ({ row }) => {
        const options = ['View Details'];
        const [open, setOpen] = React.useState(false);
        const anchorRef = React.useRef(null);
        const [selectedIndex, setSelectedIndex] = React.useState(0);

        const handleClick = () => {
            if (selectedIndex === 0) {
                navigate(`/Admin/subjects/subject/${row.sclassID}/${row.id}`);
            }
        };

        const handleMenuItemClick = (event, index) => {
            setSelectedIndex(index);
            setOpen(false);
            if (index === 0) {
                navigate(`/Admin/subjects/subject/${row.sclassID}/${row.id}`);
            }
        };

        const handleToggle = () => setOpen(prev => !prev);
        const handleClose = (event) => {
            if (anchorRef.current && anchorRef.current.contains(event.target)) return;
            setOpen(false);
        };

        return (
            <Stack direction="row" spacing={1} alignItems="center">
                <IconButton onClick={() => deleteHandler(row.id, "Subject")} sx={{ bgcolor: 'error.light', '&:hover': { bgcolor: 'error.main', color: '#fff' } }}>
                    <DeleteIcon />
                </IconButton>

                <BlueButton variant="contained" size="small" onClick={() => navigate(`/Admin/subjects/subject/${row.sclassID}/${row.id}`)}>
                    View
                </BlueButton>

                <ButtonGroup variant="contained" size="small" ref={anchorRef}>
                    <Button onClick={handleClick}>{options[selectedIndex]}</Button>
                    <BlackButton
                        aria-controls={open ? 'split-button-menu' : undefined}
                        aria-expanded={open ? 'true' : undefined}
                        aria-haspopup="menu"
                        onClick={handleToggle}
                    >
                        {open ? <KeyboardArrowUp /> : <KeyboardArrowDown />}
                    </BlackButton>
                </ButtonGroup>

                <Popper open={open} anchorEl={anchorRef.current} role={undefined} transition disablePortal sx={{ zIndex: 1 }}>
                    {({ TransitionProps, placement }) => (
                        <Grow {...TransitionProps} style={{ transformOrigin: placement === 'bottom' ? 'center top' : 'center bottom' }}>
                            <Paper elevation={3}>
                                <ClickAwayListener onClickAway={handleClose}>
                                    <MenuList id="split-button-menu" autoFocusItem>
                                        {options.map((option, index) => (
                                            <MenuItem
                                                key={option}
                                                selected={index === selectedIndex}
                                                onClick={(event) => handleMenuItemClick(event, index)}
                                            >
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
        {
            icon: <PostAddIcon color="primary" />,
            name: 'Add New Subject',
            action: () => navigate("/Admin/subjects/chooseclass")
        },
        {
            icon: <DeleteIcon color="error" />,
            name: 'Delete All Subjects',
            action: () => deleteHandler(currentUser?._id, "Subjects")
        }
    ];

    return (
        <Box sx={{ width: '100%', p: { xs: 2, md: 4 } }}>
            {/* Header Section */}
            <Card elevation={6} sx={{ borderRadius: 4, p: 3, mb: 3, background: "linear-gradient(135deg, #fff 0%, #eef2ff 100%)" }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="center" spacing={2}>
                    <Stack>
                        <Typography variant="h4" fontWeight={800} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <PostAddIcon fontSize="large" /> Subjects
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            View, manage, and track subject information and assignments.
                        </Typography>
                    </Stack>

                    <GreenButton variant="contained" startIcon={<PostAddIcon />} onClick={() => navigate('/Admin/subjects/chooseclass')}>
                        Add Subject
                    </GreenButton>
                </Stack>
            </Card>

            {/* Filter + Search Section */}
            <Card elevation={4} sx={{ borderRadius: 4, p: 2, mb: 3 }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
                    <TextField
                        size="small"
                        placeholder="Search by subject name or sessions"
                        value={searchText}
                        onChange={(e) => setSearchText(e.target.value)}
                        sx={{ minWidth: 240 }}
                    />

                    <FormControl size="small" sx={{ minWidth: 200 }}>
                        <InputLabel id="class-filter-label">Class</InputLabel>
                        <Select
                            labelId="class-filter-label"
                            label="Class"
                            value={selectedClass}
                            onChange={(e) => setSelectedClass(e.target.value)}
                        >
                            {classOptions.map(cls => (
                                <MenuItem key={cls} value={cls}>{cls}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>

                    <Box sx={{ ml: 'auto', display: 'flex', gap: 1 }}>
                        <Button onClick={() => { setSearchText(''); setSelectedClass('All'); setPage(0); }}>Reset</Button>
                    </Box>
                </Stack>
            </Card>

            {/* Table Section */}
            <Card elevation={4} sx={{ borderRadius: 4, p: 2 }}>
                {loading ? (
                    <Stack spacing={1}>
                        <Skeleton variant="rectangular" height={50} />
                        <Skeleton variant="rectangular" height={50} />
                        <Skeleton variant="rectangular" height={50} />
                    </Stack>
                ) : (
                    <>
                        {filteredRows.length === 0 ? (
                            <Box sx={{ textAlign: 'center', py: 8 }}>
                                <Typography variant="h6" fontWeight={600} color="text.secondary">No subjects found</Typography>
                                <GreenButton sx={{ mt: 2 }} onClick={() => navigate('/Admin/subjects/chooseclass')}>
                                    Add Subjects
                                </GreenButton>
                            </Box>
                        ) : (
                            <>
                                <TableTemplate
                                    buttonHaver={SubjectsButtonHaver}
                                    columns={subjectColumns}
                                    rows={paginatedRows}
                                />

                                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
                                    <TablePagination
                                        component="div"
                                        count={filteredRows.length}
                                        page={page}
                                        onPageChange={(e, newPage) => setPage(newPage)}
                                        rowsPerPage={rowsPerPage}
                                        onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
                                        rowsPerPageOptions={[5, 10, 25, 50]}
                                    />
                                </Box>
                            </>
                        )}
                    </>
                )}
            </Card>

            <SpeedDialTemplate actions={actions} />
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    );
};

export default ShowSubjects;
