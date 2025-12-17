import Box from '@mui/material/Box';
import React, { useEffect, useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import InputBase from '@mui/material/InputBase';
import AddProduct from '../AddRow/Additem';
import PublicIcon from '@mui/icons-material/Public';
import GetAppIcon from '@mui/icons-material/GetApp';
import SearchIcon from '@mui/icons-material/Search';
import IconButton from '@mui/material/IconButton'
import useFetch from '../../Hooks/Fetcch';
import AddIcon from '@mui/icons-material/Add';
export default function Cards({ selected = [], isAdminMode = true, handleMoveToGlobal }) {


    //Hooks data fetch
    const { loadData, setSearchParams } = useFetch();


    // for search input toggle
    const [isSearch, setIssearch] = useState(false);
    const [open, setOpen] = useState(false);
    const [search, setSearch] = useState('');






    const handlChange = (e) => {
        const inputValue = e.target.value;
        setSearch(inputValue);

        setSearchParams((prev) => {
            prev.set("search", inputValue);
            prev.set("offset", 0); // reset pagination
            return prev;
        });
    };

    return (
        <>
            <Card elevation={0}>
                <CardContent>
                    <Box sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        flexWrap: 'nowrap'
                    }}>
                        <Box
                            sx={{
                                display: 'flex',
                                alignItems: 'center',
                                overflow: 'hidden',
                                width: {
                                    xs: isSearch ? '50%' : 0,
                                    md: '40%',
                                },
                                transition: 'width 0.3s ease',
                                flexShrink: 0,
                            }}>
                            <InputBase
                                sx={{
                                    width: {
                                        xs: '50%',
                                        md: '80%',
                                        lg: '100%'
                                    },
                                    p: 1
                                }}
                                placeholder="Search"
                                value={search}
                                onChange={handlChange}
                            />
                            <IconButton
                                type="button"
                                sx={{ display: { xs: 'flex' }, p: 1 }}
                                aria-label="search"
                                onClick={() => setIssearch((prev) => !prev)}
                            >
                                <SearchIcon />
                            </IconButton>
                        </Box>
                        <Box sx={{
                            display: 'flex',
                            gap: 1,
                            ml: 'auto',
                            flexShrink: '0',
                        }}>
                            {!isAdminMode && (
                                <Button
                                    variant="contained"
                                    color="primary"
                                    startIcon={<PublicIcon />}
                                    onClick={() => handleMoveToGlobal && handleMoveToGlobal(true)}
                                    disabled={selected.length === 0}
                                >
                                    <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
                                        Move To Admin {selected.length > 0 && `(${selected.length})`}
                                    </Box>
                                </Button>
                            )}
                            {isAdminMode && (
                                <Button
                                    variant="contained"
                                    color="secondary"
                                    startIcon={<PublicIcon />}
                                    onClick={() => handleMoveToGlobal && handleMoveToGlobal(false)}
                                    disabled={selected.length === 0}
                                >
                                    <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
                                        Move To User {selected.length > 0 && `(${selected.length})`}
                                    </Box>
                                </Button>
                            )}
                        </Box>

                        <Box align="center">
                            <Button variant="contained" onClick={() => setOpen(true)} color="primary" startIcon={<AddIcon />}>
                                <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
                                    Create
                                </Box>
                            </Button>
                        </Box>

                        <Box align="center">
                            <Button variant="contained" color="primary" startIcon={<GetAppIcon />}>
                                <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
                                    Export as CV
                                </Box>
                            </Button>
                        </Box>
                    </Box>

                </CardContent>
            </Card>
            <AddProduct open={open} onClose={() => setOpen(false)} />
        </>
    );
}
