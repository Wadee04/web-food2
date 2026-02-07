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


export class Favorites extends Component {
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
            <h2 style={{fontFamily:'Sriracha', position: 'relative', top: '20px', left: '20px'  }}>รายการโปรด :</h2>
          <Row className='g-4'
          style={{position: 'relative', top: '50px'}}>
              {/* ก๋วยเตี๋ยว */}
              <Col xs={12} sm={4} className='d-flex'>
                <Card style={{ width: '22rem', position: 'relative', left:'-10px' }}>
                  <Card.Title>
                    <h3 style={{ textAlign: 'center', fontFamily:'Prompt', position: 'relative', top: '19px' }}>ก๋วยเตี๋ยว</h3>
                  </Card.Title>
                  <Card.Img variant="top" src="public/food/noodle.png" style={{width:'250px', height:'200px',position: 'relative', top: '19px', left:'50px'}} />
                  <Card.Body>
                    <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '19px' }}>
                      เมนูเส้นๆ วัตถุดิบอาจเยอะหน่อย แต่อร่อยแน่นอน
                    </Card.Text>
                    <Button variant="primary" style={{fontFamily:'Prompt', position: 'relative', top: '20px'}}>สูตร</Button>
                  </Card.Body>
                </Card>
              </Col>
              {/* {สเต็ก} */}
              <Col xs={12} sm={4} className='d-flex'>
                <Card style={{ width: '22rem', position: 'relative', left:'20px' }}>
                  <Card.Title>
                    <h3 style={{ textAlign: 'center', fontFamily:'Prompt', position: 'relative', top: '19px' }}>เสต็กหมูพริกไทยดำ</h3>
                  </Card.Title>
                  <Card.Img variant="top" src="public/food/steak.png" style={{width:'250px', height:'200px',position: 'relative', top: '19px', left:'50px'}}/>
                  <Card.Body>
                    <Card.Text style={{fontFamily:'Prompt',position: 'relative', top: '20px' }}>
                      สเต็กหมูพริกไทยดำ หอม อร่อย
                    </Card.Text>
                    <Button variant="primary" style={{fontFamily:'Prompt',position: 'relative', top: '40px'}}>สูตร</Button>
                  </Card.Body>
                </Card>
              </Col>
  {/* กะเพรา */}
              <Card style={{ width: '22rem', position: 'relative', left:'50px' }}>
                <Placeholder as={Card.Title} animation="glow">
                  <Placeholder xs={6}/>
                </Placeholder>
              <Card.Img variant="top" src="public/food/padtai.png" style={{width:'200px', height:'200px',position: 'relative', top: '19px', left:'50px'}} />
              <Card.Body>
                <Placeholder as={Card.Title} animation="glow">
                  <Placeholder xs={6} />
                </Placeholder>
                <Placeholder as={Card.Text} animation="glow">
                  <Placeholder xs={7} /> <Placeholder xs={4} /> <Placeholder xs={4} />{' '}
                  <Placeholder xs={6} /> <Placeholder xs={8} />
                </Placeholder>
                <Placeholder.Button variant="primary" xs={6} />
              </Card.Body>
            </Card> 

          </Row>
          </div>
          </Container>
      </div>
    )
  }
}

export default Favorites