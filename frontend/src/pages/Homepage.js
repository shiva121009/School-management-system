import React from "react";
import { Link } from "react-router-dom";
import { Container, Grid, Button } from "@mui/material";
import styled from "styled-components";
import Students from "../assets/students.svg";
// import { LightPurpleButton } from "../components/buttonStyles";

const Homepage = () => {
  return (
    <PageWrapper>
      <Container maxWidth="lg">
        <Grid container spacing={6} alignItems="center">
          
          {/* Left Image */}
          <Grid item xs={12} md={6}>
            <Illustration src={Students} alt="students" />
          </Grid>

          {/* Right Content */}
          <Grid item xs={12} md={6}>
            <Card>
              <Title>Smart School Management</Title>
              <Subtitle>
                Manage students, teachers, attendance, exams & performance — with a single,
                organized dashboard.
              </Subtitle>

              <ButtonGroup>
                <StyledLink to="/choose">
                  <PrimaryButton>Login</PrimaryButton>
                </StyledLink>

                {/* <StyledLink to="/chooseasguest">
                  <SecondaryButton>Login as Guest</SecondaryButton>
                </StyledLink> */}

                <Subtitle style={{ fontSize: "0.95rem", marginTop: 10 }}>
                  New here?{" "}
                  <Link to="/Adminregister" style={{ color: "#0A66C2", fontWeight: "600" }}>
                    Create Account
                  </Link>
                </Subtitle>
              </ButtonGroup>
            </Card>
          </Grid>
        </Grid>
      </Container>
    </PageWrapper>
  );
};

export default Homepage;

/* Styled Components */

/* Background */
const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  align-items: center;
  background: #f7f9fc;
  background-image: radial-gradient(circle at 20% 20%, #dce9ff 0%, transparent 50%),
                    radial-gradient(circle at 80% 80%, #eaf3ff 0%, transparent 60%);
`;

const Card = styled.div`
  padding: 45px 35px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(14px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
  text-align: center;
`;

const Illustration = styled.img`
  width: 100%;
  max-width: 480px;
  display: block;
  margin: auto;
`;

const Title = styled.h1`
  font-size: 2.6rem;
  font-weight: 800;
  color: #0A2846;
`;

const Subtitle = styled.p`
  font-size: 1.05rem;
  margin-top: 18px;
  color: #4a4a4a;
  line-height: 1.6;
`;

const ButtonGroup = styled.div`
  margin-top: 30px;
`;

const StyledLink = styled(Link)`
  text-decoration: none;
`;

/* Buttons */
const PrimaryButton = styled(Button)`
  && {
    width: 100%;
    padding: 14px;
    background-color: #0A66C2;
    color: white;
    font-weight: 700;
    border-radius: 8px;
    transition: 0.25s;
  }
  &&:hover {
    background-color: #084a8c;
    transform: translateY(-2px);
  }
`;

const SecondaryButton = styled(Button)`
  && {
    width: 100%;
    margin-top: 14px;
    padding: 13px;
    color: #0A66C2;
    border: 2px solid #0A66C2;
    font-weight: 700;
    border-radius: 8px;
    transition: 0.25s;
  }
  &&:hover {
    background-color: #e6f0ff;
    transform: translateY(-2px);
  }
`;
