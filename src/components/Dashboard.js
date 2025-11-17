import React, { useState, useEffect } from 'react';
import { api } from '../api';
import ExpenseForm from './ExpenseForm';
import ExpenseModal from '../modal/ExpenseModal ';
import {
    Container,
    Box,
    Typography,
    Button,
    LinearProgress,
    Stack,
    Paper,
    Chip,
} from '@mui/material';

function Dashboard({ month }) {
    const [categories, setCategories] = useState([]);
    const [budgets, setBudgets] = useState([]);
    const [expenses, setExpenses] = useState([]);
    const [showForm, setShowForm] = useState(false);

    useEffect(() => {
        console.log('Axios Authorization header:', api.defaults.headers.common['Authorization']);
        api.get('/categories').then(res => setCategories(res.data));
        api.get(`/budgets?month=${month}`).then(res => setBudgets(res.data));
        api.get(`/expenses?month=${month}`).then(res => setExpenses(res.data));
    }, [month, showForm]);

    const spent = cat =>
        expenses
            .filter(e => e.category?._id === cat?._id)
            .reduce((acc, e) => acc + e.amount, 0);

    const limit = cat => {
        const b = budgets.find(b => b.category === cat?._id);
        return b?.limit || 0;
    };

    return (
        <Container maxWidth="md" sx={{ mt: 4 }}>
            <Typography variant="h4" gutterBottom>
                Dashboard - {month}
            </Typography>

            <Stack spacing={2}>
                {categories.map(cat => {
                    const totalSpent = spent(cat);
                    const max = limit(cat);
                    const over = totalSpent > max;
                    const remaining = Math.max(max - totalSpent, 0);

                    return (
                        <Paper key={cat._id} sx={{ p: 2 }} elevation={3}>
                            <Stack direction="row" alignItems="center" spacing={2}>
                                <Box
                                    sx={{
                                        bgcolor: cat.color,
                                        borderRadius: '50%',
                                        width: 24,
                                        height: 24,
                                    }}
                                />
                                <Typography variant="h6" flexGrow={1}>
                                    {cat.name}
                                </Typography>
                                {over && <Chip label="OVER BUDGET" color="error" />}
                            </Stack>
                            <Typography variant="body2" sx={{ mt: 1 }}>
                                Spent: {totalSpent} / Limit: {max} | Remaining: {remaining}
                            </Typography>
                            <LinearProgress
                                variant="determinate"
                                value={(totalSpent / max) * 100 || 0}
                                color={over ? 'error' : 'primary'}
                                sx={{ mt: 1, height: 10, borderRadius: 5 }}
                            />
                        </Paper>
                    );
                })}
            </Stack>

            <Box sx={{ mt: 4 }}>
                <Button
                    variant="contained"
                    onClick={() => setShowForm(true)}
                    sx={{
                        bgcolor: "#1da1f2",
                        color: "#fff",
                        borderRadius: 2,
                        fontWeight: 600,
                        boxShadow: 0,
                        "&:hover": { bgcolor: "#176bb4" }
                    }}
                >
                    Add Expense
                </Button>

                {showForm &&
                    <ExpenseModal open={showForm} onClose={() => setShowForm(false)}>
                        <ExpenseForm onClose={() => setShowForm(false)} />
                    </ExpenseModal>
                }
            </Box>
        </Container>
    );
}

export default Dashboard;
