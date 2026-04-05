import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <header className="app-header">
        <Container fluid>
          <Row className="align-items-center py-2">
            <Col>
              <h1 className="app-title">Research Assistant</h1>
            </Col>
          </Row>
        </Container>
      </header>
      <main className="app-main">
        <Container fluid className="py-4">
          {children}
        </Container>
      </main>
    </div>
  );
};

export default Layout;
