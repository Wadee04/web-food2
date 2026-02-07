import React, { Component } from 'react'
import { Container } from 'react-bootstrap'
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Nav  from 'react-bootstrap/Nav';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Col, Row, Stack, Image, Navbar } from "react-bootstrap";
import Placeholder from 'react-bootstrap/Placeholder';
export class Review extends Component {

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
        <Container style={{fontFamily:'Prompt', position: 'relative', top: '20px',}}>
        <h3>รีวิว :</h3>
        <p><strong>darawadee :</strong> ทำออกมาแล้วอร่อยมากค่ะ ⭐⭐⭐⭐⭐</p>
        <p><strong>แม่ครัว :</strong> มีประโยชน์มากค่ะ ⭐⭐⭐</p>
        <p><strong>baby :</strong> เจ๋งเลย ⭐⭐⭐</p>
        <p><strong>family :</strong> ชอบมาก ⭐⭐⭐⭐</p>
        <p><strong>wadee :</strong> เยี่ยมเลย ⭐⭐⭐⭐⭐</p>
        <p><strong>คนรักอาหาร :</strong> แนะนำเลย  ⭐⭐⭐⭐⭐</p>
        <p><strong>แม่น้องแพนเตอร์ :</strong> ขอเมนูของเด็กด้วยค่ะ ⭐⭐⭐⭐</p>
        <p><strong>เจ้บาง :</strong> ลูกค้าแน่นร้านแล้ว สูตรนี้อร่อย ⭐⭐⭐⭐⭐</p>
        <p><strong>narmpan :</strong> คนทำอาหารไม่เป็นแต่ทำแล้วอร่อยมาก ⭐⭐⭐⭐⭐</p>
        <p><strong>cafe :</strong> เวรี่ กู้ดดดดดดด ⭐⭐⭐</p>
        <p><strong>CEO food :</strong> เพิ่มเมนูมาเรื่อยๆนะคะ อร่อยมาก ⭐⭐⭐⭐</p>
        <p><strong>mamaama :</strong> เว็บโปรดของฉัน ⭐⭐⭐⭐⭐</p>
        <p><strong>apichok :</strong> เลิฟฟฟฟฟฟฟฟฟฟ ⭐⭐⭐⭐⭐</p>
        <p><strong>Techanat S :</strong> ยกให้เป็นนัมเบอร์วันเลย ⭐⭐⭐⭐⭐</p>
        <p><strong>luv you :</strong> ทำได้จริง อร่อย ⭐⭐⭐⭐⭐</p>
        <p><strong>โกโก้กลัว :</strong> ชอบมากกกกกกกกกกกกกก ⭐⭐⭐⭐⭐</p>
        <p><strong>ครอบครัวสุขสัน :</strong> จึ้งงง ⭐⭐⭐⭐</p>
        <p><strong>คิทแคท :</strong> เอาเมนูใาเพิ่มอีกนะคะ ชอบมาก ⭐⭐⭐⭐</p>
      </Container>
      </div>
    )
  }
}

export default Review