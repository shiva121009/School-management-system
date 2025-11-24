import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from "react-router-dom";
import {
    Paper, Box, IconButton, Typography, Stack, Skeleton, Card, CardContent,
    ButtonGroup, ClickAwayListener, Grow, Popper, MenuItem, MenuList, Button
} from '@mui/material';
import NoteAddIcon from '@mui/icons-material/NoteAdd';
import DeleteIcon from "@mui/icons-material/Delete";
import { getAllNotices } from '../../../redux/noticeRelated/noticeHandle';
import { deleteUser } from '../../../redux/userRelated/userHandle';
import TableTemplate from '../../../components/TableTemplate';
import { GreenButton, BlueButton, BlackButton } from '../../../components/buttonStyles';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import { KeyboardArrowUp, KeyboardArrowDown, Visibility } from '@mui/icons-material';

const ShowNotices = () => {

    const navigate = useNavigate()
    const dispatch = useDispatch();
    const { noticesList, loading, error, response } = useSelector((state) => state.notice);
    const { currentUser } = useSelector(state => state.user)

    useEffect(() => {
        dispatch(getAllNotices(currentUser._id, "Notice"));
    }, [currentUser._id, dispatch]);

    if (error) {
        console.log(error);
    }

    const deleteHandler = (deleteID, address) => {
        dispatch(deleteUser(deleteID, address))
            .then(() => {
                dispatch(getAllNotices(currentUser._id, "Notice"));
            })
    }

    const noticeColumns = [
        { id: 'title', label: 'Title', minWidth: 170 },
        { id: 'details', label: 'Details', minWidth: 100 },
        { id: 'date', label: 'Date', minWidth: 170 },
    ];

    const noticeRows = noticesList && noticesList.length > 0 && noticesList.map((notice) => {
        const date = new Date(notice.date);
        const dateString = date.toString() !== "Invalid Date" ? date.toISOString().substring(0, 10) : "Invalid Date";
        return {
            title: notice.title,
            details: notice.details,
            date: dateString,
            id: notice._id,
        };
    });

    const NoticeButtonHaver = ({ row }) => {
        const options = ['View Details'];
        const [open, setOpen] = useState(false);
        const anchorRef = React.useRef(null);
        const [selectedIndex, setSelectedIndex] = useState(0);

        const handleClick = () => {
            if (selectedIndex === 0) {
                // View details action
                console.log('Viewing notice:', row.id);
            }
        };

        const handleMenuItemClick = (event, index) => {
            setSelectedIndex(index);
            setOpen(false);
            if (index === 0) {
                // View details action
                console.log('Viewing notice:', row.id);
            }
        };

        const handleToggle = () => setOpen(prev => !prev);
        const handleClose = (event) => {
            if (anchorRef.current && anchorRef.current.contains(event.target)) return;
            setOpen(false);
        };

        return (
            <Stack direction="row" spacing={1} alignItems="center">
                <IconButton onClick={() => deleteHandler(row.id, "Notice")} sx={{ bgcolor: 'error.light', '&:hover': { bgcolor: 'error.main', color: '#fff' } }}>
                    <DeleteIcon />
                </IconButton>

                <BlueButton variant="contained" size="small" onClick={() => console.log('View notice:', row.id)}>
                    <Visibility fontSize="small" sx={{ mr: 0.5 }} /> View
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
            icon: <NoteAddIcon color="primary" />, name: 'Add New Notice',
            action: () => navigate("/Admin/addnotice")
        },
        {
            icon: <DeleteIcon color="error" />, name: 'Delete All Notices',
            action: () => deleteHandler(currentUser._id, "Notices")
        }
    ];

    return (
        <Box sx={{ width: '100%', p: { xs: 2, md: 4 } }}>
            {/* Header Section */}
            <Card elevation={6} sx={{ borderRadius: 4, p: 3, mb: 3, background: "linear-gradient(135deg, #fff 0%, #eef2ff 100%)" }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="center" spacing={2}>
                    <Stack>
                        <Typography variant="h4" fontWeight={800} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                            <NoteAddIcon fontSize="large" /> Notices
                        </Typography>
                        <Typography variant="body1" color="text.secondary">
                            View, manage, and publish important notices and announcements.
                        </Typography>
                    </Stack>

                    <GreenButton variant="contained" startIcon={<NoteAddIcon />} onClick={() => navigate("/Admin/addnotice")}>
                        Add Notice
                    </GreenButton>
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
                        {response ? (
                            <Box sx={{ textAlign: 'center', py: 8 }}>
                                <Typography variant="h6" fontWeight={600} color="text.secondary">No notices added yet</Typography>
                                <GreenButton sx={{ mt: 2 }} onClick={() => navigate('/Admin/addnotice')}>
                                    Add Your First Notice
                                </GreenButton>
                            </Box>
                        ) : (
                            <>
                                {noticeRows && noticeRows.length > 0 ? (
                                    <TableTemplate
                                        buttonHaver={NoticeButtonHaver}
                                        columns={noticeColumns}
                                        rows={noticeRows}
                                    />
                                ) : (
                                    <Box sx={{ textAlign: 'center', py: 8 }}>
                                        <Typography variant="h6" fontWeight={600} color="text.secondary">No notices available</Typography>
                                        <GreenButton sx={{ mt: 2 }} onClick={() => navigate('/Admin/addnotice')}>
                                            Add Notice
                                        </GreenButton>
                                    </Box>
                                )}
                            </>
                        )}
                    </>
                )}
            </Card>

            <SpeedDialTemplate actions={actions} />
        </Box>
    );
};

export default ShowNotices;