import React from 'react';
import { Modal, Backdrop, Box, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

export default function ExpenseModal({ open, onClose, children }) {
    return (
        <Modal
            open={open}
            onClose={onClose}
            closeAfterTransition
            slots={{ backdrop: Backdrop }}
            slotProps={{
                backdrop: {
                    timeout: 500,
                    sx: {
                        backdropFilter: "blur(6px)",
                        backgroundColor: "rgba(0,0,0,0.3)"
                    }
                }
            }}
        >
            <Box
                sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    bgcolor: 'white',
                    boxShadow: 6,
                    p: 3,
                    borderRadius: 3,
                    width: { xs: '90%', sm: '60%', md: '40%' },
                    maxHeight: '90vh',
                    overflowY: 'auto',
                    animation: 'fadeIn 0.3s ease',
                    '@keyframes fadeIn': {
                        from: { opacity: 0, transform: "translate(-50%, -46%)" },
                        to: { opacity: 1, transform: "translate(-50%, -50%)" }
                    }
                }}
            >
                <IconButton
                    onClick={onClose}
                    sx={{ position: 'absolute', top: 10, right: 10 }}
                >
                    <CloseIcon />
                </IconButton>

                {children}
            </Box>
        </Modal>
    );
}
