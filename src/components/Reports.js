import React, { useEffect, useState } from 'react';
import { api } from '../api';
import {
    Box,
    Typography,
    Card,
    Table,
    TableHead,
    TableBody,
    TableCell,
    TableRow,
    TableContainer,
    Paper,
} from '@mui/material';

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    Legend
} from 'recharts';

function Reports({ month }) {
    const [report, setReport] = useState([]);

    useEffect(() => {
        api.get(`/reports?month=${month}`).then(res => setReport(res.data));
    }, [month]);

    return (
        <Box sx={{ p: 2 }}>
            <Typography variant="h5" fontWeight="bold" sx={{ mb: 2 }}>
                Monthly Report — {month}
            </Typography>

            {/* Chart Card */}
            <Card sx={{
                p: 2,
                mb: 3,
                boxShadow: 4,
                borderRadius: 3,
                background: "#fff"
            }}>
                <Typography variant="h6" sx={{ mb: 2 }}>
                    Spending Overview
                </Typography>

                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={report}>
                        <XAxis dataKey="category" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="spent" fill="#ff5252" name="Spent" />
                        <Bar dataKey="budget" fill="#4caf50" name="Budget" />
                    </BarChart>
                </ResponsiveContainer>
            </Card>

            {/* Table Card */}
            <Card sx={{
                p: 2,
                boxShadow: 4,
                borderRadius: 3,
                overflowX: "auto"
            }}>
                <Typography variant="h6" sx={{ mb: 2 }}>
                    Detailed Breakdown
                </Typography>

                <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell><strong>Category</strong></TableCell>
                                <TableCell><strong>Spent</strong></TableCell>
                                <TableCell><strong>Budget</strong></TableCell>
                                <TableCell><strong>Remaining</strong></TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {report.map((r) => (
                                <TableRow key={r.category}>
                                    <TableCell>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                            <Box sx={{
                                                width: 14,
                                                height: 14,
                                                borderRadius: "50%",
                                                background: r.color
                                            }} />
                                            {r.category}
                                        </Box>
                                    </TableCell>

                                    <TableCell>{r.spent}</TableCell>
                                    <TableCell>{r.budget}</TableCell>
                                    <TableCell sx={{ color: r.remaining < 0 ? "red" : "green" }}>
                                        {r.remaining}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Card>
        </Box>
    );
}

export default Reports;
