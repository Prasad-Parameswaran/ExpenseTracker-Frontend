import React, { useState, useEffect } from 'react';
import { api } from '../api';
import {
    Box,
    Button,
    MenuItem,
    Select,
    FormControl,
    InputLabel,
    TextField,
    Alert,
    Typography,
} from '@mui/material';

function ExpenseForm({ onClose, month }) {
    const [categories, setCategories] = useState([]);
    const [category, setCategory] = useState('');
    const [amount, setAmount] = useState('');
    const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
    const [toast, setToast] = useState('');

    useEffect(() => {
        api.get('/categories').then(res => setCategories(res.data));
    }, []);

    async function submit(e) {
        e.preventDefault();
        if (!category || !amount || Number(amount) <= 0) {
            setToast('Please select category and enter valid amount.');
            return;
        }
        try {
            const { data } = await api.post('/expenses', { category, amount: Number(amount), date });
            setToast(data.status === 'over' ? 'Over budget!' : 'Within budget!');
            setTimeout(onClose, 1500);
        } catch (error) {
            setToast('Error saving expense');
        }
    }

    return (
        <Box sx={{ p: 1 }}>
            <Typography variant="h6" mb={2} fontWeight="bold">
                Add Expense
            </Typography>

            {toast && (
                <Alert
                    severity={toast === 'Over budget!' ? 'error' : 'success'}
                    sx={{ mb: 2 }}
                >
                    {toast}
                </Alert>
            )}

            <form onSubmit={submit}>
                <FormControl fullWidth sx={{ mb: 2 }}>
                    <InputLabel id="category-label">Category</InputLabel>
                    <Select
                        labelId="category-label"
                        value={category}
                        label="Category"
                        onChange={e => setCategory(e.target.value)}
                        required
                    >
                        {categories.map(c => (
                            <MenuItem key={c._id} value={c._id}>{c.name}</MenuItem>
                        ))}
                    </Select>
                </FormControl>

                <TextField
                    label="Amount"
                    type="number"
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    fullWidth
                    inputProps={{ min: 1 }}
                    required
                    sx={{ mb: 2 }}
                />

                <TextField
                    label="Date"
                    type="date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    fullWidth
                    required
                    sx={{ mb: 3 }}
                    InputLabelProps={{ shrink: true }}
                />

                <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    fullWidth
                    sx={{
                        bgcolor: "#1da1f2",
                        color: "#fff",
                        borderRadius: 2,
                        fontWeight: 600,
                        boxShadow: 0,
                        py: 1.5,
                        textTransform: "none",
                        "&:hover": {
                            bgcolor: "#176bb4",
                            boxShadow: 3,
                        },
                    }}
                >
                    Save
                </Button>

            </form>
        </Box>
    );
}

export default ExpenseForm;
