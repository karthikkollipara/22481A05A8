import React from 'react';
import { Box, Typography } from '@mui/material';

const ShortenedList = ({ links }) => {
  return (
    <Box mt={4}>
      <Typography variant="h6">Shortened URLs</Typography>
      {links.map((link, idx) => (
        <Box key={idx} sx={{ border: '1px solid #ccc', p: 2, my: 1 }}>
          <p><strong>Original:</strong> {link.longUrl}</p>
          <p><strong>Short:</strong> <a href={link.shortUrl} target="_blank" rel="noreferrer">{link.shortUrl}</a></p>
          <p><strong>Expires At:</strong> {link.expiryTime}</p>
        </Box>
      ))}
    </Box>
  );
};

export default ShortenedList;
