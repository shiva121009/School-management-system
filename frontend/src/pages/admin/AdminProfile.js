import { useSelector } from "react-redux";
import { Card, CardContent, Typography, Avatar, Box, Divider, Stack, Button } from "@mui/material";
import styled from "styled-components";

const AdminProfile = () => {
  const { currentUser } = useSelector((state) => state.user);

  return (
    <Wrapper>
      <CardContainer>
        <AvatarBox>
          <Avatar
            sx={{
              width: 100,
              height: 100,
              fontSize: "2.5rem",
              bgcolor: "#1976d2",
              transition: "transform 0.3s",
              "&:hover": { transform: "scale(1.1)" },
            }}
          >
            {currentUser.name?.charAt(0).toUpperCase()}
          </Avatar>
          <Typography variant="h5" fontWeight={700} mt={1}>
            {currentUser.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Admin Account
          </Typography>
        </AvatarBox>

        <Divider sx={{ my: 3 }} />

        <CardContent>
          <Stack spacing={2}>
            <InfoRow>
              <Label>Name</Label>
              <Value>{currentUser.name}</Value>
            </InfoRow>

            <InfoRow>
              <Label>Email</Label>
              <Value>{currentUser.email}</Value>
            </InfoRow>

            <InfoRow>
              <Label>School</Label>
              <Value>{currentUser.schoolName}</Value>
            </InfoRow>
          </Stack>
        </CardContent>

        {/* ===== Placeholder for future actions ===== */}
        {/* 
        <Stack direction="row" spacing={2} justifyContent="center" mt={3}>
          <ActionButton variant="contained" color="primary">
            Edit Profile
          </ActionButton>
          <DeleteButton variant="contained" color="error">
            Delete Account
          </DeleteButton>
        </Stack> 
        */}
      </CardContainer>
    </Wrapper>
  );
};

export default AdminProfile;

// -------- Styled Components -------- //

const Wrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px 20px;
  background: #f5f6fa;
  min-height: 90vh;
`;

const CardContainer = styled(Card)`
  width: 100%;
  max-width: 500px;
  padding: 30px;
  border-radius: 20px !important;
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.2);
  background: linear-gradient(145deg, #ffffff 0%, #e8f0ff 100%);
  transition: transform 0.3s;
  &:hover {
    transform: translateY(-5px);
  }
`;

const AvatarBox = styled(Box)`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 10px 0;
`;

const Label = styled(Typography).attrs(() => ({
  variant: "body1",
  fontWeight: 600,
}))`
  color: #555;
`;

const Value = styled(Typography).attrs(() => ({
  variant: "body1",
}))`
  color: #1976d2;
  font-weight: 600;
  text-align: right;
`;

// Optional buttons for future use
const ActionButton = styled(Button)`
  text-transform: none;
  font-weight: 600;
  padding: 8px 20px;
  border-radius: 10px;
  transition: all 0.3s;
  &:hover {
    transform: translateY(-2px);
  }
`;

const DeleteButton = styled(Button)`
  text-transform: none;
  font-weight: 600;
  padding: 8px 20px;
  border-radius: 10px;
  transition: all 0.3s;
  &:hover {
    transform: translateY(-2px);
  }
`;
