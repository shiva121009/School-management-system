import React from 'react';
import styled, { keyframes } from 'styled-components';
import { Card, CardContent, Typography, Avatar, Paper, Divider, Fade } from '@mui/material';
import { useSelector } from 'react-redux';
import { School, Class, Email, Person, Subject } from '@mui/icons-material';

const TeacherProfile = () => {
  const { currentUser, response, error } = useSelector((state) => state.user);

  if (response) { console.log(response) }
  else if (error) { console.log(error) }

  const teachSclass = currentUser.teachSclass
  const teachSubject = currentUser.teachSubject
  const teachSchool = currentUser.school

  return (
    <Fade in={true} timeout={800}>
      <ProfileContainer>
        <ProfileCard>
          <ProfileHeader>
            <ProfileAvatar src={currentUser.profileImage || '/default-avatar.png'} />
            <ProfileName variant="h5">{currentUser.name}</ProfileName>
            <ProfileRole variant="subtitle1">Teacher</ProfileRole>
          </ProfileHeader>
          
          <ProfileContent>
            <InfoItem elevation={2}>
              <Person />
              <InfoText>
                <InfoLabel>Full Name</InfoLabel>
                <InfoValue>{currentUser.name}</InfoValue>
              </InfoText>
            </InfoItem>
            
            <InfoItem elevation={2}>
              <Email />
              <InfoText>
                <InfoLabel>Email Address</InfoLabel>
                <InfoValue>{currentUser.email}</InfoValue>
              </InfoText>
            </InfoItem>
            
            <InfoItem elevation={2}>
              <Class />
              <InfoText>
                <InfoLabel>Class</InfoLabel>
                <InfoValue>{teachSclass?.sclassName || 'Not assigned'}</InfoValue>
              </InfoText>
            </InfoItem>
            
            <InfoItem elevation={2}>
              <Subject />
              <InfoText>
                <InfoLabel>Subject</InfoLabel>
                <InfoValue>{teachSubject?.subName || 'Not assigned'}</InfoValue>
              </InfoText>
            </InfoItem>
            
            <InfoItem elevation={2}>
              <School />
              <InfoText>
                <InfoLabel>School</InfoLabel>
                <InfoValue>{teachSchool?.schoolName || 'Not assigned'}</InfoValue>
              </InfoText>
            </InfoItem>
          </ProfileContent>
        </ProfileCard>
      </ProfileContainer>
    </Fade>
  )
}

export default TeacherProfile

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`;

const ProfileContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 80vh;
  padding: 20px;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
`;

const ProfileCard = styled(Card)`
  width: 100%;
  max-width: 600px;
  border-radius: 15px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  animation: ${fadeIn} 0.6s ease-out;
  
  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
  }
`;

const ProfileHeader = styled.div`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 30px 20px;
  text-align: center;
`;

const ProfileAvatar = styled(Avatar)`
  width: 120px;
  height: 120px;
  margin: 0 auto 15px;
  border: 4px solid white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
`;

const ProfileName = styled(Typography)`
  font-weight: 600 !important;
  margin-bottom: 5px !important;
`;

const ProfileRole = styled(Typography)`
  opacity: 0.9;
  font-weight: 400 !important;
`;

const ProfileContent = styled(CardContent)`
  padding: 30px !important;
`;

const InfoItem = styled(Paper)`
  display: flex;
  align-items: center;
  padding: 12px 20px;
  margin-bottom: 15px;
  border-radius: 10px !important;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  cursor: pointer;
  
  &:hover {
    transform: translateX(5px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  }
  
  svg {
    margin-right: 15px;
    color: #667eea;
  }
`;

const InfoText = styled.div`
  flex: 1;
`;

const InfoLabel = styled(Typography)`
  font-size: 0.8rem !important;
  color: #666;
`;

const InfoValue = styled(Typography)`
  font-weight: 500 !important;
  color: #333;
`;

