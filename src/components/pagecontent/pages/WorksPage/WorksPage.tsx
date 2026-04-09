import { Box, Divider, Tab, Tabs, Typography } from "@mui/material";

import {works} from './works';
import { useState } from "react";
import WorkView from "./WorkView";


export default function WorksPage(){

    const [activeWork, setActiveWork] = useState(0);

    function handleTabChange(_event: React.SyntheticEvent, newActiveWork: number){
        setActiveWork(newActiveWork);
    }

    return (
        <Box
            sx={{
                textAlign:'center'
            }}
        >
            <Typography>
                Bellow are some of the projects that I developed for various clients
            </Typography>
            <Tabs value={activeWork} onChange={handleTabChange} sx={{height:1}} centered>
                {works.map((work)=>(
                    <Tab 
                        sx={{
                            textTransform: 'none', 
                            borderTopLeftRadius:20,
                            borderTopRightRadius:20,
                        }}
                        label={work.domain}
                    />
                ))}
            </Tabs>
            <Divider />
            <WorkView domain={works[activeWork].domain} />
        </Box>
    );
}