import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    TextField,
    InputAdornment,
    Button,
    TablePagination,
} from '@mui/material';
import { Search, Visibility } from '@mui/icons-material';

const mockDresses = [
    { id: 1, name: 'Elegant Lace Gown', type: 'Wedding Dress', status: 'Available', location: 'Store A' },
    { id: 2, name: 'Classic Mermaid', type: 'Wedding Dress', status: 'Rented', location: 'With Customer' },
    { id: 3, name: 'Bridesmaid Blush', type: 'Bridesmaid Dress', status: 'Cleaning', location: 'Laundry' },
    { id: 4, name: 'Royal Satin', type: 'Evening Dress', status: 'Available', location: 'Store B' },
    { id: 5, name: 'Silk Harmony', type: 'Evening Dress', status: 'Available', location: 'Store A' },
    { id: 6, name: 'Modern Princess', type: 'Wedding Dress', status: 'Rented', location: 'With Customer' },
    { id: 7, name: 'Pearl Glow', type: 'Bridesmaid Dress', status: 'Cleaning', location: 'Laundry' },
    { id: 8, name: 'Luna Satin', type: 'Evening Dress', status: 'Available', location: 'Store B' },
    { id: 9, name: 'Blossom Silk', type: 'Bridesmaid Dress', status: 'Available', location: 'Store A' },
    { id: 10, name: 'Velvet Dream', type: 'Wedding Dress', status: 'Rented', location: 'With Customer' },
];

const getStatusChip = (status) => {
    switch (status) {
        case 'Available':
            return <Chip label="Available" color="success" size="small" />;
        case 'Rented':
            return <Chip label="Rented" color="error" size="small" />;
        case 'Cleaning':
            return <Chip label="Cleaning" color="warning" size="small" />;
        default:
            return <Chip label={status} size="small" />;
    }
};

export default function DressCatalog() {
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    const handleChangePage = (event, newPage) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(parseInt(event.target.value, 10));
        setPage(0);
    };

    const visibleRows = mockDresses.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

    return (
        <Box sx={{ p: 2 }}>
            {/* Header row */}
            <Box
                sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    mb: 2,
                    flexWrap: 'wrap',
                    gap: 2,
                }}
            >
                <Typography variant="h6" fontWeight={600}>
                    Dresses
                </Typography>

                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                    <TextField
                        size="small"
                        placeholder="Search"
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search />
                                </InputAdornment>
                            ),
                        }}
                    />
                    <Button variant="contained" color="primary">
                        + Add
                    </Button>
                </Box>
            </Box>

            {/* Table */}
            <Paper>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell><strong>ID</strong></TableCell>
                                <TableCell><strong>Name</strong></TableCell>
                                <TableCell><strong>Type</strong></TableCell>
                                <TableCell><strong>Status</strong></TableCell>
                                <TableCell><strong>Location</strong></TableCell>
                                <TableCell align="right"><strong>Actions</strong></TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {visibleRows.map((dress) => (
                                <TableRow key={dress.id} hover>
                                    <TableCell>{dress.id}</TableCell>
                                    <TableCell>{dress.name}</TableCell>
                                    <TableCell>{dress.type}</TableCell>
                                    <TableCell>{getStatusChip(dress.status)}</TableCell>
                                    <TableCell>{dress.location}</TableCell>
                                    <TableCell align="right">
                                        <IconButton color="primary">
                                            <Visibility />
                                        </IconButton>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>

                {/* Pagination */}
                <TablePagination
                    rowsPerPageOptions={[5, 10]}
                    component="div"
                    count={mockDresses.length}
                    rowsPerPage={rowsPerPage}
                    page={page}
                    onPageChange={handleChangePage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </Paper>
        </Box>
    );
}
