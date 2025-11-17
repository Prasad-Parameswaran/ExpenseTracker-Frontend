import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api';
import {
    Container,
    Typography,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    IconButton,
    TextField,
    InputLabel,
    Box,
    Button,
    Paper,
    Stack,
    Divider,
    Tooltip,
    Snackbar,
    Alert,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

function SettingsCategories() {
    const navigate = useNavigate();
    const [categories, setCategories] = useState([]);
    const [newName, setNewName] = useState('');
    const [newColor, setNewColor] = useState('#000000');
    const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = () => {
        api.get('/categories').then(res => setCategories(res.data));
    };

    const addCategory = () => {
        if (!newName.trim()) {
            setSnackbar({ open: true, message: 'Name cannot be empty', severity: 'warning' });
            return;
        }

        // Check for duplicate category names (case-insensitive)
        const existingCategory = categories.find(cat =>
            cat.name.toLowerCase() === newName.trim().toLowerCase()
        );
        if (existingCategory) {
            setSnackbar({ open: true, message: 'Category with this name already exists', severity: 'warning' });
            return;
        }

        api
            .post('/categories', { name: newName.trim(), color: newColor })
            .then(() => {
                setNewName('');
                setNewColor('#000000');
                fetchCategories();
                setSnackbar({ open: true, message: 'Category added successfully! Redirecting to budgets...', severity: 'success' });
                // Redirect to budgets page after a short delay to show the success message
                setTimeout(() => {
                    navigate('/settings-budgets');
                }, 1500);
            })
            .catch(() => setSnackbar({ open: true, message: 'Failed to add category', severity: 'error' }));
    };

    const deleteCategory = id => {
        api
            .delete(`/categories/${id}`)
            .then(() => {
                setCategories(categories.filter(c => c._id !== id));
                setSnackbar({ open: true, message: 'Category deleted', severity: 'info' });
            })
            .catch(() => setSnackbar({ open: true, message: 'Failed to delete category', severity: 'error' }));
    };

    const handleSnackbarClose = () => {
        setSnackbar({ ...snackbar, open: false });
    };

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>
                Manage Categories
            </Typography>

            <Paper elevation={3} sx={{ p: 2, mb: 4 }}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Color</TableCell>
                            <TableCell>Name</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {categories.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={3} align="center" sx={{ py: 3 }}>
                                    No categories found. Add some below.
                                </TableCell>
                            </TableRow>
                        ) : (
                            categories.map(c => (
                                <TableRow key={c._id} hover>
                                    <TableCell>
                                        <Box
                                            sx={{
                                                width: 28,
                                                height: 28,
                                                bgcolor: c.color,
                                                borderRadius: '50%',
                                                border: '1px solid #ccc',
                                            }}
                                            title={c.color}
                                        />
                                    </TableCell>
                                    <TableCell sx={{ fontWeight: 'medium' }}>{c.name}</TableCell>
                                    <TableCell align="right">
                                        <Tooltip title="Delete category">
                                            <IconButton color="error" aria-label="delete" onClick={() => deleteCategory(c._id)}>
                                                <DeleteIcon />
                                            </IconButton>
                                        </Tooltip>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </Paper>

            <Paper elevation={3} sx={{ p: 3 }}>
                <Typography variant="h6" gutterBottom>
                    Add New Category
                </Typography>

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
                    <TextField
                        label="e.g., Food,Transport,Rent..."
                        variant="outlined"
                        value={newName}
                        onChange={e => setNewName(e.target.value)}
                        fullWidth
                        required
                    />
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <InputLabel htmlFor="color-picker" sx={{ mb: 0 }}>
                            Color
                        </InputLabel>
                        <input
                            type="color"
                            id="color-picker"
                            value={newColor}
                            onChange={e => setNewColor(e.target.value)}
                            style={{ width: 45, height: 38, border: 'none', padding: 0, cursor: 'pointer' }}
                        />
                    </Box>
                    <Button
                        variant="contained"
                        onClick={addCategory}
                        sx={{
                            minWidth: 120,
                            bgcolor: "#1da1f2",
                            color: "#fff",
                            borderRadius: 2,
                            fontWeight: 600,
                            boxShadow: 0,
                            "&:hover": {
                                bgcolor: "#176bb4",
                                boxShadow: 3,
                            },
                            textTransform: "none",
                        }}
                    >
                        Add
                    </Button>

                </Stack>
            </Paper>

            <Snackbar
                open={snackbar.open}
                autoHideDuration={3000}
                onClose={handleSnackbarClose}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert onClose={handleSnackbarClose} severity={snackbar.severity} sx={{ width: '100%' }}>
                    {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
}

export default SettingsCategories;
