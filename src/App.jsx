import { useState } from 'react'
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Box, Button, CircularProgress, Container, FormControl, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';
import axios from 'axios';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#7C3AED' },
    background: { default: '#0D0D14', paper: '#13131F' },
    text: { primary: '#F0EEFF', secondary: '#8B85A8' },
  },
  typography: {
    fontFamily: '"Plus Jakarta Sans", sans-serif',
    h3: {
      fontFamily: '"Plus Jakarta Sans", sans-serif',
      fontWeight: 800,
      letterSpacing: '-1.5px',
    },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          backgroundColor: '#13131F',
          '& fieldset': { borderColor: '#2A2840' },
          '&:hover fieldset': { borderColor: '#4B46A0' },
          '&.Mui-focused fieldset': { borderColor: '#7C3AED', borderWidth: '1.5px' },
        },
        input: { color: '#F0EEFF' },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: '#5A5580',
          '&.Mui-focused': { color: '#A78BFA' },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        icon: { color: '#5A5580' },
      },
    },
    MuiMenuItem: {
      styleOverrides: {
        root: {
          backgroundColor: '#13131F',
          color: '#F0EEFF',
          '&:hover': { backgroundColor: '#1E1B35' },
          '&.Mui-selected': {
            backgroundColor: '#2D1B69',
            color: '#A78BFA',
            '&:hover': { backgroundColor: '#3D2880' },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundColor: '#13131F', border: '1px solid #2A2840' },
      },
    },
    MuiButton: {
      styleOverrides: {
        contained: {
          background: 'linear-gradient(135deg, #7C3AED 0%, #EC4899 100%)',
          color: '#fff',
          fontWeight: 700,
          letterSpacing: '0.05em',
          fontSize: '0.85rem',
          padding: '14px 24px',
          boxShadow: '0 4px 24px rgba(124,58,237,0.35)',
          '&:hover': {
            background: 'linear-gradient(135deg, #6D28D9 0%, #DB2777 100%)',
            boxShadow: '0 6px 32px rgba(124,58,237,0.5)',
          },
          '&:disabled': {
            background: '#1E1B35',
            color: '#3D3A60',
            boxShadow: 'none',
          },
        },
        outlined: {
          borderColor: '#2A2840',
          color: '#8B85A8',
          letterSpacing: '0.05em',
          fontSize: '0.85rem',
          fontWeight: 600,
          '&:hover': {
            borderColor: '#7C3AED',
            color: '#A78BFA',
            backgroundColor: 'rgba(124,58,237,0.08)',
          },
        },
      },
    },
  },
});

export default function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.post("https://email-writer-backend-ai.onrender.com/api/email/generate", {
        emailContent,
        tone
      });
      setGeneratedReply(typeof response.data === 'string' ? response.data : JSON.stringify(response.data));
    } catch (error) {
      setError('Failed to generate email reply. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        body { background-color: #0D0D14 !important; margin: 0; }
        * { box-sizing: border-box; }
      `}</style>

      <ThemeProvider theme={theme}>
        {/* Ambient blobs */}
        <Box sx={{
          position: 'fixed', inset: 0, zIndex: 0, overflow: 'hidden', pointerEvents: 'none',
        }}>
          <Box sx={{
            position: 'absolute', top: '-120px', left: '-80px',
            width: '480px', height: '480px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)',
          }} />
          <Box sx={{
            position: 'absolute', top: '200px', right: '-100px',
            width: '400px', height: '400px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(236,72,153,0.14) 0%, transparent 70%)',
          }} />
          <Box sx={{
            position: 'absolute', bottom: '0px', left: '30%',
            width: '350px', height: '350px', borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
          }} />
        </Box>

        <Box sx={{ minHeight: '100vh', py: 8, position: 'relative', zIndex: 1 }}>
          <Container maxWidth="md">

            {/* Header */}
            <Box sx={{ mb: 6, textAlign: 'center' }}>
              {/* Pill badge */}
              <Box sx={{
                display: 'inline-flex', alignItems: 'center', gap: 1,
                background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(236,72,153,0.2))',
                border: '1px solid rgba(124,58,237,0.4)',
                borderRadius: '999px',
                px: 2, py: 0.6, mb: 3,
              }}>
                <Box sx={{ width: 7, height: 7, borderRadius: '50%', background: 'linear-gradient(135deg, #7C3AED, #EC4899)', flexShrink: 0 }} />
                <Typography sx={{ fontSize: '0.72rem', fontWeight: 700, color: '#A78BFA', letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                  AI-Powered Tool
                </Typography>
              </Box>

              {/* Title — single line */}
              <Typography
                variant="h3"
                component="h1"
                sx={{
                  fontSize: { xs: '2.2rem', md: '3.2rem' },
                  lineHeight: 1.1,
                  mb: 2,
                  whiteSpace: 'nowrap',
                  background: 'linear-gradient(135deg, #E0D7FF 0%, #A78BFA 40%, #EC4899 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Email Reply Generator
              </Typography>

              <Typography sx={{ color: '#5A5580', fontSize: '1rem', maxWidth: '420px', mx: 'auto' }}>
                Paste an email, choose your tone, get a polished reply in seconds.
              </Typography>
            </Box>

            {/* Input Card */}
            <Box sx={{
              background: 'linear-gradient(145deg, #13131F, #0F0F1A)',
              border: '1px solid #2A2840',
              borderRadius: '18px',
              p: { xs: 3, md: 4 },
              mb: generatedReply || error ? 4 : 0,
              position: 'relative',
              overflow: 'hidden',
              '&::before': {
                content: '""',
                position: 'absolute',
                top: 0, left: 0, right: 0,
                height: '2px',
                background: 'linear-gradient(90deg, #7C3AED, #EC4899, #3B82F6)',
              },
            }}>
              {/* Section label */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2.5 }}>
                <Box sx={{
                  width: 28, height: 28, borderRadius: '8px',
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(236,72,153,0.3))',
                  border: '1px solid rgba(124,58,237,0.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '0.75rem',
                }}>
                  ✉️
                </Box>
                <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#5A5580', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Original Email
                </Typography>
              </Box>

              <TextField
                fullWidth multiline rows={7}
                variant="outlined"
                label="Paste email content here"
                value={emailContent}
                onChange={(e) => setEmailContent(e.target.value)}
                sx={{ mb: 3 }}
              />

              {/* Controls row */}
              <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
                <FormControl sx={{ minWidth: 200 }}>
                  <InputLabel>Tone (Optional)</InputLabel>
                  <Select value={tone} label="Tone (Optional)" onChange={(e) => setTone(e.target.value)}>
                    <MenuItem value="">None</MenuItem>
                    <MenuItem value="professional">Professional</MenuItem>
                    <MenuItem value="casual">Casual</MenuItem>
                    <MenuItem value="friendly">Friendly</MenuItem>
                  </Select>
                </FormControl>

                <Button
                  variant="contained"
                  onClick={handleSubmit}
                  disabled={!emailContent || loading}
                  sx={{ flex: 1, minWidth: 160, height: '56px', fontSize: '0.9rem' }}
                >
                  {loading
                    ? <CircularProgress size={20} sx={{ color: 'rgba(255,255,255,0.7)' }} />
                    : "✨ Generate Reply"
                  }
                </Button>
              </Box>
            </Box>

            {/* Error */}
            {error && (
              <Box sx={{
                background: 'rgba(239,68,68,0.08)',
                border: '1px solid rgba(239,68,68,0.3)',
                borderRadius: '12px',
                px: 3, py: 2, mb: 4,
              }}>
                <Typography sx={{ color: '#F87171', fontSize: '0.875rem' }}>{error}</Typography>
              </Box>
            )}

            {/* Output Card */}
            {generatedReply && (
              <Box sx={{
                background: 'linear-gradient(145deg, #13131F, #0F0F1A)',
                border: '1px solid #2A2840',
                borderRadius: '18px',
                p: { xs: 3, md: 4 },
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0, left: 0, right: 0,
                  height: '2px',
                  background: 'linear-gradient(90deg, #10B981, #3B82F6, #7C3AED)',
                },
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{
                      width: 28, height: 28, borderRadius: '8px',
                      background: 'linear-gradient(135deg, rgba(16,185,129,0.3), rgba(59,130,246,0.3))',
                      border: '1px solid rgba(16,185,129,0.4)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: '0.75rem',
                    }}>
                      💬
                    </Box>
                    <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, color: '#5A5580', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      Generated Reply
                    </Typography>
                  </Box>
                  {/* Live dot */}
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                    <Box sx={{ width: 7, height: 7, borderRadius: '50%', backgroundColor: '#10B981' }} />
                    <Typography sx={{ fontSize: '0.72rem', color: '#10B981', fontWeight: 600 }}>Ready</Typography>
                  </Box>
                </Box>

                <TextField
                  fullWidth multiline rows={8}
                  variant="outlined"
                  value={generatedReply}
                  inputProps={{ readOnly: true }}
                  sx={{
                    mb: 3,
                    '& .MuiOutlinedInput-root': { backgroundColor: '#0D0D14' },
                    '& fieldset': { borderColor: '#1E1B35 !important' },
                  }}
                />

                <Box sx={{ display: 'flex', gap: 2 }}>
                  <Button
                    variant="outlined"
                    onClick={() => navigator.clipboard.writeText(generatedReply)}
                    sx={{ borderColor: 'rgba(124,58,237,0.4)', color: '#A78BFA', '&:hover': { borderColor: '#7C3AED', backgroundColor: 'rgba(124,58,237,0.08)' } }}
                  >
                    📋 Copy to Clipboard
                  </Button>
                </Box>
              </Box>
            )}

          </Container>
        </Box>
      </ThemeProvider>
    </>
  );
}
