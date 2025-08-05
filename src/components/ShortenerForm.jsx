import React, { useState } from 'react';
import { TextField, Button, Box } from '@mui/material';
import { shortenURL } from '../services/api';
import { logEvent } from './LoggerMiddleware';

const ShortenerForm = ({ onShorten }) => {
  const [longURL, setLongURL] = useState('');
  const [validity, setValidity] = useState('');
  const [customCode, setCustomCode] = useState('');

  const handleSubmit = async () => {
    if (!longURL) return alert("URL is required");

    const urlObj = {
      longUrl: longURL,
      validity: validity || 30,
      customCode: customCode.trim() || null
    };

    try {
      const result = await shortenURL(urlObj);
      onShorten(result);
      logEvent("URL_SHORTENED", result);
    } catch (err) {
      alert("Error shortening URL.");
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <TextField label="Long URL" fullWidth value={longURL} onChange={e => setLongURL(e.target.value)} />
      <TextField label="Validity (minutes)" fullWidth value={validity} onChange={e => setValidity(e.target.value)} />
      <TextField label="Custom Shortcode (optional)" fullWidth value={customCode} onChange={e => setCustomCode(e.target.value)} />
      <Button variant="contained" onClick={handleSubmit}>Shorten</Button>
    </Box>
  );
};

export default ShortenerForm;
