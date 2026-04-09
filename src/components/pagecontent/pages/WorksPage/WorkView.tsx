import { Box} from "@mui/material";


export default function WorkView(props: { domain: string }){

    return(
    <Box>
        <iframe 
            src={"https://"+props.domain} 
            title={props.domain}
            height='700px'
            width='1300px'
        ></iframe> 
    </Box>
        
    )
}