
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import User from './pages/user';
import Admin from './pages/Admin';
import Layout from './Components/SlideBar/Slide';
import { ThemeProvider } from './Context/Theme';

function App() {
    return (
        <ThemeProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<Layout />} />
                    <Route path="/admin" element={<Admin />} />
                    <Route path="/user" element={<User />} />
                </Routes>
            </Router>
        </ThemeProvider>
    );
}

export default App;
