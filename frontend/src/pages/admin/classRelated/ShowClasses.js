import React, { useEffect, useState } from 'react';
import {
  Box, Card, CardContent, Typography, Stack,
  IconButton, CircularProgress, Skeleton, Button
} from '@mui/material';
import DeleteIcon from "@mui/icons-material/Delete";
import GroupIcon from "@mui/icons-material/Group";
import AddIcon from "@mui/icons-material/Add";
import SchoolIcon from "@mui/icons-material/School";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { deleteUser } from "../../../redux/userRelated/userHandle";
import { getAllSclasses } from "../../../redux/sclassRelated/sclassHandle";
import { GreenButton } from "../../../components/buttonStyles";
import Popup from "../../../components/Popup";

const ShowClasses = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { currentUser } = useSelector(state => state.user);
  const { sclassesList, loading, error } = useSelector(state => state.sclass);
  const adminID = currentUser._id;

  useEffect(() => {
    dispatch(getAllSclasses(adminID, "Sclass"));
  }, [dispatch, adminID]);

  const [showPopup, setShowPopup] = useState(false);
  const [message, setMessage] = useState("");

  const deleteHandler = (deleteID, address) => {
    dispatch(deleteUser(deleteID, address)).then(() => {
      dispatch(getAllSclasses(adminID, "Sclass"));
      setMessage("Class Deleted Successfully");
      setShowPopup(true);
    });
  };

  return (
    <Box sx={{ width: "100%", p: 4 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h3" fontWeight={800}>All Classes</Typography>
        <GreenButton startIcon={<AddIcon />} onClick={() => navigate("/Admin/addclass")}>
          Add New Class
        </GreenButton>
      </Stack>

      {loading && (
        <Stack spacing={2}>
          <Skeleton variant="rounded" height={100} />
          <Skeleton variant="rounded" height={100} />
        </Stack>
      )}

      <Stack direction="row" flexWrap="wrap" gap={3}>
        {sclassesList && sclassesList.map((cls) => (
          <Card
            elevation={6}
            key={cls._id}
            sx={{
              width: { xs: "100%", sm: "45%", md: "30%" },
              borderRadius: 4,
              p: 2,
              background: "linear-gradient(135deg, #ffffff 0%, #e0f2f1 100%)"
            }}
          >
            <CardContent>
              <Typography variant="h4" fontWeight={700}>
                {cls.sclassName}
              </Typography>

              <Typography variant="h6" mt={1}>
                Students: {cls.students?.length || 0}
              </Typography>

              <Stack direction="row" spacing={2} mt={3}>
                <GreenButton
                  startIcon={<GroupIcon />}
                  onClick={() => navigate(`/Admin/classes/class/${cls._id}`)}
                >
                  View Students
                </GreenButton>

                <Button
                  color="error"
                  variant="contained"
                  startIcon={<DeleteIcon />}
                  onClick={() => deleteHandler(cls._id, "Sclass")}
                >
                  Delete
                </Button>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>

      <Popup message={message} setShowPopup={setShowPopup} showPopup={showPopup} />
    </Box>
  );
};

export default ShowClasses;
