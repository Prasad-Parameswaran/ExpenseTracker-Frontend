
import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import { Box, Typography, Select, MenuItem, FormControl, Button } from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";

import Auth from "./components/Auth";
import Menubar from "./components/Menubar";
import Dashboard from "./components/Dashboard";
import Reports from "./components/Reports";
import SettingsCategories from "./components/SettingsCategories";
import SettingsBudgets from "./components/SettingsBudgets";
import { setToken as setApiToken } from "./api";
import { validateEnvironment, getEnvironmentInfo } from "./config";

// Protected route component
function ProtectedRoute({ token }) {
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
}

function App() {
  // Validate environment variables on app start
  useEffect(() => {
    validateEnvironment();
    if (process.env.REACT_APP_DEBUG === 'true') {
      console.log('Environment Info:', getEnvironmentInfo());
    }
  }, []);

  const [month, setMonth] = useState(new Date().toISOString().slice(0, 7));
  const [token, setToken] = useState(() => {
    // Initialize token from localStorage
    const savedToken = localStorage.getItem('token');
    if (savedToken) {
      setApiToken(savedToken);
    }
    return savedToken;
  });

  // Generate months list
  const months = Array.from({ length: 12 }, (_, m) => {
    const date = new Date();
    date.setMonth(m);
    return {
      value: date.toISOString().slice(0, 7),
      label: `${date.toLocaleString("default", { month: "long" })} ${date.getFullYear()}`
    };
  });

  useEffect(() => {
    if (token) {
      setApiToken(token);
      localStorage.setItem('token', token);
    } else {
      localStorage.removeItem('token');
      setApiToken(null);
    }
  }, [token]);

  // Add this function to handle auth from child components
  const handleAuth = (newToken) => {
    setToken(newToken);
    setApiToken(newToken);
    localStorage.setItem('token', newToken);
  };

  return (
    <BrowserRouter>
      {token && (
        <>
          {/* Top App Bar with App Name */}
          <Box sx={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            zIndex: 1100,
            bgcolor: '#1da1f2',
            color: 'white',
            py: 2,
            px: 3,
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <Typography variant="h4" sx={{
              fontWeight: 700,
              fontSize: { xs: '1.5rem', sm: '2rem' },
              textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
              mb: 2
            }}>
              💰 Budget Tracker
            </Typography>

            {/* Month Picker and Logout */}
            <Box sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 2,
              flexWrap: 'wrap'
            }}>
              <FormControl size="small" sx={{
                minWidth: 150,
                '& .MuiOutlinedInput-root': {
                  bgcolor: 'rgba(255, 255, 255, 0.2)',
                  color: 'white',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  '& fieldset': {
                    borderColor: 'rgba(255, 255, 255, 0.3)',
                  },
                  '&:hover fieldset': {
                    borderColor: 'rgba(255, 255, 255, 0.5)',
                  },
                  '&.Mui-focused fieldset': {
                    borderColor: 'white',
                  }
                },
                '& .MuiSelect-icon': {
                  color: 'white'
                }
              }}>
                <Select
                  value={month}
                  onChange={(e) => setMonth(e.target.value)}
                  sx={{ color: 'white' }}
                >
                  {months.map((m) => (
                    <MenuItem key={m.value} value={m.value}>
                      {m.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <Button
                startIcon={<LogoutIcon />}
                onClick={() => setToken(null)}
                variant="outlined"
                sx={{
                  color: 'white',
                  borderColor: 'rgba(255, 255, 255, 0.3)',
                  '&:hover': {
                    borderColor: 'white',
                    bgcolor: 'rgba(255, 255, 255, 0.1)'
                  }
                }}
              >
                Sign Out
              </Button>
            </Box>
          </Box>

          {/* Main Content */}
          <Box sx={{
            minHeight: 'calc(100vh - 200px)',
            pb: { xs: 14, sm: 12 }, // Responsive padding for bottom navigation
            pt: { xs: 12, sm: 14 }, // Top padding for fixed header
            mt: { xs: 10, sm: 12 } // Additional top margin for fixed header
          }}>
            <Routes>
              {/* Public route - redirect to dashboard if already authenticated */}
              <Route path="/login" element={token ? <Navigate to="/dashboard" replace /> : <Auth onAuth={handleAuth} />} />

              {/* Protected routes */}
              <Route element={<ProtectedRoute token={token} />}>
                <Route path="/dashboard" element={<Dashboard month={month} />} />
                <Route path="/reports" element={<Reports month={month} />} />
                <Route path="/settings-categories" element={<SettingsCategories />} />
                <Route path="/settings-budgets" element={<SettingsBudgets month={month} />} />
                <Route path="*" element={<Navigate to="/dashboard" replace />} />
              </Route>

              {/* Root redirect */}
              <Route path="/" element={<Navigate to={token ? "/dashboard" : "/login"} replace />} />
            </Routes>
          </Box>

          {/* Bottom Navigation Header */}
          <Menubar />
        </>
      )}

      {!token && (
        <Routes>
          <Route path="/login" element={<Auth onAuth={handleAuth} />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

export default App;
