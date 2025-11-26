import { Container, Grid, Paper, Box, Typography } from '@mui/material';
import SeeNotice from '../../components/SeeNotice';
import CountUp from 'react-countup';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import Students from "../../assets/img1.png";
import Lessons from "../../assets/subjects.svg";
import Tests from "../../assets/assignment.svg";
import Time from "../../assets/time.svg";
import { getClassStudents, getSubjectDetails } from '../../redux/sclassRelated/sclassHandle';
import styled from 'styled-components';

const TeacherHomePage = () => {
    const dispatch = useDispatch();
    const { currentUser } = useSelector((state) => state.user);
    const { subjectDetails, sclassStudents } = useSelector((state) => state.sclass);

    const classID = currentUser.teachSclass?._id;
    const subjectID = currentUser.teachSubject?._id;

    useEffect(() => {
        if(subjectID) dispatch(getSubjectDetails(subjectID, "Subject"));
        if(classID) dispatch(getClassStudents(classID));
    }, [dispatch, subjectID, classID]);

    const numberOfStudents = sclassStudents?.length || 0;
    const numberOfSessions = subjectDetails?.sessions || 0;

    const stats = [
        { title: "Class Students", value: numberOfStudents, icon: Students, color: "#4caf50" },
        { title: "Total Sessions", value: numberOfSessions, icon: Lessons, color: "#2196f3" },
        // { title: "Tests Taken", value: 24, icon: Tests, color: "#ff9800" },
        // { title: "Total Hours", value: 30, icon: Time, color: "#9c27b0", suffix: "hrs" },
    ];

    return (
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            <Grid container spacing={3}>
                {stats.map((stat, index) => (
                    <Grid item xs={12} md={3} key={index}>
                        <StatCard elevation={3} sx={{ borderTop: `5px solid ${stat.color}` }}>
                            <IconWrapper style={{ backgroundColor: `${stat.color}33` }}>
                                <img src={stat.icon} alt={stat.title} width={40} height={40} />
                            </IconWrapper>
                            <Typography variant="subtitle1" sx={{ fontWeight: 'bold', mt: 1 }}>
                                {stat.title}
                            </Typography>
                            <Typography variant="h4" sx={{ fontWeight: 'bold', mt: 1, color: stat.color }}>
                                <CountUp end={stat.value} duration={2} /> {stat.suffix || ""}
                            </Typography>
                        </StatCard>
                    </Grid>
                ))}

                <Grid item xs={12}>
                    <Paper sx={{ p: 3, display: 'flex', flexDirection: 'column', minHeight: 200 }}>
                        <SeeNotice />
                    </Paper>
                </Grid>
            </Grid>
        </Container>
    )
}

// ---------------- Styled Components ----------------
const StatCard = styled(Paper)`
  padding: 24px 16px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  transition: transform 0.2s, box-shadow 0.2s;
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0,0,0,0.2);
  }
`;

const IconWrapper = styled(Box)`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export default TeacherHomePage;
