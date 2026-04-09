import { Box, Divider, Tab, Tabs } from "@mui/material";
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";

import {pages} from '../pagecontent/pages/pages';

export default function NavBar(){

    const [activeTab, setActiveTab] = useState(0);
    
    let location = useLocation();
    let navigate = useNavigate();


    function handleTabChange(_event: React.SyntheticEvent, newActiveTab: number){
        setActiveTab(newActiveTab);
        navigate(pages[newActiveTab].rt)

    }

    useEffect(function(){
        const newTabIndex = pages.findIndex(page => page.rt === location.pathname);
        setActiveTab(newTabIndex);
    },[location]);

    return(
        <Box
            sx={{flexGrow:1}}
        >
            <Tabs value={activeTab} onChange={handleTabChange} centered>
                {pages.map((page)=>(
                    <Tab sx={{textTransform: 'none', borderTopLeftRadius:20,borderTopRightRadius:20}} label={page.label} id={page.id}/>
                ))}
            </Tabs>
            <Divider />
        </Box>

        );
}