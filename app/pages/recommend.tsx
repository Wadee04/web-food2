import React, { Component } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Col, Row, Stack, Image, Navbar } from "react-bootstrap";
import { Container } from "react-bootstrap";


export class Recommend extends Component {
  render() {
    return (
      <div>
        <h2 style={{ textAlign: 'center', fontFamily:'Sriracha', position: 'relative', top: '20px', right: '60px'  }}>🍛----------- รวมสูตรอาหารอร่อย -----------🍛 </h2>
      <Container className='my-4'>
        <Row className='g-4'
        style={{position: 'relative', top: '50px'}}>
            {/* 1 คาโบนาร่า */}
            <Col xs={12} sm={4} className='d-flex'>
              <Card style={{ width: '18rem', position: 'relative', left:'30px' }}>
                <Card.Title>
                  <h3 style={{ textAlign: 'center', fontFamily:'Prompt' }}>สูตรแนะนำ</h3>
                </Card.Title>
                <Card.Img variant="top" src="public/food/kaopad.png" />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '19px' }}>
                    เมนูแนะนำกินได้ทั้งเด็กและผู้ใหญ่ เมนูง่ายๆ กินได้ทั้งครอบครัว
                  </Card.Text>
                  <Button variant="primary" style={{fontFamily:'Prompt', position: 'relative', top: '20px'}}>สูตร</Button>
                </Card.Body>
              </Card>
            </Col>
            {/* 2 แฮมเบอร์เกอร์*/}
            <Col xs={12} sm={4} className='d-flex'>
              <Card style={{ width: '18rem', position: 'relative', left:'30px' }}>
                <Card.Title>
                  <h3 style={{ textAlign: 'center', fontFamily:'Prompt' }}>สูตรใหม่ล่าสุด</h3>
                </Card.Title>
                <Card.Img variant="top" src="public/food/toomyum.png" />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt' }}>
                    สูตรใหม่เป็นอาหารประจำชาติไทย อร่อย ซดน้ำร้อนๆ
                  </Card.Text>
                  <Button variant="primary" style={{fontFamily:'Prompt'}}>สูตร</Button>
                </Card.Body>
              </Card>
            </Col>
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '18rem', position: 'relative', left:'40px' }}>
                <Card.Title >
                  <h3 style={{ textAlign: 'center', fontFamily:'Prompt' }}>สูตรยอดนิยม</h3>
                </Card.Title>
                <Card.Img variant="top" src="public/food/kaopad.png" />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '17px' }}>
                    เมนูยอดนิยม ไม่รู้จะกินอะไร ต้องผัดกะเพรา
                  </Card.Text>
                  <Button variant="primary" style={{fontFamily:'Prompt', position: 'relative', top: '17px'}}>สูตร</Button>
                </Card.Body>
              </Card>
            </Col>
        </Row>
        </Container>
        </div>
    )
}
}

export default Recommend