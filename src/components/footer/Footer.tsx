import { Box, Paper, Typography } from "@mui/material";

export default function Footer(){
    return (
        <Box
            sx={{
                position:'fixed',
                left: 0,
                bottom: 0,
                width: '100%',
                textAlign:'center'
            }} 
        >
            <Paper 
                sx={{p:0.5}}
            >
                <Typography variant="caption">
                    Background Image by <a href="https://pixabay.com/photos/programming-html-css-javascript-1873854/" target="_blank">Boskampi</a>. Page Icon by <a href="https://icons8.com/" target="_blank">icons8.com</a>.
                </Typography>
            </Paper>

        </Box>
        
    );
}