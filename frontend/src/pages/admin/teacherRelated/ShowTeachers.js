import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAllTeachers } from '../../../redux/teacherRelated/teacherHandle';
import { deleteUser } from '../../../redux/userRelated/userHandle';
import {
  Paper,
  Box,
  IconButton,
  Typography,
  Button,
  Stack,
  Skeleton,
  Card,
  CardContent,
  ButtonGroup,
  ClickAwayListener,
  Grow,
  Popper,
  MenuItem,
  MenuList,
} from '@mui/material';
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import PersonAddAlt1Icon from '@mui/icons-material/PersonAddAlt1';
import { BlueButton, GreenButton, BlackButton } from '../../../components/buttonStyles';
import SpeedDialTemplate from '../../../components/SpeedDialTemplate';
import Popup from '../../../components/Popup';
import TableTemplate from '../../../components/TableTemplate';
import { KeyboardArrowUp, KeyboardArrowDown } from '@mui/icons-material';

const ShowTeachers = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { teachersList, loading, error, response } = useSelector((state) => state.teacher);
  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    dispatch(getAllTeachers(currentUser._id));
  }, [currentUser._id, dispatch]);

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState('');

  const deleteHandler = (deleteID, address) => {
    setMessage('Teacher Deleted successfully.');
    setShowPopup(true);
    dispatch(deleteUser(deleteID, address)).then(() => {
      dispatch(getAllTeachers(currentUser._id));
    });
  };

  const teacherColumns = [
    { id: 'name', label: 'Name', minWidth: 170 },
    { id: 'teachSubject', label: 'Subject', minWidth: 100 },
    { id: 'teachSclass', label: 'Class', minWidth: 170 },
  ];

  const teacherRows = teachersList && teachersList.length > 0 && teachersList.map((teacher) => ({
    name: teacher.name,
    teachSubject: teacher.teachSubject?.subName || null,
    teachSclass: teacher.teachSclass?.sclassName || 'Not assigned',
    teachSclassID: teacher.teachSclass?._id || null,
    id: teacher._id,
  }));

  const TeacherButtonHaver = ({ row }) => {
    const options = ['Assign Subject', 'View Details'];
    const [open, setOpen] = React.useState(false);
    const anchorRef = React.useRef(null);
    const [selectedIndex, setSelectedIndex] = React.useState(0);

    const handleClick = () => {
      if (selectedIndex === 0 && row.teachSclassID) {
        navigate(`/Admin/teachers/choosesubject/${row.teachSclassID}/${row.id}`);
      } else if (selectedIndex === 1) {
        navigate(`/Admin/teachers/teacher/${row.id}`);
      }
    };

    const handleMenuItemClick = (event, index) => {
      setSelectedIndex(index);
      setOpen(false);
      if (index === 0 && row.teachSclassID) {
        navigate(`/Admin/teachers/choosesubject/${row.teachSclassID}/${row.id}`);
      } else if (index === 1) {
        navigate(`/Admin/teachers/teacher/${row.id}`);
      }
    };

    const handleToggle = () => setOpen(prev => !prev);
    const handleClose = (event) => {
      if (anchorRef.current && anchorRef.current.contains(event.target)) return;
      setOpen(false);
    };

    return (
      <Stack direction="row" spacing={1} alignItems="center">
        <IconButton onClick={() => deleteHandler(row.id, "Teacher")} sx={{ bgcolor: 'error.light', '&:hover': { bgcolor: 'error.main', color: '#fff' } }}>
          <PersonRemoveIcon />
        </IconButton>

        <BlueButton variant="contained" size="small" onClick={() => navigate(`/Admin/teachers/teacher/${row.id}`)}>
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
                        disabled={index === 0 && !row.teachSclassID}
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
      icon: <PersonAddAlt1Icon color="primary" />,
      name: 'Add New Teacher',
      action: () => navigate('/Admin/teachers/chooseclass'),
    },
    {
      icon: <PersonRemoveIcon color="error" />,
      name: 'Delete All Teachers',
      action: () => deleteHandler(currentUser._id, 'Teachers'),
    },
  ];

  return (
    <Box sx={{ width: '100%', p: { xs: 2, md: 4 } }}>
      {/* Header Section */}
      <Card elevation={6} sx={{ borderRadius: 4, p: 3, mb: 3, background: "linear-gradient(135deg, #fff 0%, #eef2ff 100%)" }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems="center" spacing={2}>
          <Stack>
            <Typography variant="h4" fontWeight={800} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <PersonAddAlt1Icon fontSize="large" /> Teachers
            </Typography>
            <Typography variant="body1" color="text.secondary">
              View, manage, and track teacher information and assignments.
            </Typography>
          </Stack>

          <GreenButton variant="contained" startIcon={<PersonAddAlt1Icon />} onClick={() => navigate('/Admin/teachers/chooseclass')}>
            Add Teacher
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
            {Array.isArray(teacherRows) && teacherRows.length > 0 ? (
              <TableTemplate buttonHaver={TeacherButtonHaver} columns={teacherColumns} rows={teacherRows} />
            ) : (
              <Box sx={{ textAlign: 'center', py: 8 }}>
                <Typography variant="h6" fontWeight={600} color="text.secondary">No teachers available</Typography>
                <GreenButton sx={{ mt: 2 }} onClick={() => navigate('/Admin/teachers/chooseclass')}>
                  Add Teachers
                </GreenButton>
              </Box>
            )}
          </>
        )}
      </Card>

      <SpeedDialTemplate actions={actions} />
      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </Box>
  );
};

export default ShowTeachers;
