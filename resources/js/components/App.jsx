import React, { useState } from 'react';
import { Box, Toolbar, Typography } from '@mui/material';
import Sidebar from '../layout/Sidebar';
import Navbar from '../layout/Navbar';
import DressCatalog from '../pages/DressCatalog';


const drawerWidth = 240;

export default function App() {
    const [mobileOpen, setMobileOpen] = useState(false);
    const handleDrawerToggle = () => setMobileOpen(!mobileOpen);

    return (
        <Box sx={{ display: 'flex' }}>
            {/* Top App Bar */}
            <Navbar onMenuClick={handleDrawerToggle} />

            {/* Sidebar */}
            <Sidebar
                mobileOpen={mobileOpen}
                handleDrawerToggle={handleDrawerToggle}
                drawerWidth={drawerWidth}
            />

            {/* Main Content */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3,
                    backgroundColor: '#fafafa',
                    minHeight: '100vh',
                    width: { sm: `calc(100% - ${drawerWidth}px)` },
                    ml: { sm: `${drawerWidth}px` },
                }}
            >
                <Toolbar />
                <DressCatalog />
            </Box>
        </Box>
    );
}
