import {
  Box,
  Grid,
  Typography,
  Card,
  CardContent,
  Avatar,
  Divider,
} from "@mui/material";

import PersonIcon from "@mui/icons-material/Person";

function Settings() {
  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Typography
        variant="h5"
        sx={{ fontWeight: 700, mb: 1 }}
      >
        Settings
      </Typography>

      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Manage your account information.
      </Typography>

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 6 }}>
          <Card sx={{ borderRadius: 3, height: "100%" }}>
            <CardContent sx={{ p: 3 }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  mb: 3,
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: "#2563eb",
                    width: 50,
                    height: 50,
                  }}
                >
                  <PersonIcon />
                </Avatar>

                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    Profile Information
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    Your account details
                  </Typography>
                </Box>
              </Box>

              <Divider sx={{ mb: 2 }} />

              <Typography variant="body2" color="text.secondary">
                Name
              </Typography>

              <Typography sx={{ fontWeight: 600, mb: 2 }}>
                Dashboard Administrator
              </Typography>

              <Typography variant="body2" color="text.secondary">
                Email
              </Typography>

              <Typography sx={{ fontWeight: 600 }}>
                admin@example.com
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Settings;