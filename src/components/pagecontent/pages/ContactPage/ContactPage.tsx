import { Alert, Box, Button, CircularProgress, Container, Paper, TextField, Typography } from "@mui/material";
import emailjs from '@emailjs/browser';
import { useRef, useState } from "react";
import { Turnstile } from "react-turnstile";

export default function ContactPage(){

    const formRef = useRef<HTMLFormElement>(null);
    const [loading, setLoading] = useState(false);
    const [captchaPassed, setCaptchaPassed] = useState(false);
    const [status, setStatus] = useState({ err:false, message: '' });

    async function handleSubmit(e: React.SyntheticEvent) {
        e.preventDefault();

        if (captchaPassed) {
            setStatus({ err: true, message: 'Please complete the CAPTCHA verification first. ⚡︎ ⋆.˚ 🤖ིྀ˚.⋆ ⚡︎' });
            return;
        }

        setLoading(true);
        setStatus({err:false,message:''});
        console.log("Debug: envs:",import.meta.env.VITE_EMAILJS_SERVICE)
        try {
            await emailjs.sendForm(
                import.meta.env.VITE_EMAILJS_SERVICE,
                import.meta.env.VITE_EMAILJS_TEMPLATE,
                formRef.current!,
                import.meta.env.VITE_EMAILJS_PUBLICKEY
            );
            setStatus({err: false, message: 'Message send successfully!'});
            if (formRef.current) formRef.current.reset();
        } catch (error: any) {
            setStatus({ err: true, message: 'Failed to send message. Please try again.' });
            console.log('Error:',error.message)
        } finally {
            setLoading(false);
        }
    };

    async function handleCAPTCHAverify(token:string) {
        try {
            const res:Response = await fetch("/api/verify",{
                method: "POST",
                headers: {
                    "Content-Type" : "application/json",
                },
                body: JSON.stringify({token})
            }) 

            if (res.ok) {
                setStatus({err:false,message:''});
                setCaptchaPassed(true);
            }
        } catch (error:any) {
            setCaptchaPassed(false);
            console.error("Error verifying CAPTCHA:", error);
        }
    }

    function handleCAPTCHAexpired(){
        setCaptchaPassed(false);
    }

    return (
        <Box
            sx={{
                textAlign:"center"
            }}
        >
            <Typography variant="h6">Contact me for any project you need my help implementing!</Typography>
            <Container maxWidth="sm" sx={{ py: 4 }}>
            <Paper>
                <Box
                component="form"
                ref={formRef}
                onSubmit={handleSubmit}
                sx={{ p: 2 }}
                >
                <Typography variant="h5" gutterBottom>
                    Contact Form
                </Typography>

                {status.message && (
                    <Alert severity={status.err?'error':'success'} sx={{ mb: 2 }}>
                    {status.message}
                    </Alert>
                )}

                <TextField
                    required
                    fullWidth
                    label="Full Name"
                    name="user_name"
                    margin="normal"
                    variant="outlined"
                />

                <TextField
                    required
                    fullWidth
                    label="Email"
                    name="user_email"
                    type="email"
                    margin="normal"
                    variant="outlined"
                />

                <TextField
                    required
                    fullWidth
                    label="Service"
                    name="service"
                    margin="normal"
                    variant="outlined"
                />

                <TextField
                    required
                    fullWidth
                    label="Message"
                    name="message"
                    multiline
                    rows={5}
                    margin="normal"
                    variant="outlined"
                />
                
                <Turnstile
                    sitekey={import.meta.env.VITE_TURNSTILE_PUBLIC_SITEKEY}
                    onVerify={handleCAPTCHAverify}
                    onExpire={handleCAPTCHAexpired}
                />

                <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={loading}
                    fullWidth
                    sx={{ mt: 2, textTransform:'none' }}
                >
                    {loading ? <CircularProgress size={24} /> : 'Send Contact Request'}
                </Button>
                </Box>
                </Paper>
</Container>
        </Box>
    );
}