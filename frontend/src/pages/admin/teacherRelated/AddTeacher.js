import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { getSubjectDetails } from '../../../redux/sclassRelated/sclassHandle';
import Popup from '../../../components/Popup';
import { registerUser } from '../../../redux/userRelated/userHandle';
import { underControl } from '../../../redux/userRelated/userSlice';
import { CircularProgress, Box, Typography, TextField, Stack } from '@mui/material';
import styled from 'styled-components';
import { PurpleButton } from '../../../components/buttonStyles';

const AddTeacher = () => {
  const params = useParams()
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const subjectID = params.id

  const { status, response, error } = useSelector(state => state.user);
  const { subjectDetails } = useSelector((state) => state.sclass);

  useEffect(() => {
    dispatch(getSubjectDetails(subjectID, "Subject"));
  }, [dispatch, subjectID]);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('')

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");
  const [loader, setLoader] = useState(false)

  const role = "Teacher"
  const school = subjectDetails && subjectDetails.school
  const teachSubject = subjectDetails && subjectDetails._id
  const teachSclass = subjectDetails && subjectDetails.sclassName && subjectDetails.sclassName._id

  const fields = { name, email, password, role, school, teachSubject, teachSclass }

  const submitHandler = (event) => {
    event.preventDefault()
    setLoader(true)
    dispatch(registerUser(fields, role))
  }

  useEffect(() => {
    if (status === 'added') {
      dispatch(underControl())
      navigate("/Admin/teachers")
    }
    else if (status === 'failed') {
      setMessage(response)
      setShowPopup(true)
      setLoader(false)
    }
    else if (status === 'error') {
      setMessage("Network Error")
      setShowPopup(true)
      setLoader(false)
    }
  }, [status, navigate, error, response, dispatch]);

  return (
    <Wrapper>
      <FormCard>
        <Typography variant="h4" textAlign="center" mb={3} fontWeight={700} sx={{ color: '#1976d2' }}>
          Add Teacher
        </Typography>

        <Box mb={3}>
          <Typography variant="body1" sx={{ mb: 0.5 }}>
            <strong>Subject:</strong> {subjectDetails?.subName || "Loading..."}
          </Typography>
          <Typography variant="body1">
            <strong>Class:</strong> {subjectDetails?.sclassName?.sclassName || "Loading..."}
          </Typography>
        </Box>

        <form onSubmit={submitHandler}>
          <Stack spacing={3}>
            <StyledTextField
              label="Name"
              placeholder="Enter teacher's name..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
              required
            />

            <StyledTextField
              label="Email"
              placeholder="Enter teacher's email..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              type="email"
              fullWidth
              required
            />

            <StyledTextField
              label="Password"
              placeholder="Enter teacher's password..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              type="password"
              fullWidth
              required
            />

            <AnimatedButton
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={loader}
            >
              {loader ? <CircularProgress size={24} color="inherit" /> : "Register"}
            </AnimatedButton>
          </Stack>
        </form>
      </FormCard>

      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </Wrapper>
  )
}

export default AddTeacher;

// -------- Styled Components -------- //

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding: 50px 20px;
  background: linear-gradient(135deg, #e0f7fa 0%, #ffffff 100%);
  min-height: 90vh;
`;

const FormCard = styled.div`
  width: 100%;
  max-width: 500px;
  padding: 35px 30px;
  border-radius: 25px;
  background: #ffffff;
  box-shadow: 0px 15px 30px rgba(0, 0, 0, 0.12);
  transition: all 0.4s ease;
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0px 20px 40px rgba(0, 0, 0, 0.15);
  }
`;

const StyledTextField = styled(TextField)`
  & label.Mui-focused {
    color: #1976d2;
  }
  & .MuiOutlinedInput-root {
    &.Mui-focused fieldset {
      border-color: #1976d2;
    }
  }
`;

const AnimatedButton = styled(PurpleButton)`
  position: relative;
  transition: all 0.3s ease;
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 20px rgba(25, 118, 210, 0.4);
  }
`;
