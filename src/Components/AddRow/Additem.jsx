import React, { useContext, useState } from 'react'
import useFetch from '../../Hooks/Fetcch';
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import FormControl from '@mui/material/FormControl'
import TextField from '@mui/material/TextField'
import IconButton from '@mui/material/IconButton'
import Box from '@mui/material/Box'


function AddProduct({ open, onClose }) {

    const { loadData, setLoadData } = useFetch();

    const [userName, setUserName] = useState('');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');

    // const [status, setStatus] = useState('');


    const handleAddClick = async () => {
        if (!userName || !title) {
            alert("Please fill in all fields");
            return;
        }

        const newCell = {
            user_name: userName,
            title: title,
            description: description,
            category: category
        };

        try {
            const response = await fetch('http://127.0.0.1:8000/api/items/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newCell)
            });
            if (response.ok) {
                const added = await response.json();
                setLoadData([...loadData, added]); // or trigger a refetch
                setUserName('');
                setTitle('');
                setDescription('');
                setCategory('');
                onClose();
            } else {
                alert('Failed to add product');
            }
        } catch (err) {
            console.error(err);
            alert('Error adding product');
        }
    };



    return (
        <>
            <Dialog open={open} aria-labelledby="dialog-title" maxWidth="sm" fullWidth>
                <Box display="flex" justifyContent="space-between" alignItems="center" px={2} pt={2}>
                    <DialogTitle id="dialog-title" sx={{
                        color: 'error'
                    }}>
                        Add Row
                    </DialogTitle>
                    <IconButton aria-label="" onClick={onClose}>
                        X
                    </IconButton></Box>
                <DialogContent sx={{
                    display: 'flex',
                    flexFlow: 'column',
                    gap: 2,
                    mt: 1
                }}>
                    <FormControl>
                        <TextField
                            id=""
                            sx={{ mb: 2 }}
                            label="Enter Name"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            margin='10px'
                            required
                        />
                        <TextField
                            id=""
                            sx={{ mb: 2 }}
                            label="Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            fullWidth
                            required />
                        <TextField
                            id=""
                            sx={{ mb: 2 }}
                            label="Category"
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            fullWidth />
                        <TextField
                            id=""
                            sx={{ mb: 2 }}
                            label="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            fullWidth
                        />
                    </FormControl>
                </DialogContent>
                <DialogActions sx={{ px: 3, pb: 2 }}>
                    <Button
                        onClick={handleAddClick}
                        color="primary"
                    >
                        Add Product
                    </Button>
                </DialogActions>
            </Dialog >
        </>)
}
export default AddProduct;
