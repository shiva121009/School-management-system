import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { authLogout } from '../redux/userRelated/userSlice';
import styled from 'styled-components';

const Logout = () => {
    const currentUser = useSelector(state => state.user.currentUser);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(authLogout());
        navigate('/');
    };

    const handleCancel = () => {
        navigate(-1);
    };

    return (
        <Overlay>
            <LogoutContainer>
                <UserName>Hello, {currentUser?.name || "User"}</UserName>
                <LogoutMessage>Are you sure you want to log out?</LogoutMessage>
                <ButtonContainer>
                    <LogoutButtonLogout onClick={handleLogout}>Log Out</LogoutButtonLogout>
                    <LogoutButtonCancel onClick={handleCancel}>Cancel</LogoutButtonCancel>
                </ButtonContainer>
            </LogoutContainer>
        </Overlay>
    );
};

export default Logout;

// Styled Components

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
`;

const LogoutContainer = styled.div`
  background: linear-gradient(135deg, #d6c1f0, #85769f);
  padding: 40px 30px;
  border-radius: 15px;
  width: 90%;
  max-width: 400px;
  text-align: center;
  box-shadow: 0px 10px 20px rgba(0,0,0,0.3);
  color: #fff;
  animation: fadeIn 0.3s ease-in-out;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const UserName = styled.h1`
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 15px;
`;

const LogoutMessage = styled.p`
  font-size: 18px;
  margin-bottom: 30px;
  line-height: 1.4;
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 15px;
`;

const LogoutButton = styled.button`
  flex: 1;
  padding: 12px 0;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0px 5px 15px rgba(0,0,0,0.2);
  }
`;

const LogoutButtonLogout = styled(LogoutButton)`
  background-color: #ea0606;
  color: #fff;

  &:hover {
    background-color: #c80505;
  }
`;

const LogoutButtonCancel = styled(LogoutButton)`
  background-color: #633c63;
  color: #fff;

  &:hover {
    background-color: #4d2b4d;
  }
`;
