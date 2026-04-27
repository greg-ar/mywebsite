import { AppBar, IconButton, Toolbar, Typography } from "@mui/material";
import GitHubIcon from '@mui/icons-material/GitHub';
import InstagramIcon from '@mui/icons-material/Instagram';
import MailIcon from '@mui/icons-material/Mail';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import NavBar from "./Navbar";

export default function Header(){
    return (
        <AppBar>
            <Toolbar>
                <Typography variant="h6" sx={{fontFamily:'Techfont'}}>Gregory Arapis - Fullstack Developer</Typography>
                <NavBar />
                <IconButton aria-label="git-hub" href="https://github.com/gregardev" target="_blank">
                    <GitHubIcon fontSize="large"/>
                </IconButton>
                <IconButton aria-label="git-hub" href="https://www.linkedin.com/in/gregardev" target="_blank">
                    <LinkedInIcon fontSize="large"/>
                </IconButton>
                <IconButton aria-label="git-hub" href="https://www.instagram.com/gregardev/" target="_blank">
                    <InstagramIcon fontSize="large"/>
                </IconButton>
                <IconButton aria-label="git-hub" href="mailto:contact@gregar.dev">
                    <MailIcon fontSize="large"/>
                </IconButton>
            </Toolbar>
        </AppBar>
    );
}
