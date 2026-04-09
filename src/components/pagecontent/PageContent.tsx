import { Box, Paper } from "@mui/material";
import { Route, Routes } from "react-router";

import {pages} from './pages/pages';

export default function PageContent(){
    return (
        <Box
            sx={{
                pt:10
            }} 
        >
            <Box
                sx={{
                    display:"flex",
                    justifyContent:'center',
                    alignItems:'center'
                }}
            >
                <Paper
                    sx={{
                        backgroundColor: 'rgb(0 0 0 / 0.8)',
                        p:1,
                    }}
                >
                    <Routes>
                        {pages.map((page)=>(
                            <Route path={page.rt} element={<page.element />} />
                        ))}
                    </Routes>

                </Paper>
            </Box>
            
        </Box>
    );
}