import Container from '@mui/material/Container';
import { BrowserRouter, Route, Routes } from 'react-router';
import { StatTrackerApp } from '@/pages/StatTrackerApp';

function App() {
  return (
    <BrowserRouter>
      <Container maxWidth="sm" sx={{ mt: 4 }}>
        <Routes>
          <Route path="/" element={<StatTrackerApp />} />
        </Routes>
      </Container>
    </BrowserRouter>
  );
}

export default App;
