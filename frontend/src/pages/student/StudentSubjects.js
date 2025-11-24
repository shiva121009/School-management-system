import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
    BottomNavigation,
    BottomNavigationAction,
    Container,
    Paper,
    Table,
    TableBody,
    TableHead,
    Typography,
    Card,
    CardContent,
    Grid,
} from '@mui/material';
import {
    InsertChart as InsertChartIcon,
    InsertChartOutlined as InsertChartOutlinedIcon,
    TableChart as TableChartIcon,
    TableChartOutlined as TableChartOutlinedIcon
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

import { getUserDetails } from '../../redux/userRelated/userHandle';
import { getSubjectList } from '../../redux/sclassRelated/sclassHandle';
import CustomBarChart from '../../components/CustomBarChart';
import { StyledTableCell, StyledTableRow } from '../../components/styles';

// Framer Motion Animation Variants
const fadeInUp = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5 } },
    exit: { opacity: 0, y: -20, scale: 0.95, transition: { duration: 0.5 } },
};

const StudentSubjects = () => {
    const dispatch = useDispatch();
    const { subjectsList, sclassDetails } = useSelector((state) => state.sclass);
    const { userDetails, currentUser, loading } = useSelector((state) => state.user);

    const [subjectMarks, setSubjectMarks] = useState([]);
    const [selectedSection, setSelectedSection] = useState('table');

    useEffect(() => {
        dispatch(getUserDetails(currentUser._id, "Student"));
    }, [dispatch, currentUser._id]);

    useEffect(() => {
        if (userDetails) setSubjectMarks(userDetails.examResult || []);
    }, [userDetails]);

    useEffect(() => {
        if (!subjectMarks || subjectMarks.length === 0) {
            dispatch(getSubjectList(currentUser.sclassName._id, "ClassSubjects"));
        }
    }, [subjectMarks, dispatch, currentUser.sclassName._id]);

    const handleSectionChange = (event, newSection) => setSelectedSection(newSection);

    // Table Section
    const renderTableSection = () => (
        <motion.div key="table" variants={fadeInUp} initial="hidden" animate="visible" exit="exit">
            <Card sx={{ my: 3, p: 3, boxShadow: 5 }}>
                <CardContent>
                    <Typography variant="h4" align="center" gutterBottom color="primary">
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
                            {subjectMarks.map((result, idx) => {
                                if (!result.subName || result.marksObtained === undefined) return null;
                                return (
                                    <StyledTableRow key={idx} component={motion.tr} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, delay: idx * 0.1 }}>
                                        <StyledTableCell>{result.subName.subName}</StyledTableCell>
                                        <StyledTableCell>{result.marksObtained}</StyledTableCell>
                                    </StyledTableRow>
                                );
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </motion.div>
    );

    // Chart Section
    const renderChartSection = () => (
        <motion.div key="chart" variants={fadeInUp} initial="hidden" animate="visible" exit="exit">
            <Card sx={{ my: 3, p: 3, boxShadow: 5 }}>
                <CardContent>
                    <Typography variant="h4" align="center" gutterBottom color="primary">
                        Marks Chart
                    </Typography>
                    <CustomBarChart chartData={subjectMarks} dataKey="marksObtained" />
                </CardContent>
            </Card>
        </motion.div>
    );

    // Class Details Section
    const renderClassDetailsSection = () => (
        <motion.div key="details" variants={fadeInUp} initial="hidden" animate="visible" exit="exit">
            <Container sx={{ mt: 4 }}>
                <Typography variant="h4" align="center" gutterBottom color="primary">
                    Class Details
                </Typography>
                <Typography variant="h5" gutterBottom>
                    You are currently in Class {sclassDetails?.sclassName}
                </Typography>
                <Typography variant="h6" gutterBottom>
                    Subjects:
                </Typography>
                <Grid container spacing={2}>
                    {subjectsList?.map((subject, idx) => (
                        <Grid item xs={12} sm={6} md={4} key={idx}>
                            <Card sx={{ p: 2, boxShadow: 3, borderRadius: 3, transition: 'all 0.3s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 8px 20px rgba(0,0,0,0.15)' } }}>
                                <Typography variant="subtitle1">
                                    {subject.subName} ({subject.subCode})
                                </Typography>
                            </Card>
                        </Grid>
                    ))}
                </Grid>
            </Container>
        </motion.div>
    );

    return (
        <>
            {loading ? (
                <Typography variant="h5" align="center" mt={5}>
                    Loading...
                </Typography>
            ) : (
                <Container sx={{ mb: 10 }}>
                    <AnimatePresence exitBeforeEnter>
                        {subjectMarks?.length > 0 ? (
                            selectedSection === 'table' ? renderTableSection() : renderChartSection()
                        ) : (
                            renderClassDetailsSection()
                        )}
                    </AnimatePresence>

                    {subjectMarks?.length > 0 && (
                        <Paper
                            sx={{
                                position: 'fixed',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                boxShadow: 5,
                                borderRadius: 0,
                            }}
                            elevation={3}
                        >
                            <BottomNavigation
                                value={selectedSection}
                                onChange={handleSectionChange}
                                showLabels
                            >
                                <BottomNavigationAction
                                    label="Table"
                                    value="table"
                                    icon={selectedSection === 'table' ? <TableChartIcon /> : <TableChartOutlinedIcon />}
                                />
                                <BottomNavigationAction
                                    label="Chart"
                                    value="chart"
                                    icon={selectedSection === 'chart' ? <InsertChartIcon /> : <InsertChartOutlinedIcon />}
                                />
                            </BottomNavigation>
                        </Paper>
                    )}
                </Container>
            )}
        </>
    );
};

export default StudentSubjects;
