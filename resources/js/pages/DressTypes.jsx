import React, { useState } from 'react';
import {
    Box,
    Typography,
    Button,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper,
    TablePagination,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
} from '@mui/material';

export default function DressTypes() {
    const [open, setOpen] = useState(false);
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    // Example dummy data
    const dressTypes = [
        { name: 'Classic White Gown', category: 'Wedding', price: '$150', stock: 3 },
        { name: 'Vintage Lace Dress', category: 'Bridesmaid', price: '$120', stock: 2 },
        { name: 'Silk Evening Dress', category: 'Evening', price: '$200', stock: 4 },
        { name: 'Bohemian Gown', category: 'Wedding', price: '$180', stock: 5 },
        { name: 'Cocktail Mini Dress', category: 'Party', price: '$90', stock: 6 },
    ];

    const handleChangePage = (event, newPage) => setPage(newPage);
    const handleChangeRowsPerPage = (event) => {
        setRowsPerPage(+event.target.value);
        setPage(0);
    };

    return (
        <Box sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="h5" fontWeight="bold">
                    Dress Types
                </Typography>
                <Button variant="contained" onClick={() => setOpen(true)}>
                    Add New Dress Type
                </Button>
            </Box>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>DRESS NAME</TableCell>
                            <TableCell>CATEGORY</TableCell>
                            <TableCell>PRICE</TableCell>
                            <TableCell>STOCK</TableCell>
                            <TableCell align="right">ACTIONS</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {dressTypes
                            .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                            .map((row, index) => (
                                <TableRow key={index}>
                                    <TableCell>{row.name}</TableCell>
                                    <TableCell>{row.category}</TableCell>
                                    <TableCell>{row.price}</TableCell>
                                    <TableCell>{row.stock}</TableCell>
                                    <TableCell align="right">
                                        <Button size="small">Edit</Button>
                                        <Button size="small" color="error">
                                            Delete
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                    </TableBody>
                </Table>

                <TablePagination
                    component="div"
                    count={dressTypes.length}
                    page={page}
                    onPageChange={handleChangePage}
                    rowsPerPage={rowsPerPage}
                    onRowsPerPageChange={handleChangeRowsPerPage}
                />
            </TableContainer>

            {/* Add Dress Type Modal */}
            <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Add New Dress Type</DialogTitle>
                <DialogContent>
                    <TextField margin="dense" label="Dress Name" fullWidth />
                    <TextField margin="dense" label="Category" fullWidth />
                    <TextField margin="dense" label="Price" fullWidth />
                    <TextField margin="dense" label="Description" fullWidth multiline rows={3} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button variant="contained" onClick={() => setOpen(false)}>
                        Save
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}
