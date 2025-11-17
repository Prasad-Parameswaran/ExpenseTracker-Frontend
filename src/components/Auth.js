import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, setToken } from '../api';
import {
    Box,
    Container,
    Typography,
    TextField,
    Button,
    Paper,
    Tabs,
    Tab,
    Alert,
} from '@mui/material';
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';

function Auth({ onAuth }) {
    const [tab, setTab] = useState(0); // 0 = login, 1 = signup
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const navigate = useNavigate();

    const handleTabChange = (event, newValue) => {
        setTab(newValue);
        setError('');
        setEmailError('');
        setPasswordError('');
        setConfirmPassword('');
    };

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePassword = (password) => {
        return password.length >= 6;
    };

    const validateForm = () => {
        let isValid = true;
        setEmailError('');
        setPasswordError('');

        if (!email.trim()) {
            setEmailError('Email is required');
            isValid = false;
        } else if (!validateEmail(email)) {
            setEmailError('Please enter a valid email address');
            isValid = false;
        }

        if (!password) {
            setPasswordError('Password is required');
            isValid = false;
        } else if (tab === 1 && !validatePassword(password)) {
            setPasswordError('Password must be at least 6 characters long');
            isValid = false;
        }

        if (tab === 1 && password !== confirmPassword) {
            setPasswordError('Passwords do not match');
            isValid = false;
        }

        return isValid;
    };

    async function submit(e) {
        e.preventDefault();
        setError('');

        if (!validateForm()) {
            return;
        }

        try {
            if (tab === 1) {
                await api.post('/auth/signup', { email, password });
                setTab(0);
                setEmail('');
                setPassword('');
                setConfirmPassword('');
                setError('Account created successfully! Please sign in.');
            } else {
                const { data } = await api.post('/auth/login', { email, password });
                // Save token consistently
                localStorage.setItem('token', data.token);
                // Update Axios and app state
                setToken(data.token);
                onAuth(data.token);
                // Navigate to dashboard
                navigate('/dashboard');
            }
        } catch (e) {
            setError(e.response?.data?.error || 'Error occurred');
        }
    }

    return (
        <Box
            sx={{
                minHeight: '100vh',
                bgcolor: '#f4f7fa',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                px: 2,
            }}
        >
            <Container maxWidth="sm">
                <Paper
                    elevation={4}
                    sx={{
                        p: { xs: 3, sm: 4 },
                        borderRadius: 4,
                        maxWidth: 400,
                        mx: 'auto',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                    }}
                >
                    <Box
                        sx={{
                            bgcolor: '#1da1f2',
                            width: 64,
                            height: 64,
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mt: -6,
                            mb: 2,
                            color: '#fff',
                            fontSize: 40,
                            boxShadow: 2,
                        }}
                    >
                        <AccountBalanceWalletIcon sx={{ fontSize: 38 }} />
                    </Box>
                    <Typography variant="h4" align="center" sx={{ fontWeight: 700, mt: 1 }}>
                        Budget Tracker
                    </Typography>
                    <Typography
                        variant="subtitle1"
                        align="center"
                        color="text.secondary"
                        sx={{ mb: 2, fontWeight: 400 }}
                    >
                        Manage your expenses with confidence
                    </Typography>
                    <Box sx={{ width: '100%', mb: 2 }}>
                        <Tabs
                            value={tab}
                            onChange={handleTabChange}
                            variant="fullWidth"
                            sx={{
                                minHeight: 42,
                                '.Mui-selected': {
                                    bgcolor: '#eef7fd',
                                    borderRadius: 2,
                                },
                            }}
                            TabIndicatorProps={{
                                style: { display: 'none' },
                            }}
                        >
                            <Tab label="Sign In" sx={{ textTransform: 'none', fontWeight: 500 }} />
                            <Tab label="Sign Up" sx={{ textTransform: 'none', fontWeight: 500 }} />
                        </Tabs>
                    </Box>
                    {error && (
                        <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
                            {error}
                        </Alert>
                    )}
                    <form onSubmit={submit} style={{ width: '100%' }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
                            Email
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            margin="dense"
                            type="email"
                            required
                            autoFocus
                            error={!!emailError}
                            helperText={emailError}
                            sx={{ bgcolor: '#f6f8fa', borderRadius: 2, mb: 2 }}
                        />
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5 }}>
                            Password
                        </Typography>
                        <TextField
                            fullWidth
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            margin="dense"
                            type="password"
                            required
                            error={!!passwordError}
                            helperText={passwordError}
                            sx={{ bgcolor: '#f6f8fa', borderRadius: 2, mb: tab === 1 ? 2 : 3 }}
                        />
                        {tab === 1 && (
                            <>
                                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 0.5, mt: 1 }}>
                                    Confirm Password
                                </Typography>
                                <TextField
                                    fullWidth
                                    placeholder="••••••••"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    margin="dense"
                                    type="password"
                                    required
                                    sx={{ bgcolor: '#f6f8fa', borderRadius: 2, mb: 3 }}
                                />
                            </>
                        )}
                        <Button
                            fullWidth
                            type="submit"
                            variant="contained"
                            size="large"
                            sx={{
                                bgcolor: '#1da1f2',
                                borderRadius: 2,
                                fontWeight: 600,
                                py: 1.5,
                                textTransform: 'none',
                                boxShadow: 'none',
                                mb: 1,
                                '&:hover': { bgcolor: '#1a91da' },
                            }}
                        >
                            {tab === 1 ? 'Sign Up' : 'Sign In'}
                        </Button>
                    </form>
                </Paper>
            </Container>
        </Box>
    );
}

export default Auth;
