import React, { useEffect, useState } from 'react';
import { getStats } from '../services/api';
import { Typography, Box } from '@mui/material';

const StatisticsPage = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    getStats().then(setData);
  }, []);

  return (
    <Box mt={4}>
      <Typography variant="h5">URL Statistics</Typography>
      {data.map((item, idx) => (
        <Box key={idx} sx={{ border: '1px dashed #888', p: 2, mt: 2 }}>
          <p>Short URL: {item.shortUrl}</p>
          <p>Created: {item.createdAt} | Expires: {item.expiryTime}</p>
          <p>Clicks: {item.totalClicks}</p>
          <ul>
            {item.clicks.map((click, i) => (
              <li key={i}>{click.timestamp} - {click.referrer} - {click.geo}</li>
            ))}
          </ul>
        </Box>
      ))}
    </Box>
  );
};

export default StatisticsPage;
