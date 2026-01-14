import React, { useState } from 'react';
import weatherData from '../data/weather.json';
import { Container, Row, Col, Card, Button, Form } from 'react-bootstrap';
import { Link } from 'react-router-dom';

export default function Search() {
  const [q, setQ] = useState('');

  const results = weatherData.filter((w) => w.name.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <Container className="my-3">
      <h2>Kereses</h2>
      <Form>
        <Form.Control
          type="text"
          placeholder="Írj be egy városnevet"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </Form>

      <Row className="mt-3">
        {results.length === 0 && <p>Nincs talalat</p>}
        {results.map((c) => (
          <Col key={c.id} xs={12} sm={6} md={4} className="mb-3">
            <Card>
              <Card.Body>
                <Card.Title>{c.name} {c.icon}</Card.Title>
                <Card.Text>
                  Homerseklet: {c.temp} °C
                  <br />Paratartalom: {c.humidity} %
                  <br />Szel: {c.wind} km/h
                </Card.Text>
                <Link to={`/cities/${c.id}`}>
                  <Button variant="primary">Reszletek</Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
