import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './layout/AppLayout';
import Dashboard from './pages/Dashboard';
import DressCatalog from './pages/DressCatalog';
import DressTypes from './pages/DressTypes';

const root = createRoot(document.getElementById('app'));

root.render(
    <BrowserRouter>
        <Routes>
            {/* All your app pages share the same layout */}
            <Route path="/" element={<AppLayout />}>
                <Route index element={<Dashboard />} />
                <Route path="items" element={<DressCatalog />} />
                <Route path="types" element={<DressTypes />} />
            </Route>
        </Routes>
    </BrowserRouter>
);