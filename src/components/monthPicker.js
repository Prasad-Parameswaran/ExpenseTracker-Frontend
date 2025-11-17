// components/MonthPicker.js
import React from 'react';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs from 'dayjs';

export default function MonthPicker({ month, onChange, sx }) {
    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
                views={['year', 'month']}
                label="Month"
                value={dayjs(month)}
                onChange={newValue => onChange(newValue.format('YYYY-MM'))}
                sx={sx}
                slotProps={{ textField: { size: 'small', sx: { minWidth: 100, bgcolor: "#fff", borderRadius: 2, ...sx } } }}
            />
        </LocalizationProvider>
    );
}
