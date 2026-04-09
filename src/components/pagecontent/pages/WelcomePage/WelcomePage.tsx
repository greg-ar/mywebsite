import { Box, Typography } from "@mui/material";

export default function WelcomePage() {
  return (
    <Box
      sx={{maxWidth:'800px'}}
    >
        <Typography variant="body1" sx={{m:1}}>
          I am Gregory Arapis and I am a self taught full stack developer. I'm currently finishing my degree in Computer Science in National and Kapodestrian University of Athens, Greece. I began from simple html pages for friends and I now operate as a freelance developer.
        </Typography>
        <Typography variant="body1" sx={{m:1}}>
          I specialize in React and Node with either javascript or typescript, but I can also manage more traditional methods of web developing and hosting such as PHP and using the Apache Tomcat.
        </Typography>
        <Typography variant="body1" sx={{m:1}}>
          I am also skilled in C/C++, Python, Java and I can administrate Linux systems.
        </Typography>
    </Box>
  );
}