import {
    AppBar,
    Toolbar,
    Typography,
    Button,
    Box
} from '@mui/material';

function Navbar() {

    return (
        <AppBar position="static" color="inherit" elevation={0}>
            <Toolbar>

                <Typography variant="h6" fontWeight="bold">
                    Financial Hub
                </Typography>

                <Button color="inherit">Home</Button>
                <Button color="inherit">New Import</Button>
                <Button color="inherit">Column Sets</Button>
                <Button color="inherit">Column Definition</Button>
                <Button color="inherit">Admin Panel</Button>

                <Box sx={{ flexGrow: 1 }} />

                <Typography variant="body2">
                    John Smith
                </Typography>

            </Toolbar>
        </AppBar>
    );
}

export default Navbar;