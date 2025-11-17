import React, { useState, useEffect } from 'react';
import { api } from '../api';
import {
    Container,
    Typography,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    TextField,
    Box,
    Paper,
    Grid,
} from '@mui/material';

function SettingsBudgets({ month }) {
    const [categories, setCategories] = useState([]);
    const [budgets, setBudgets] = useState({});
    const [savedBudgets, setSavedBudgets] = useState({});

    useEffect(() => {
        async function load() {
            const cats = await api.get('/categories');
            setCategories(cats.data);

            const bud = await api.get(`/budgets?month=${month}`);
            const map = {};
            bud.data.forEach(b => (map[b.category] = b.limit));

            setBudgets(map);
            setSavedBudgets(map);
        }
        load();
    }, [month]);

    async function saveBudget(catId) {
        const limit = Number(budgets[catId]);
        if (isNaN(limit) || limit < 0) return;

        await api.post('/budgets', { category: catId, month, limit });
        setSavedBudgets(prev => ({ ...prev, [catId]: limit }));
    }

    return (
        <Container maxWidth="md" sx={{ mt: 4, mb: 5 }}>

            <Typography variant="h5" fontWeight={600} textAlign="center" gutterBottom>
                Monthly Budgets – {month}
            </Typography>

            <Paper
                elevation={3}
                sx={{
                    p: { xs: 2, sm: 3 },
                    borderRadius: 3,
                    overflowX: "auto",
                }}
            >
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 700 }}>Category</TableCell>
                            <TableCell sx={{ fontWeight: 700 }} align="right">
                                Monthly Limit (₹)
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {categories.map(c => (
                            <TableRow key={c._id} hover>
                                <TableCell sx={{ fontSize: "1rem" }}>
                                    {c.name}
                                </TableCell>

                                <TableCell align="right">
                                    <Box sx={{ maxWidth: 160, ml: "auto" }}>
                                        <TextField
                                            type="number"
                                            size="small"
                                            variant="outlined"
                                            value={budgets[c._id] ?? ""}
                                            onChange={e =>
                                                setBudgets(prev => ({
                                                    ...prev,
                                                    [c._id]: e.target.value
                                                }))
                                            }
                                            onBlur={() => saveBudget(c._id)}
                                            onKeyDown={e => {
                                                if (e.key === "Enter") {
                                                    saveBudget(c._id);
                                                    e.target.blur();
                                                }
                                            }}
                                            inputProps={{ min: 0 }}
                                            fullWidth
                                        />
                                    </Box>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Paper>
        </Container>
    );
}

export default SettingsBudgets;
