// src/components/Menubar.js

import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";

function Menubar() {
    const navigate = useNavigate();
    const location = useLocation();

    // Map current path to tab value
    const getCurrentTab = () => {
        const path = location.pathname;
        if (path === '/dashboard') return 'dashboard';
        if (path === '/reports') return 'reports';
        if (path === '/settings-categories') return 'settings-categories';
        if (path === '/settings-budgets') return 'settings-budgets';
        return 'dashboard'; // default
    };
    const isSmall = useMediaQuery("(max-width:600px)");
    const isExtraSmall = useMediaQuery("(max-width:480px)");

    return (
        <Box sx={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            bgcolor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderTop: '1px solid rgba(0, 0, 0, 0.1)',
            boxShadow: '0 -2px 20px rgba(0, 0, 0, 0.1)',
            zIndex: 1000,
            py: isExtraSmall ? 0.5 : 1
        }}>
            <Box sx={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                maxWidth: '1200px',
                mx: 'auto',
                px: isExtraSmall ? 1 : 2
            }}>
                {/* Navigation Icons */}
                <Box sx={{
                    display: 'flex',
                    gap: isExtraSmall ? 0.5 : 1,
                    width: '100%',
                    justifyContent: 'space-around'
                }}>
                    {[
                        { label: 'Dashboard', value: 'dashboard', icon: '📊' },
                        { label: 'Reports', value: 'reports', icon: '📈' },
                        { label: 'Categories', value: 'settings-categories', icon: '🏷️' },
                        { label: 'Budgets', value: 'settings-budgets', icon: '💰' }
                    ].map((item) => (
                        <Box
                            key={item.value}
                            onClick={() => navigate(`/${item.value}`)}
                            sx={{
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                p: isExtraSmall ? 0.5 : 1,
                                borderRadius: 2,
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                bgcolor: getCurrentTab() === item.value ? '#1da1f2' : 'transparent',
                                color: getCurrentTab() === item.value ? '#fff' : '#666',
                                minWidth: isExtraSmall ? 50 : 70,
                                flex: 1,
                                '&:hover': {
                                    bgcolor: getCurrentTab() === item.value ? '#176bb4' : 'rgba(29, 161, 242, 0.1)',
                                    transform: 'translateY(-2px)'
                                }
                            }}
                        >
                            <Typography sx={{
                                fontSize: isExtraSmall ? '1rem' : '1.2rem',
                                mb: isExtraSmall ? 0.25 : 0.5
                            }}>
                                {item.icon}
                            </Typography>
                            <Typography sx={{
                                fontSize: isExtraSmall ? '0.6rem' : '0.7rem',
                                fontWeight: getCurrentTab() === item.value ? 600 : 400,
                                textAlign: 'center',
                                lineHeight: 1.2
                            }}>
                                {item.label}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            </Box>
        </Box>
    );
}

export default Menubar;
