import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../../../redux/userRelated/userHandle';
import Popup from '../../../components/Popup';
import { underControl } from '../../../redux/userRelated/userSlice';
import { getAllSclasses } from '../../../redux/sclassRelated/sclassHandle';
import { CircularProgress, Box, Paper, Stack, Typography, TextField, MenuItem, Button } from '@mui/material';

const AddStudent = ({ situation }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const params = useParams();

    const { status, currentUser, response } = useSelector(state => state.user);
    const { sclassesList } = useSelector(state => state.sclass);

    const [name, setName] = useState('');
    const [rollNum, setRollNum] = useState('');
    const [password, setPassword] = useState('');
    const [className, setClassName] = useState('');
    const [sclassName, setSclassName] = useState('');

    const adminID = currentUser._id;
    const role = "Student";
    const attendance = [];

    const [showPopup, setShowPopup] = useState(false);
    const [message, setMessage] = useState('');
    const [loader, setLoader] = useState(false);

    useEffect(() => {
        if (situation === "Class") {
            setSclassName(params.id);
        }
    }, [params.id, situation]);

    useEffect(() => {
        dispatch(getAllSclasses(adminID, "Sclass"));
    }, [adminID, dispatch]);

    const changeHandler = (event) => {
        if (event.target.value === 'Select Class') {
            setClassName('');
            setSclassName('');
        } else {
            const selectedClass = sclassesList.find(
                (classItem) => classItem.sclassName === event.target.value
            );
            setClassName(selectedClass.sclassName);
            setSclassName(selectedClass._id);
        }
    }

    const fields = { name, rollNum, password, sclassName, adminID, role, attendance };

    const submitHandler = (event) => {
        event.preventDefault();
        if (!sclassName) {
            setMessage("Please select a class");
            setShowPopup(true);
        } else {
            setLoader(true);
            dispatch(registerUser(fields, role));
        }
    }

    useEffect(() => {
        if (status === 'added') {
            dispatch(underControl());
            navigate(-1);
        } else if (status === 'failed' || status === 'error') {
            setMessage(response || "Network Error");
            setShowPopup(true);
            setLoader(false);
        }
    }, [status, navigate, response, dispatch]);

    return (
        <Box sx={{ maxWidth: 500, mx: 'auto', mt: 5, p: 2 }}>
            <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
                <Typography variant="h5" fontWeight={600} mb={2}>
                    Add Student
                </Typography>
                <Typography variant="body2" color="text.secondary" mb={3}>
                    Fill in the student details below.
                </Typography>
                <Stack spacing={3}>
                    <TextField
                        label="Student Name"
                        variant="outlined"
                        fullWidth
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    {situation === "Student" && (
                        <TextField
                            select
                            label="Class"
                            value={className}
                            onChange={changeHandler}
                            fullWidth
                            required
                        >
                            <MenuItem value="">Select Class</MenuItem>
                            {sclassesList.map((classItem) => (
                                <MenuItem key={classItem._id} value={classItem.sclassName}>
                                    {classItem.sclassName}
                                </MenuItem>
                            ))}
                        </TextField>
                    )}
                    <TextField
                        label="Roll Number"
                        type="number"
                        variant="outlined"
                        fullWidth
                        value={rollNum}
                        onChange={(e) => setRollNum(e.target.value)}
                        required
                    />
                    <TextField
                        label="Password"
                        type="password"
                        variant="outlined"
                        fullWidth
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <Button
                        variant="contained"
                        color="primary"
                        size="large"
                        onClick={submitHandler}
                        disabled={loader}
                        sx={{ py: 1.5 }}
                    >
                        {loader ? <CircularProgress size={24} color="inherit" /> : 'Add Student'}
                    </Button>
                </Stack>
            </Paper>
            <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
        </Box>
    )
}

export default AddStudent;
