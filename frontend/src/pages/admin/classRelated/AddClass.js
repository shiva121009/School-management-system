import React, { useEffect, useState } from "react";
import {
  Box, Button, CircularProgress, Stack, TextField, Typography, Card, CardContent, CardHeader
} from "@mui/material";
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addStuff } from '../../../redux/userRelated/userHandle';
import { underControl } from '../../../redux/userRelated/userSlice';
import { BlueButton } from "../../../components/buttonStyles";
import Popup from "../../../components/Popup";
import Classroom from "../../../assets/classroom.png";
import styled from "styled-components";

const AddClass = () => {
  const [sclassName, setSclassName] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const userState = useSelector(state => state.user);
  const { status, currentUser, response, error, tempDetails } = userState;

  const adminID = currentUser._id;
  const address = "Sclass";

  const [loader, setLoader] = useState(false);
  const [message, setMessage] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const fields = {
    sclassName,
    adminID,
  };

  const submitHandler = (event) => {
    event.preventDefault();
    setLoader(true);
    dispatch(addStuff(fields, address));
  };

  useEffect(() => {
    if (status === 'added' && tempDetails) {
      navigate("/Admin/classes/class/" + tempDetails._id);
      dispatch(underControl());
      setLoader(false);
    }
    else if (status === 'failed') {
      setMessage(response);
      setShowPopup(true);
      setLoader(false);
    }
    else if (status === 'error') {
      setMessage("Network Error");
      setShowPopup(true);
      setLoader(false);
    }
  }, [status, navigate, error, response, dispatch, tempDetails]);

  return (
    <>
      <BackgroundContainer>
        <Card sx={{ width: "100%", maxWidth: "520px", borderRadius: 4, boxShadow: 4 }}>
          <CardHeader
            title="Create New Class"
            subheader="Add a class to begin managing students & subjects"
            sx={{
              textAlign: "center",
              background:
                "linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)",
              color: "white",
              borderTopLeftRadius: 14,
              borderTopRightRadius: 14,
              paddingBottom: 2
            }}
          />

          <CardContent>
            <Stack sx={{ alignItems: 'center', mb: 2 }}>
              <img src={Classroom} alt="classroom" style={{ width: '60%' }} />
            </Stack>

            <form onSubmit={submitHandler}>
              <Stack spacing={3}>

                <TextField
                  label="Class Name"
                  variant="outlined"
                  value={sclassName}
                  onChange={(event) => setSclassName(event.target.value)}
                  required
                  fullWidth
                />

                <BlueButton
                  fullWidth
                  size="large"
                  sx={{ mt: 1 }}
                  variant="contained"
                  type="submit"
                  disabled={loader}
                >
                  {loader ? <CircularProgress size={24} color="inherit" /> : "Create Class"}
                </BlueButton>

                <Button fullWidth variant="outlined" onClick={() => navigate(-1)}>
                  Go Back
                </Button>
              </Stack>
            </form>
          </CardContent>
        </Card>
      </BackgroundContainer>

      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </>
  );
};

export default AddClass;

const BackgroundContainer = styled(Box)`
  width: 100%;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
`;
