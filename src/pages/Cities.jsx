import React from 'react';
import { Link } from 'react-router-dom';
import weatherData from '../data/weather.json';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';

export default function Cities() {
  return (
    <Container className="my-3">
      <h2>Varosok</h2>
      <p>Magyarorszag varosainak idojarasi adatai</p>

      <Row>
        {weatherData.map((c) => (
          <Col key={c.id} xs={12} sm={6} md={4} lg={3} className="mb-3">
            <Card>
              <Card.Body>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Card.Title className="mb-0">{c.name}</Card.Title>
                  <div style={{ fontSize: '1.5rem' }}>{c.icon}</div>
                </div>

                <Card.Text className="mt-2">
                  <strong>Homerseklet:</strong> {c.temp} °C
                  <br />
                  <strong>Paratartalom:</strong> {c.humidity} %
                  <br />
                  <strong>Szel:</strong> {c.wind} km/h
                </Card.Text>

                <div className="d-flex justify-content-end">
                  <Link to={`/cities/${c.id}`}>
                    <Button variant="primary">Reszletek</Button>
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}
