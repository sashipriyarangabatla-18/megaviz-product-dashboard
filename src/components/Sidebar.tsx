import { useEffect, useRef } from "react";

import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import Inventory2Icon from "@mui/icons-material/Inventory2";
import CategoryIcon from "@mui/icons-material/Category";
import SettingsIcon from "@mui/icons-material/Settings";

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
}

function Sidebar({
  activePage,
  onNavigate,
  mobileOpen,
  onMobileClose,
  menuButtonRef,
}: SidebarProps) {
  const drawerContentRef = useRef<HTMLDivElement>(null);

  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const removeDrawerFocus = () => {
    const activeElement = document.activeElement;

    if (
      activeElement instanceof HTMLElement &&
      drawerContentRef.current?.contains(activeElement)
    ) {
      activeElement.blur();
    }
  };

  useEffect(() => {
    if (isDesktop && mobileOpen) {
      removeDrawerFocus();
      onMobileClose();
    }
  }, [isDesktop, mobileOpen]);

  const menuItems = [
    { title: "Dashboard", icon: <DashboardIcon /> },
    { title: "Products", icon: <Inventory2Icon /> },
    { title: "Categories", icon: <CategoryIcon /> },
    { title: "Settings", icon: <SettingsIcon /> },
  ];

  const closeMobileDrawer = () => {
    removeDrawerFocus();
    onMobileClose();

    requestAnimationFrame(() => {
      if (!isDesktop) {
        menuButtonRef.current?.focus();
      }
    });
  };

  const handleNavigation = (title: string) => {
    removeDrawerFocus();
    onMobileClose();
    onNavigate(title);
  };

  const sidebarContent = (
    <Box
      ref={drawerContentRef}
      sx={{
        width: 250,
        height: "100%",
        minHeight: "100vh",
        backgroundColor: "#172554",
        color: "#ffffff",
        p: 2,
        boxSizing: "border-box",
      }}
    >
      <Typography
        variant="h5"
        sx={{
          fontWeight: "bold",
          mb: 4,
          mt: 1,
          textAlign: "center",
        }}
      >
        MegaViz
      </Typography>

      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item.title}
            selected={activePage === item.title}
            onClick={() => handleNavigation(item.title)}
            sx={{
              borderRadius: 2,
              mb: 1,
              color: "#ffffff",

              "&:hover": {
                backgroundColor: "#263b70",
              },

              "&.Mui-selected": {
                backgroundColor: "#263b70",
              },

              "&.Mui-selected:hover": {
                backgroundColor: "#334b82",
              },
            }}
          >
            <ListItemIcon
              sx={{
                color: "#ffffff",
                minWidth: 40,
              }}
            >
              {item.icon}
            </ListItemIcon>

            <ListItemText primary={item.title} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <Box
        sx={{
          display: { xs: "none", md: "block" },
          position: "fixed",
          top: 0,
          left: 0,
          width: 250,
          height: "100vh",
          zIndex: 1100,
          overflowY: "auto",
          overflowX: "hidden",
        }}
      >
        {sidebarContent}
      </Box>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileOpen && !isDesktop}
        onClose={closeMobileDrawer}
        ModalProps={{
          keepMounted: true,
          disableRestoreFocus: true,
        }}
        sx={{
          display: { xs: "block", md: "none" },

          "& .MuiDrawer-paper": {
            width: 250,
            boxSizing: "border-box",
            border: "none",
          },
        }}
      >
        {sidebarContent}
      </Drawer>
    </>
  );
}

export default Sidebar;