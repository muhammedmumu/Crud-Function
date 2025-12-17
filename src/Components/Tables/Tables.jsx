import React, { useContext, useState } from 'react'
import useFetch from '../../Hooks/Fetcch';
import Container from '@mui/material/Container'
import Paper from '@mui/material/Paper'
import TableContainer from '@mui/material/TableContainer'
import Table from '@mui/material/Table'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'
import Cards from '../Bar/Bar';
import DeleteIcon from '@mui/icons-material/Delete';
import ModeIcon from '@mui/icons-material/Mode';
import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogActions from '@mui/material/DialogActions'
import Button from '@mui/material/Button'
import Pagination from '@mui/material/Pagination';
import Checkbox from '@mui/material/Checkbox';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';


export default function Tables({ isAdminMode = true }) {

    const { loadData, setLoadData, searchParams, setSearchParams } = useFetch();
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [deleteId, setDeleteId] = useState(null);
    const [editOpen, setEditOpen] = useState(false);
    const [editData, setEditData] = useState(null);
    const orderingField = searchParams.get("ordering_field") || "";
    const orderingDirection = searchParams.get("ordering_direction") || "";
    const [selected, setSelected] = useState([]);

    const offset = Number(searchParams.get("offset") || 0);
    const limit = Number(searchParams.get("limit") || 10);
    const currentPage = Math.floor(offset / limit) + 1;

    const handlePageChange = (event, page) => {
        const newOffset = (page - 1) * limit;
        setSearchParams(prev => {
            prev.set("offset", newOffset);
            prev.set("limit", limit);
            return prev;
        });
    };

    const handleLimitChange = (event) => {
        const newLimit = event.target.value;
        setSearchParams(prev => {
            prev.set("limit", newLimit);
            prev.set("offset", 0); // Reset to first page
            return prev;
        });
    };

    const handleSort = (field) => {
        setSearchParams(prev => {
            const currentField = prev.get("ordering_field");
            const currentDirection = prev.get("ordering_direction") || "asc";

            if (currentField === field && currentDirection === "asc") {
                prev.set("ordering_direction", "desc");
            } else if (currentField === field && currentDirection === "desc") {
                prev.delete("ordering_field");
                prev.delete("ordering_direction");
            } else {
                prev.set("ordering_field", field);
                prev.set("ordering_direction", "asc");
            }
            return prev;
        });
    };

    //Handle Delete
    const handleDelete = async (productId) => {
        try {
            const response = await fetch(`http://127.0.0.1:8000/api/items/${productId}/`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setLoadData(loadData.filter((item) => item.id !== productId));
            } else {
                alert('Failed to delete item');
            }
        } catch (err) {
            console.error(err);
            alert('Error deleting item');
        }
    };



    // open the delete dialog 
    const toggleDelete = (newOpen) => {
        setDeleteOpen(newOpen)
    };

    // open the edit dialog
    const toggleEdit = (newOpen) => {
        setEditOpen(newOpen);
    };

    // handle edit
    const handleEdit = (data) => {
        setEditData(data);
        toggleEdit(true);
    };

    // handle update
    const handleUpdate = async () => {
        try {
            const response = await fetch(`http://127.0.0.1:8000/api/items/${editData.id}/`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(editData),
            });
            if (response.ok) {
                const updatedData = await response.json();
                setLoadData(loadData.map(item =>
                    item.id === updatedData.id ? updatedData : item
                ));
                toggleEdit(false);
                setEditData(null);
            } else {
                alert('Failed to update item');
            }
        } catch (err) {
            console.error(err);
            alert('Error updating item');
        }
    };

    // handle move to global/user
    const handleMoveToGlobal = async (isGlobal) => {
        if (selected.length === 0) {
            alert('Please select items first');
            return;
        }

        try {
            const updatePromises = selected.map(id =>
                fetch(`http://127.0.0.1:8000/api/items/${id}/`, {
                    method: 'PATCH',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    body: JSON.stringify({ is_global: isGlobal }),
                })
            );

            const responses = await Promise.all(updatePromises);
            const allSuccessful = responses.every(response => response.ok);

            if (allSuccessful) {
                const updatedItems = await Promise.all(responses.map(r => r.json()));
                setLoadData(loadData.map(item => {
                    const updated = updatedItems.find(u => u.id === item.id);
                    return updated ? updated : item;
                }));
                setSelected([]);
                alert(`Successfully moved ${selected.length} item(s) to ${isGlobal ? 'Admin' : 'User'}`);
            } else {
                alert('Some items failed to update');
            }
        } catch (err) {
            console.error(err);
            alert('Error updating items');
        }
    };
    return (
        <>
            <Container maxWidth="lg">
                <Cards
                    selected={selected}
                    isAdminMode={isAdminMode}
                    handleMoveToGlobal={handleMoveToGlobal}
                />
                <Box >
                    <TableContainer component={Paper} sx={{ marginTop: '20px' }}>
                        <Table aria-label="simple table">
                            <TableHead>
                                <TableRow>
                                    <TableCell><Checkbox checked={selected.length === loadData.length && loadData.length > 0}
                                        indeterminate={
                                            selected.length > 0 && selected.length < loadData.length
                                        }
                                        onChange={(e) => {
                                            if (e.target.checked) {
                                                setSelected(loadData.map(row => row.id));
                                            } else {
                                                setSelected([]);
                                            }
                                        }}
                                    /></TableCell>

                                    <TableCell onClick={() => handleSort("title")}>Title</TableCell>
                                    <TableCell onClick={() => handleSort("user_name")} >Names</TableCell>
                                    <TableCell onClick={() => handleSort("category")}>Category</TableCell>
                                    <TableCell onClick={() => handleSort("description")}>Description</TableCell>
                                    <TableCell align='center' >Action</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {loadData.map((data) => {
                                    const isChecked = selected.includes(data.id);
                                    const isEditable = isAdminMode ? data.is_global : !data.is_global;
                                    const rowOpacity = isEditable ? 1 : 0.4;
                                    const rowBgColor = isEditable ? 'inherit' : '#f5f5f5';

                                    return (
                                        <TableRow
                                            key={data.id}
                                            sx={{
                                                opacity: rowOpacity,
                                                backgroundColor: rowBgColor,
                                                '&:hover': {
                                                    backgroundColor: isEditable ? 'rgba(0, 0, 0, 0.04)' : rowBgColor
                                                }
                                            }}
                                        >
                                            <TableCell><Checkbox
                                                checked={isChecked}
                                                disabled={!isEditable}
                                                onChange={() => {
                                                    setSelected((prev) =>
                                                        isChecked
                                                            ? prev.filter(id => id !== data.id)
                                                            : [...prev, data.id]
                                                    );
                                                }}
                                            /></TableCell>
                                            <TableCell >{data.title}</TableCell>
                                            <TableCell sx={{
                                                color: data.is_global ? "blue" : "inherit",
                                                fontWeight: data.is_global ? "bold" : "normal"
                                            }} >{data.user_name}</TableCell>
                                            <TableCell >{data.category}</TableCell>
                                            <TableCell >{data.description}</TableCell>

                                            <TableCell>
                                                <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', p: 0 }}>
                                                    <IconButton
                                                        aria-label="edit"
                                                        onClick={() => handleEdit(data)}
                                                        disabled={!isEditable}
                                                    >
                                                        <ModeIcon size="small" />
                                                    </IconButton>
                                                    <IconButton
                                                        aria-label="delete"
                                                        onClick={() => {
                                                            setDeleteId(data.id);
                                                            toggleDelete(true);
                                                        }}
                                                        disabled={!isEditable}
                                                    >
                                                        <DeleteIcon size="small" />
                                                    </IconButton>
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })}
                            </TableBody>
                        </Table>
                    </TableContainer>

                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', my: 2, flexWrap: 'wrap', gap: 2 }}>
                        <FormControl size="small" sx={{ minWidth: 120 }}>
                            <InputLabel id="limit-select-label">Rows per page</InputLabel>
                            <Select
                                labelId="limit-select-label"
                                id="limit-select"
                                value={limit}
                                label="Rows per page"
                                onChange={handleLimitChange}
                            >
                                <MenuItem value={5}>5</MenuItem>
                                <MenuItem value={10}>10</MenuItem>
                                <MenuItem value={25}>25</MenuItem>
                                <MenuItem value={50}>50</MenuItem>
                            </Select>
                        </FormControl>

                        <Pagination
                            sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
                            count={Math.ceil(loadData.length / limit)}
                            page={currentPage}
                            onChange={handlePageChange}
                            color="primary"
                            size="small"
                            variant="text"
                        />
                    </Box>
                </Box>
            </Container >
            {/* Delete Dialog */}
            <Dialog open={deleteOpen}  >
                <DialogTitle >
                    Are you sure you want to delete this item?
                </DialogTitle>
                <DialogActions>
                    <Button
                        onClick={() => {
                            toggleDelete(false);
                            setDeleteId(null);
                        }
                        }
                        color="primary"
                    >
                        Cancel
                    </Button>
                    <Button
                        onClick={() => {
                            handleDelete(deleteId);
                            toggleDelete(false);
                            setDeleteId(null);
                        }}
                        color="primary"
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Edit Dialog */}
            <Dialog open={editOpen} maxWidth="sm" fullWidth>
                <DialogTitle>Edit Item</DialogTitle>
                <Box sx={{ p: 2 }}>
                    <TextField
                        fullWidth
                        label="Title"
                        value={editData?.title || ''}
                        onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Category"
                        value={editData?.category || ''}
                        onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Description"
                        multiline
                        rows={4}
                        value={editData?.description || ''}
                        onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                    />
                </Box>
                <DialogActions>
                    <Button
                        onClick={() => {
                            toggleEdit(false);
                            setEditData(null);
                        }}
                        color="primary"
                    >
                        Cancel
                    </Button>
                    <Button onClick={handleUpdate} color="primary" variant="contained">
                        Update
                    </Button>
                </DialogActions>
            </Dialog>

            {/* Edit Dialog */}
            <Dialog open={editOpen} maxWidth="sm" fullWidth>
                <DialogTitle>Edit Item</DialogTitle>
                <Box sx={{ p: 2 }}>
                    <TextField
                        fullWidth
                        label="Title"
                        value={editData?.title || ''}
                        onChange={(e) => setEditData({ ...editData, title: e.target.value })}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Category"
                        value={editData?.category || ''}
                        onChange={(e) => setEditData({ ...editData, category: e.target.value })}
                        sx={{ mb: 2 }}
                    />
                    <TextField
                        fullWidth
                        label="Description"
                        multiline
                        rows={4}
                        value={editData?.description || ''}
                        onChange={(e) => setEditData({ ...editData, description: e.target.value })}
                    />
                </Box>
                <DialogActions>
                    <Button
                        onClick={() => {
                            toggleEdit(false);
                            setEditData(null);
                        }}
                        color="primary"
                    >
                        Cancel
                    </Button>
                    <Button onClick={handleUpdate} color="primary" variant="contained">
                        Update
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    )
}
