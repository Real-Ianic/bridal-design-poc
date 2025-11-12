import React from 'react';
import { Grid, Card, CardContent, Typography, Box, Button } from '@mui/material';

export default function Dashboard() {
    return (
        <Box sx={{ flexGrow: 1, p: 2 }}>
            <Typography variant="h5" gutterBottom>
                Dashboard Overview
            </Typography>

            {/* Summary Cards */}
            <Grid container spacing={2}>
                {[
                    { title: 'Dress Types', value: 12 },
                    { title: 'Total Dresses', value: 54 },
                    { title: 'Currently Rented', value: 8 },
                    { title: 'Available Stock', value: 46 },
                ].map((card) => (
                    <Grid item xs={12} sm={6} md={3} key={card.title}>
                        <Card sx={{ borderRadius: 2, boxShadow: 2 }}>
                            <CardContent>
                                <Typography color="text.secondary" variant="subtitle2">
                                    {card.title}
                                </Typography>
                                <Typography variant="h5" fontWeight="bold">
                                    {card.value}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Quick Actions */}
            <Box sx={{ mt: 4 }}>
                <Typography variant="h6" gutterBottom>
                    Quick Actions
                </Typography>
                <Button variant="contained" sx={{ mr: 2 }}>
                    Add New Dress
                </Button>
                <Button variant="outlined">Add Dress Type</Button>
            </Box>
        </Box>
    );
}
