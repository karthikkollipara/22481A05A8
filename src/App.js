import React, { useState, useEffect } from 'react';
import ShortenerForm from './components/ShortenerForm';
import ShortenedList from './components/ShortenedList';
import StatisticsPage from './components/StatisticsPage';
import { getToken } from './services/api';
import { Container, Typography } from '@mui/material';

function App() {
  const [links, setLinks] = useState([]);

  useEffect(() => {
    getToken(); // get auth token on load
  }, []);

  const handleShorten = (data) => {
    setLinks(prev => [...prev, data]);
  };

  return (
    <Container>
      <Typography variant="h4" sx={{ my: 2 }}>AffordMed URL Shortener</Typography>
      <ShortenerForm onShorten={handleShorten} />
      <ShortenedList links={links} />
      <StatisticsPage />
    </Container>
  );
}

export default App;
