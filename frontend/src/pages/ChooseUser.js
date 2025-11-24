import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Grid,
  Paper,
  Container,
  CircularProgress,
  Backdrop,
} from '@mui/material';
import { AccountCircle, School, Group } from '@mui/icons-material';
import styled from 'styled-components';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../redux/userRelated/userHandle';
import Popup from '../components/Popup';

const ChooseUser = ({ visitor }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const password = "zxc";

  const { status, currentUser, currentRole } = useSelector(state => state.user);

  const [loader, setLoader] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const navigateHandler = (user) => {
    if (user === "Admin") {
      if (visitor === "guest") {
        const email = "yogendra@12";
        const fields = { email, password };
        setLoader(true);
        dispatch(loginUser(fields, user));
      } else navigate('/Adminlogin');
    }

    else if (user === "Student") {
      if (visitor === "guest") {
        const rollNum = "1";
        const studentName = "Dipesh Awasthi";
        const fields = { rollNum, studentName, password };
        setLoader(true);
        dispatch(loginUser(fields, user));
      } else navigate('/Studentlogin');
    }

    else if (user === "Teacher") {
      if (visitor === "guest") {
        const email = "tony@12";
        const fields = { email, password };
        setLoader(true);
        dispatch(loginUser(fields, user));
      } else navigate('/Teacherlogin');
    }
  };

  useEffect(() => {
    if (status === 'success' || currentUser !== null) {
      if (currentRole === 'Admin') navigate('/Admin/dashboard');
      else if (currentRole === 'Student') navigate('/Student/dashboard');
      else if (currentRole === 'Teacher') navigate('/Teacher/dashboard');
    }
    else if (status === 'error') {
      setLoader(false);
      setMessage("Network Error");
      setShowPopup(true);
    }
  }, [status, currentRole, navigate, currentUser]);

  return (
    <StyledContainer>
      <Container>
        <Title>Select Your Role</Title>
        <SubTitle>Welcome to Smart Student Management System</SubTitle>

        <Grid container spacing={3} justifyContent="center">
          {/* ADMIN */}
          <Grid item xs={12} sm={6} md={4}>
            <StyledPaper onClick={() => navigateHandler("Admin")}>
              <IconWrapper><AccountCircle fontSize="large" /></IconWrapper>
              <StyledTypography>Admin</StyledTypography>
              <Description>Manage users, system controls & academic data.</Description>
            </StyledPaper>
          </Grid>

          {/* STUDENT */}
          <Grid item xs={12} sm={6} md={4}>
            <StyledPaper onClick={() => navigateHandler("Student")}>
              <IconWrapper><School fontSize="large" /></IconWrapper>
              <StyledTypography>Student</StyledTypography>
              <Description>Access study materials, classes & results.</Description>
            </StyledPaper>
          </Grid>

          {/* TEACHER */}
          <Grid item xs={12} sm={6} md={4}>
            <StyledPaper onClick={() => navigateHandler("Teacher")}>
              <IconWrapper><Group fontSize="large" /></IconWrapper>
              <StyledTypography>Teacher</StyledTypography>
              <Description>Manage subjects, attendance & assignments.</Description>
            </StyledPaper>
          </Grid>
        </Grid>
      </Container>

      {/* Loader */}
      <Backdrop
        sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }}
        open={loader}
      >
        <CircularProgress color="inherit" />
        Please Wait...
      </Backdrop>

      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </StyledContainer>
  );
};

export default ChooseUser;

/* ------------------- MODERN EDUCATION THEME --------------------- */

const StyledContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #e7f1ff 0%, #d9eaff 100%);
  display: flex;
  justify-content: center;
  padding: 3rem 1rem;
`;

const Title = styled.h1`
  text-align: center;
  font-weight: 800;
  font-size: 2.4rem;
  color: #0a2a66;
`;

const SubTitle = styled.p`
  text-align: center;
  font-size: 1rem;
  color: #335;
  margin-bottom: 2.5rem;
  font-weight: 500;
`;

const StyledPaper = styled(Paper)`
  padding: 30px;
  text-align: center;
  cursor: pointer;
  border-radius: 20px;
  background: #ffffff;
  transition: all 0.35s ease;
  border: 1px solid #c9d9ff;

  &:hover {
    transform: translateY(-8px);
    border-color: #0a66c2;
    box-shadow: 0px 12px 28px rgba(10,102,194,0.25);
  }
`;

const IconWrapper = styled.div`
  height: 75px;
  width: 75px;
  margin: auto;
  background: #e1edff;
  color: #0a66c2;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;
`;

const StyledTypography = styled.h2`
  font-size: 1.4rem;
  font-weight: 700;
  color: #0a2a66;
  margin-bottom: 10px;
`;

const Description = styled.p`
  font-size: 0.92rem;
  color: #555;
  width: 90%;
  margin: auto;
  line-height: 1.45;
`;
