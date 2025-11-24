import React from "react";
import {
  Box,
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";

import HomeIcon from "@mui/icons-material/Home";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import AnnouncementOutlinedIcon from "@mui/icons-material/AnnouncementOutlined";
import ClassOutlinedIcon from "@mui/icons-material/ClassOutlined";
import SupervisorAccountOutlinedIcon from "@mui/icons-material/SupervisorAccountOutlined";
import ReportIcon from "@mui/icons-material/Report";
import AssignmentIcon from "@mui/icons-material/Assignment";

// Reusable styling function
const menuItemStyle = (active) => ({
  mb: "6px",
  borderRadius: "10px",
  backgroundColor: active ? "#E3EDFF" : "transparent",
  color: active ? "#0B57D0" : "#374151",
  "&:hover": {
    backgroundColor: "#F1F5F9",
  },
});

const SideBar = () => {
  const location = useLocation();

  const menuItems = [
    { label: "Dashboard", icon: <HomeIcon />, path: "/Admin/dashboard" },
    { label: "Classes", icon: <ClassOutlinedIcon />, path: "/Admin/classes" },
    { label: "Subjects", icon: <AssignmentIcon />, path: "/Admin/subjects" },
    { label: "Teachers", icon: <SupervisorAccountOutlinedIcon />, path: "/Admin/teachers" },
    { label: "Students", icon: <PersonOutlineIcon />, path: "/Admin/students" },
    { label: "Notices", icon: <AnnouncementOutlinedIcon />, path: "/Admin/notices" },
    { label: "Complaints", icon: <ReportIcon />, path: "/Admin/complains" },
  ];

  const bottomItems = [
    { label: "Profile", icon: <AccountCircleOutlinedIcon />, path: "/Admin/profile" },
    { label: "Logout", icon: <ExitToAppIcon />, path: "/logout" },
  ];

  return (
    <Box
      sx={{
        width: 240,
        background: "#FFFFFF",
        height: "100vh",
        borderRight: "1px solid #E5E7EB",
        p: 2,
        display: "flex",
        flexDirection: "column",
        // position: "fixed",
      }}
    >
      {/* Logo or Title */}
      <Typography
        variant="h6"
        sx={{
          fontWeight: 900,
          fontSize: 24,
          color: "#0F172A",
          textAlign: "center",
          mb: 1,
        }}
      >
         Admin
      </Typography>

      {/* Menu */}
      <List sx={{ flexGrow: 1 }}>
        {menuItems.map((item) => {
          const active = location.pathname.startsWith(item.path);
          return (
            <ListItemButton
              key={item.label}
              component={Link}
              to={item.path}
              sx={menuItemStyle(active)}
            >
              <ListItemIcon sx={{ color: active ? "#0B57D0" : "#6B7280" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>

      <Divider sx={{ my: 2 }} />

      {/* Bottom Section */}
      <List>
        {bottomItems.map((item) => {
          const active = location.pathname.startsWith(item.path);
          return (
            <ListItemButton
              key={item.label}
              component={Link}
              to={item.path}
              sx={menuItemStyle(active)}
            >
              <ListItemIcon sx={{ color: active ? "#0B57D0" : "#6B7280" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          );
        })}
      </List>
    </Box>
  );
};

export default SideBar;
