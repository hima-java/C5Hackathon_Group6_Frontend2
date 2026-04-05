import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import Layout from './components/layout/Layout';
import ResearchAssistant from './pages/ResearchAssistant';
import './styles/index.css';

function App() {
  return (
    <Layout>
      <Container fluid className="px-4">
        <Routes>
          <Route path="/" element={<ResearchAssistant />} />
        </Routes>
      </Container>
    </Layout>
  );
}

export default App;
