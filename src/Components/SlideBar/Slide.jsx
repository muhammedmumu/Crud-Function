import React, { useState } from 'react'
import SupervisorAccountIcon from '@mui/icons-material/SupervisorAccount';
import PersonOutlineIcon from '@mui/icons-material/PersonOutline';
import Drawer from '@mui/material/Drawer';
import Box from '@mui/material/Box'
import MenuIcon from '@mui/icons-material/Menu';
import IconButton from '@mui/material/IconButton'
import List from '@mui/material/List';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import Tables from '../Tables/Tables';
import AppBar from '@mui/material/AppBar'
import Toolbar from '@mui/material/Toolbar'
import Button from '@mui/material/Button';
import { useTheme } from '../../Context/Theme';
import { useNavigate } from 'react-router-dom';

export default function Layout({ isAdminMode = "" }) {

    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    const toggleOnOff = (newOpen) => () => {
        setOpen(newOpen)
    }

    const { toggleDarkMode, darkTheme } = useTheme()
    return (
        <>
            <Box>
                <AppBar position="fixed" color="primary">
                    <Toolbar>
                        <IconButton edge="start"
                            color="inherit"
                            aria-label="menu"
                            onClick={toggleOnOff(true)}
                            sx={{ mr: 2 }}>
                            <MenuIcon />
                        </IconButton>
                        <Typography variant="h6" component="div" >
                            Dashboard
                        </Typography>
                    </Toolbar>
                </AppBar>
            </Box>

            {/* <IconButton aria-label="" onClick={toggleOnOff(true)}>
                <MenuIcon />
            </IconButton> */}
            <Drawer open={open} onClose={toggleOnOff(false)} anchor='left' display="flex" flexDirection="column"
            >
                <Box onClick={toggleOnOff(false)} sx={{
                    width: {
                        xs: 100,
                        md: 350
                    }
                }} >
                    <Typography variant="body1" align='center'
                        sx={{

                            py: 3
                        }}>DashBoard</Typography>
                    <Divider
                        variant="fullWidth"
                        orientation="horizontal"

                    />
                    <List>
                        <ListItem align="center" disablePadding>
                            <ListItemButton
                                onClick={() => navigate('/user')}
                                sx={{
                                    justifyContent: {
                                        xs: 'center',
                                        md: 'flex-start',
                                    },
                                    px: {
                                        xs: 0,
                                        md: 2,
                                    },
                                }}>
                                <ListItemIcon sx={{ minWidth: { xs: 0, md: 32 }, pr: { xs: 0, md: 1 } }}>
                                    <PersonOutlineIcon />
                                </ListItemIcon>
                                <ListItemText primary="User" sx={{ display: { xs: 'none', md: 'block' } }} />
                            </ListItemButton>
                        </ListItem>
                        <ListItem disablePadding>
                            <ListItemButton
                                onClick={() => navigate('/admin')}
                                sx={{
                                    justifyContent: {
                                        xs: 'center',
                                        md: 'flex-start',
                                    },
                                    px: {
                                        xs: 0,
                                        md: 2,
                                    },
                                }} >
                                <ListItemIcon sx={{ minWidth: { xs: 0, md: 32 }, pr: { xs: 0, md: 1 } }}>
                                    <SupervisorAccountIcon />
                                </ListItemIcon>
                                <ListItemText primary="Admin" sx={{ display: { xs: 'none', md: 'block' } }} />
                            </ListItemButton>
                        </ListItem>
                    </List>

                </Box>
                <Box mt="auto">
                    <Divider
                        variant="fullWidth"
                        orientation="horizontal"
                    />
                    <Button
                        fullWidth
                        onClick={(e) => {
                            e.stopPropagation()
                            toggleDarkMode()
                        }}
                        startIcon={darkTheme ? <Brightness7Icon /> : <Brightness4Icon />}
                        sx={{ py: 2 }}
                    >
                        <Typography variant="body1" sx={{ display: { xs: 'none', md: 'block' } }}>
                            {darkTheme ? 'Light Mode' : 'Dark Mode'}
                        </Typography>
                    </Button>
                </Box>
            </Drawer >
            <Box sx={{ flexGrow: 1, p: 2 }}>
                <Toolbar />
                <Tables isAdminMode={isAdminMode} />
            </Box>

        </>
    )
}
