import React from 'react';
import { Card, Form, Button, Alert, Row, Col } from 'react-bootstrap';
import { useResearch } from '../hooks/useResearch';
import { formatMarkdown, extractErrorMessage, getFileSummary } from '../utils/helpers';
import './ResearchAssistant.css';

const ResearchAssistant = () => {
  const {
    query,
    setQuery,
    openRouterKey,
    setOpenRouterKey,
    tavilyKey,
    setTavilyKey,
    maxHops,
    setMaxHops,
    files,
    setFiles,
    loading,
    error,
    result,
    submitResearch,
    resetForm,
  } = useResearch();

  const handleSubmit = (e) => {
    e.preventDefault();
    submitResearch();
  };

  return (
    <div className="research-page">
      <Card className="research-card shadow-sm">
        <Card.Header className="research-header">
          <h1>Research Assistant</h1>
          <p className="text-muted mb-0">
            Create faster research with LangGraph, PDF context, and AI-generated insights.
          </p>
          <div className="feature-chips mt-2">
            {['Retrieval', 'PDF RAG', 'AI analysis', 'Structured report'].map((label) => (
              <span key={label} className="feature-chip">{label}</span>
            ))}
          </div>
        </Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Research question</Form.Label>
              <Form.Control
                as="textarea"
                rows={4}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="e.g. Compare recent LLM efficiency techniques"
                required
              />
            </Form.Group>

            <Row className="mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>OpenRouter API Key</Form.Label>
                  <Form.Control
                    type="password"
                    value={openRouterKey}
                    onChange={(e) => setOpenRouterKey(e.target.value)}
                    placeholder="Enter your OpenRouter key"
                    required
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Tavily API Key (optional)</Form.Label>
                  <Form.Control
                    type="password"
                    value={tavilyKey}
                    onChange={(e) => setTavilyKey(e.target.value)}
                    placeholder="Optional live search key"
                  />
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-3">
              <Col md={3}>
                <Form.Group>
                  <Form.Label>Max retrieval hops</Form.Label>
                  <Form.Select
                    value={maxHops}
                    onChange={(e) => setMaxHops(Number(e.target.value))}
                  >
                    {[1, 2, 3, 4].map((value) => (
                      <option key={value} value={value}>{value}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={9}>
                <Form.Group>
                  <Form.Label>Upload PDFs for context</Form.Label>
                  <Form.Control
                    type="file"
                    accept="application/pdf"
                    multiple
                    onChange={setFiles}
                  />
                  <Form.Text className="text-muted">
                    {getFileSummary(files)}
                  </Form.Text>
                </Form.Group>
              </Col>
            </Row>

            {error && <Alert variant="danger">{error}</Alert>}

            <div className="d-flex gap-2 flex-wrap">
              <Button variant="primary" type="submit" disabled={loading}>
                {loading ? 'Running investigation…' : 'Run investigation'}
              </Button>
              <Button variant="outline-secondary" onClick={resetForm}>
                Reset form
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>

      {result && (
        <div className="research-results mt-4">
          <Card className="mb-3">
            <Card.Body>
              <h2>Report</h2>
              <div dangerouslySetInnerHTML={{ __html: formatMarkdown(result.report) || '<em>No report generated.</em>' }} />
            </Card.Body>
          </Card>

          <Card className="mb-3">
            <Card.Body>
              <h2>Critical analysis</h2>
              <div dangerouslySetInnerHTML={{ __html: formatMarkdown(result.analysis) || '<em>No analysis available.</em>' }} />
            </Card.Body>
          </Card>

          <Card className="mb-3">
            <Card.Body>
              <h2>Insights</h2>
              <div dangerouslySetInnerHTML={{ __html: formatMarkdown(result.insights) || '<em>No insights available.</em>' }} />
            </Card.Body>
          </Card>

          <Card>
            <Card.Body>
              <h2>Retrieved source excerpts</h2>
              {result.sources?.length ? (
                <div className="source-list">
                  {result.sources.map((source) => (
                    <div key={source.id} className="source-item">
                      <strong>{source.id}</strong> <span className="text-muted">({source.tool})</span>
                      <p>{source.content}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-muted">No sources were returned.</p>
              )}
            </Card.Body>
          </Card>
        </div>
      )}
    </div>
  );
};

export default ResearchAssistant;
