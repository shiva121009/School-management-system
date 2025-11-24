import { Container, Grid, Paper, Typography, Box, useTheme, useMediaQuery } from "@mui/material";
import { styled } from '@mui/material/styles';
import SeeNotice from "../../components/SeeNotice";
import Students from "../../assets/img1.png";
import Classes from "../../assets/img2.png";
import Teachers from "../../assets/img3.png";
import Fees from "../../assets/img4.png";
import CountUp from "react-countup";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getAllSclasses } from "../../redux/sclassRelated/sclassHandle";
import { getAllStudents } from "../../redux/studentRelated/studentHandle";
import { getAllTeachers } from "../../redux/teacherRelated/teacherHandle";
import { TrendingUp, School, People, MonetizationOn } from '@mui/icons-material';

const AdminHomePage = () => {
  const dispatch = useDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const { studentsList } = useSelector((state) => state.student);
  const { sclassesList } = useSelector((state) => state.sclass);
  const { teachersList } = useSelector((state) => state.teacher);
  const { currentUser } = useSelector((state) => state.user);

  const adminID = currentUser._id;

  useEffect(() => {
    dispatch(getAllStudents(adminID));
    dispatch(getAllSclasses(adminID, "Sclass"));
    dispatch(getAllTeachers(adminID));
  }, [adminID, dispatch]);

  const stats = [
    { 
      title: "Total Students", 
      value: studentsList?.length || 0, 
      icon: <People sx={{ fontSize: 40, color: theme.palette.primary.main }} />,
      color: theme.palette.primary.light,
      bgColor: `${theme.palette.primary.light}15`
    },
    { 
      title: "Total Classes", 
      value: sclassesList?.length || 0, 
      icon: <School sx={{ fontSize: 40, color: theme.palette.success.main }} />,
      color: theme.palette.success.main,
      bgColor: `${theme.palette.success.light}15`
    },
    { 
      title: "Total Teachers", 
      value: teachersList?.length || 0, 
      icon: <People sx={{ fontSize: 40, color: theme.palette.warning.main }} />,
      color: theme.palette.warning.main,
      bgColor: `${theme.palette.warning.light}15`
    },
    { 
      title: "Fees Collection", 
      value: "00", 
      prefix: "$",
      icon: <MonetizationOn sx={{ fontSize: 40, color: theme.palette.info.main }} />,
      color: theme.palette.info.main,
      bgColor: `${theme.palette.info.light}15`
    }
  ];

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 6, px: isMobile ? 2 : 4 }}>
      <Typography variant="h4" component="h1" sx={{ 
        fontWeight: 700, 
        mb: 4, 
        color: 'text.primary',
        display: 'flex',
        alignItems: 'center',
        gap: 2
      }}>
        <TrendingUp /> Dashboard Overview
      </Typography>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <StatCard 
              elevation={0} 
              sx={{ 
                backgroundColor: stat.bgColor,
                borderLeft: `4px solid ${stat.color}`,
                borderRadius: 2,
                transition: 'all 0.3s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  boxShadow: `0 10px 25px -5px ${stat.bgColor}`,
                }
              }}
            >
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                p: 3
              }}>
                <Box>
                  <Typography 
                    variant="subtitle2" 
                    sx={{ 
                      color: 'text.secondary',
                      fontWeight: 500,
                      mb: 0.5
                    }}
                  >
                    {stat.title}
                  </Typography>
                  <Typography 
                    variant="h4" 
                    sx={{ 
                      color: stat.color,
                      fontWeight: 700,
                      lineHeight: 1.2
                    }}
                  >
                    {stat.prefix || ''}
                    <CountUp 
                      start={0} 
                      end={stat.value} 
                      duration={2.5} 
                      separator=","
                    />
                  </Typography>
                </Box>
                <Box sx={{ 
                  backgroundColor: `${stat.color}15`,
                  borderRadius: '50%',
                  width: 64,
                  height: 64,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {stat.icon}
                </Box>
              </Box>
            </StatCard>
          </Grid>
        ))}
      </Grid>

      {/* Notices Section */}
      <Paper
        sx={{
          p: 3,
          borderRadius: 3,
          boxShadow: '0 4px 24px 0 rgba(0,0,0,0.05)',
          background: theme.palette.background.paper,
          border: `1px solid ${theme.palette.divider}`,
          mb: 4
        }}
      >
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          mb: 3,
          pb: 2,
          borderBottom: `1px solid ${theme.palette.divider}`
        }}>
          <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
            Latest Notices
          </Typography>
          <Typography 
            variant="body2" 
            sx={{ 
              color: 'primary.main', 
              fontWeight: 500,
              cursor: 'pointer',
              '&:hover': {
                textDecoration: 'underline'
              }
            }}
          >
            View All
          </Typography>
        </Box>
        <SeeNotice />
      </Paper>
    </Container>
  );
};

const StatCard = styled(Paper)(({ theme }) => ({
  overflow: 'hidden',
  position: 'relative',
  '&:before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 4,
    background: 'linear-gradient(90deg, #4f46e5 0%, #8b5cf6 100%)',
    opacity: 0,
    transition: 'opacity 0.3s ease'
  },
  '&:hover:before': {
    opacity: 1
  }
}));

export default AdminHomePage;