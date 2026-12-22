import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box
} from '@mui/material';

import './Navbar.css';

function Navbar() {
  return (
    <AppBar position="static" className="navbar" elevation={0}>
      <Toolbar className="navbar-toolbar">

        <Typography className="navbar-logo">
          Financial Hub
        </Typography>

        <Button className="navbar-link">Home</Button>
        <Button className="navbar-link">New Import</Button>
        <Button className="navbar-link">Column Sets</Button>
        <Button className="navbar-link">Admin</Button>

        <Box sx={{ flexGrow: 1 }} />

        <Typography className="navbar-user">
          John Smith
        </Typography>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;