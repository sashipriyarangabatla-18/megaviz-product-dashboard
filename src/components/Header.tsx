import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Avatar,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";

interface HeaderProps {
  onMenuClick: () => void;
  menuButtonRef: React.RefObject<HTMLButtonElement | null>;
}

function Header({ onMenuClick, menuButtonRef }: HeaderProps) {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        backgroundColor: "#ffffff",
        color: "#172554",
        borderBottom: "1px solid #e5e7eb",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <IconButton
            ref={menuButtonRef}
            aria-label="Open navigation menu"
            onClick={onMenuClick}
            edge="start"
            sx={{
              display: { xs: "inline-flex", md: "none" },
              mr: 1,
              color: "#172554",
            }}
          >
            <MenuIcon />
          </IconButton>

          <Typography variant="h5" sx={{ fontWeight: "bold" }}>
            Product Dashboard
          </Typography>
        </Box>

        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <Avatar sx={{ backgroundColor: "#2563eb" }}>
            S
          </Avatar>

          <Typography sx={{ fontWeight: "medium" }}>
            Admin
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;