import React, { useState } from 'react';
import {
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Box,
    Typography,
    Divider,
    Collapse,
} from '@mui/material';
import {
    Dashboard as DashboardIcon,
    Inventory as InventoryIcon,
    Category as CategoryIcon,
    ExpandLess,
    ExpandMore,
    AccountCircle as AccountCircleIcon,
    Settings as SettingsIcon,
} from '@mui/icons-material';
import { NavLink } from 'react-router-dom';

const drawerWidth = 240;

export default function Sidebar({ mobileOpen, handleDrawerToggle }) {
    const [openSubmenu, setOpenSubmenu] = useState(null);

    const handleSubmenuToggle = (menu) => {
        setOpenSubmenu(openSubmenu === menu ? null : menu);
    };

    const drawerContent = (
        <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <Toolbar />

            <List>
                {/* Dashboard */}
                <ListItemButton
                    component={NavLink}
                    to="/"
                    sx={{
                        '&.active': { backgroundColor: 'action.selected', fontWeight: 600 },
                    }}
                >
                    <ListItemIcon>
                        <DashboardIcon />
                    </ListItemIcon>
                    <ListItemText primary="Dashboard" />
                </ListItemButton>

                {/* Item Management with submenu */}
                <ListItemButton onClick={() => handleSubmenuToggle('items')}>
                    <ListItemIcon>
                        <InventoryIcon />
                    </ListItemIcon>
                    <ListItemText primary="Item Management" />
                    {openSubmenu === 'items' ? <ExpandLess /> : <ExpandMore />}
                </ListItemButton>

                <Collapse in={openSubmenu === 'items'} timeout="auto" unmountOnExit>
                    <List component="div" disablePadding>
                        <ListItemButton
                            component={NavLink}
                            to="/items"
                            sx={{
                                pl: 4,
                                '&.active': { backgroundColor: 'action.selected', fontWeight: 600 },
                            }}
                        >
                            <ListItemIcon>
                                <InventoryIcon fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Dress Catalog" />
                        </ListItemButton>

                        <ListItemButton
                            component={NavLink}
                            to="/types"
                            sx={{
                                pl: 4,
                                '&.active': { backgroundColor: 'action.selected', fontWeight: 600 },
                            }}
                        >
                            <ListItemIcon>
                                <CategoryIcon fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Dress Types" />
                        </ListItemButton>
                    </List>
                </Collapse>

                {/* Settings Example */}
                <ListItemButton
                    component={NavLink}
                    to="/settings"
                    sx={{
                        '&.active': { backgroundColor: 'action.selected', fontWeight: 600 },
                    }}
                >
                    <ListItemIcon>
                        <SettingsIcon />
                    </ListItemIcon>
                    <ListItemText primary="Settings" />
                </ListItemButton>
            </List>

            <Divider sx={{ mt: 'auto' }} />

            {/* User Info at bottom */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    p: 2,
                    gap: 1,
                    borderTop: '1px solid',
                    borderColor: 'divider',
                }}
            >
                <AccountCircleIcon />
                <Box>
                    <Typography variant="body2" fontWeight="bold">
                        Adrian Nata Buwana
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Admin
                    </Typography>
                </Box>
            </Box>
        </Box>
    );

    return (
        <>
            {/* Mobile Drawer */}
            <Drawer
                variant="temporary"
                open={mobileOpen}
                onClose={handleDrawerToggle}
                ModalProps={{ keepMounted: true }}
                sx={{
                    display: { xs: 'block', sm: 'none' },
                    '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
                }}
            >
                {drawerContent}
            </Drawer>

            {/* Desktop Drawer */}
            <Drawer
                variant="permanent"
                sx={{
                    display: { xs: 'none', sm: 'block' },
                    '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
                }}
                open
            >
                {drawerContent}
            </Drawer>
        </>
    );
}
