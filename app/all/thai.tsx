import React, { Component } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Col, Row, Stack, Image, Navbar } from "react-bootstrap";
import { Container } from "react-bootstrap";
import Placeholder from 'react-bootstrap/Placeholder';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Nav  from 'react-bootstrap/Nav';
import Form from 'react-bootstrap/Form';

export class Thai extends Component {
  render() {
    return (
      <div>
        <div>
        <div>
        <div style={{backgroundColor:'#1c2b6eff', padding:'10px'}}>
            <Row>
            <Col>
                <Stack direction="horizontal" gap={3} >
                <Navbar.Brand href="#home">
                    <img src={"public/image/logo.PNG"} className="img-fluid" alt="" style={{width:"100px", height:"100px"}}/>
                </Navbar.Brand>
                <div >
                    <div style={{ fontSize: '32px ', fontWeight:'bold', fontFamily:'Luckiest Guy', color:'#ffffffff', letterSpacing: '2px'}}>THE WORLD OF FOOD</div>
                    <div style={{fontFamily:'Eagle Lake', fontWeight:'bold', color:'#ffffffff'}}>By Darawadee Arlai</div>
                </div>
                <div className="ms-auto" style={{color:'#ffffffff', fontFamily:'Prompt'}}>เปลี่ยนภาษา</div>
                <div className="vr" style={{ height:'30px', alignSelf:'center', color:'#ffffffff'}} />
                  <div style={{color:'#ffffffff', fontFamily:'Prompt'}}>เข้าสู่ระบบ</div>
                  <div style={{color:'#ffffffff'}}>
                    <DropdownButton
                      as={ButtonGroup}
                      title="Menu   "
                      id="bg-vertical-dropdown-1"
                      style={{fontFamily:'Prompt'}}
                    >
                    <Dropdown.Item eventKey="1" href='/thai'>เมนูอาหารไทย</Dropdown.Item>
                    <Dropdown.Item eventKey="2" href='/japan'>เมนูอาหารญี่ปุ่น</Dropdown.Item>
                    <Dropdown.Item eventKey="2" href='/europe'>เมนูอาหารยุโรป</Dropdown.Item>
                    <Dropdown.Item eventKey="2" href='/bakery'>เบเกอรี่</Dropdown.Item>
                    <Dropdown.Item eventKey="2" href='/cleanfood'>อาหารรักสุขภาพ</Dropdown.Item>
                    </DropdownButton>

                  </div>
                </Stack>
             </Col>
           </Row>
        </div>
        <Nav
      defaultActiveKey="profile"
      id="fill-tab-example"
      className="mb-3"
      fill
      style={{fontFamily:'Prompt' }}
    >
        <Nav variant="tabs" defaultActiveKey="/home">
          <Nav.Item>
            <Nav.Link href="/home" style={{width:'380px'}}>หน้าหลัก</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="/fav" style={{width:'380px'}}>รายการโปรด</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="/review" style={{width:'380px'}}>รีวิวจากลูกค้า</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="/contact" style={{width:'380px'}}>ติดต่อฉัน</Nav.Link>
          </Nav.Item>          
          <Nav.Item>
            <Nav.Link href="/about" style={{width:'380px'}}>เกี่ยวกับฉัน</Nav.Link>
          </Nav.Item>
        </Nav>
    </Nav>
      </div>
        <Navbar className="bg-body-tertiary justify-content-between"style={{position: 'relative', top: '-16px'}} >
        <Form>
          <Row >
            <Col style={{position: 'relative', top: '8px', left: '20px', fontFamily:'Prompt' }}>
              <h5>ค้นหาเมนูที่สนใจได้เลยค่ะ </h5>
            </Col>
            <Col xs="auto"  >
              <Form.Control
                type="text"
                placeholder="Search"
                className=" mr-sm-2"
                style={{position: 'relative', top: '1px', left: '1300px', fontFamily:'Prompt' }}
              /> 
            </Col>
            <Col xs="auto">
              <Button type="submit" 
              style={{position: 'relative', top: '1px', left: '1300px', fontFamily:'Prompt'  }}>Submit
              </Button>
            </Col>
          </Row>
        </Form>
      </Navbar>
      </div>
        <Container className='my-4' style={{position: 'relative', top: '1px'}}>
          <div>
            <h2 style={{fontFamily:'Sriracha', position: 'relative', top: '20px', left: '20px'  }}>เมนูอาหารไทย :</h2>
          <Row className='g-4'
          style={{position: 'relative', top: '50px'}}>
              {/* ก๋วยเตียว */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/noodle.png" style={{ width: '250px', height: '250px', objectFit: 'contain', position: 'relative', top: '-20px', left: '30px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '-20px' }} >
                    <h4>สูตรก๋วยเตี๋ยวหมูเลียง</h4>
                    1.เส้น <br />
                    2.หมู่หั่นชิ้น <br />
                    4.ผักบุ้ง <br />
                    5.สามเกลอ<br />
                    6.สับปะรด <br />
                    7.ถั่วงอก... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            {/* ข้าวผัด*/}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/kaopad.png" style={{ width: '300px', height: '250px', objectFit: 'contain', position: 'relative', top: '-20px', left: '20px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '-20px' }} >
                    <h4>สูตรข้าวผัด</h4>
                    1.ไข่ไก่ <br />
                    2.ข้าว <br />
                    4.กระทียม <br />
                    5.ต้นหอม<br />
                    6.แตงกวา <br />
                    7.น้ำมันพืช... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            {/* ต้มยำกุ้ง */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem',height:'30rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/toomyum.png" style={{ width: '300px', height:'300px', objectFit:'contain', position:'relative', top:'-20px', left: '20px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '-30px' }} >
                    <h4>สูตรต้มยำกุ้ง</h4>
                    1.กุ้งแม่น้ำ <br />
                    2.ตะไคร้ <br />
                    4.ใบมะกรูด <br />
                    5.รากผักชี <br />
                    6.เห็ดฟาง <br />
                    7.น้ำมะนาว... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            {/* ผัดกะเพรา */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/padkapao.png" style={{ width: '250px', height: '250px', objectFit: 'contain', position: 'relative', top: '-20px', left: '40px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '-20px' }} >
                    <h4>สูตรผัดกะเพรา</h4>
                    1.หมูสับ <br />
                    2.ใบกะเพรา <br />
                    4.กระเที่ยม <br />
                    5.พริก<br />
                    6.รสดี <br />
                    7.น้ำตาล... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
              {/* ตำไทย */}
            <Col xs={12} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/tamthai.png" style={{ width: '250px', height: '220px', objectFit: 'contain', position: 'relative', top: '-10px', left: '50px'}}/>
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt' }}>
                    <h4>สูตรตำไทย </h4>
                    1.มะละกอดิบ <br />
                    2.น้ำมะนาว <br />
                    4.ถั่วฟักยาว <br />
                    5.กระเทียม <br />
                    6.พริกแดง <br />
                    7.น้ำปลา... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            {/* ผัดไทย */}
            <Col xs={12} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/padtai.png" style={{ width: '220px', height: '240px', position: 'relative', top: '-20px', left: '60px'}}/>
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '-22px' }}>
                    <h4>สูตรผัดไทย</h4>
                    1.เส้นจันท์ <br />
                    2.กุ้งสด <br />
                    4.ไข่ไก่ <br />
                    5.มะนาว<br />
                    6.ใบกุ่ยช่าย <br />
                    7.น้ำมันพืช... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
          </div>
          </Container>
      </div>
    )
  }
}

export default Thai