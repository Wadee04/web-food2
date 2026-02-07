import React, { Component } from 'react'
import { Container } from "react-bootstrap";
import { Col, Row, Stack, Image, Navbar } from "react-bootstrap";
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';
import { Link } from 'react-router-dom';
import Nav  from 'react-bootstrap/Nav';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import InputGroup from 'react-bootstrap/InputGroup';
import Pagination from 'react-bootstrap/Pagination';
import Carousel from 'react-bootstrap/Carousel';
import ExampleCarouselImage from 'react-bootstrap/Carousel';
import Card from 'react-bootstrap/Card';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

export class All extends Component {
  render() {
    return (
      <div>
      <div>
      <div>
      <div>
        <div>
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
        <div>
        <h2 style={{ textAlign: 'center', fontFamily:'Sriracha', position: 'relative', top: '20px', right: '60px'  }}>🍛----------- รวมสูตรอาหารอร่อย -----------🍛 </h2>
      <Container className='my-4'>
        <Row className='g-4'
        style={{position: 'relative', top: '50px'}}>
            {/* 1 ข้าวผัด */}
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
            {/* 2 ต้มยำกุ้ง*/}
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
                <Card.Img variant="top" src="public/food/padkapao.png" />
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
      </div>
        <div style={{position: 'relative', top: '80px'}}>
        <h2 style={{fontFamily:'Sriracha', position: 'relative', top: '-10px', left: '320px'  }}> รวมสูตรอาหารทั้งหมด : </h2>
        <Container className='my-4'>
        <Row className='g-4'>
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
{/* ผั้ดไท */}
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
{/* แพนเค้ก */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/pancake.png" style={{ width: '220px', height: '220px', objectFit: 'cover', position: 'relative', top: '-20px', left: '60px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt' }} >
                    <h4>สูตรแพนเค้ก</h4>
                    1.แป้งแพนเค้กสำเร็จรูป <br />
                    2.นมสด <br />
                    4.เนย <br />
                    5.น้ำผึ้ง<br />
                    6.ไข่ไก่ <br />
                    วิธีการทำ... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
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
            {/* ชูซิ */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/sushi.png" style={{ width: '200px', height: '200px', objectFit: 'cover', position: 'relative', top: '10px', left: '70px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '30px' }} >
                    <h4>สูตรซูชิ</h4>
                    1.ข้าวญี่ปุ่น <br />
                    2.น้ำสะอาด <br />
                    4.สาหร่ายคอมบุ <br />
                    5.น้ำส้มสายชู<br />
                    6.น้ำตาลทราย <br />
                    7.เกลือ... อ่านต่อ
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
              {/* ซาซิมิ */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/sasimi.png" style={{ width: '220px', height: '220px', objectFit: 'contain', position: 'relative', top: '-10px', left: '50px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '15px' }} >
                    <h4>สูตรซาซิมิแซลมอน</h4>
                    1.แซลมอนแล่บาง <br />
                    2.หัวไชเท้าซอย <br />
                    4.โชยุ <br />
                    5.วาซาบิ<br />
                    6.ใบตองสำหรับตกแต่ง <br />
                    7.ขิงดอง... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            {/* สเต็ก */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/steak.png" style={{ width: '270px', height: '270px', objectFit: 'contain', position: 'relative', top: '-20px', left: '50px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '-38px' }} >
                    <h4>สูตรเสต็กหมูพริกไทยดำ</h4>
                    1.เนื้อหมูสันนอก <br />
                    2.ซอสหอยหางรม <br />
                    4.มายองเนส <br />
                    5.พริดไทยดำบุบ<br />
                    6.น้ำมันงา <br />
                    7.โรสแมรี่... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            {/* สลัด */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/salad.png" style={{ width: '240px', height: '240px', objectFit: 'contain', position: 'relative', top: '-6px', left: '50px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '-9px' }} >
                    <h4>สูตรสลัดผัก</h4>
                    1.มะเขือเทศ <br />
                    2.กรียโอ็ค <br />
                    4.เรดโอ๊ค <br />
                    5.หอมแดงใหญ่<br />
                    6.กะหล่ำม่วง <br />
                    7.แครอท... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            {/* แฮมเบอเกอร์ */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/hamberger.png" style={{ width: '220px', height: '220px', objectFit: 'contain', position: 'relative', top: '-20px', left: '50px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt' }} >
                    <h4>สูตรแฮมเบอร์เกอร์</h4>
                    1.เนื้อเบอร์เกอร์สำเร็จรูป <br />
                    2.ขนมปังเบอร์เกอร์คู่ <br />
                    4.มะเขือเทศหั่นแว่น <br />
                    5.ผักสลัด<br />
                    6.ซอสมะเขือเทศ <br />
                    7.มายองเนส... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            {/* สลัดแซลมอน */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/Salmon Salad.png" style={{ width: '210px', height: '210px', objectFit: 'cover', position: 'relative', top: '10px', left: '60px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt' }} >
                    <h4>สูตรสลัดปลาแซลมอน</h4>
                    1.แซลมอน <br />
                    2.มะเขือเทศ <br />
                    4.กรีนโอ๊ค <br />
                    5.พริกไทยดำ<br />
                    6.แครอท <br />
                    7.กะหล่ำม่วง... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
{/* สปาเก็ตตี้ซอสมะเขือเทศ */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/tomato.png" style={{ width: '220px', height: '220px', objectFit: 'cover', position: 'relative', top: '-20px', left: '60px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt' }} >
                    <h4>สูตรสปาเกตตี้ซอสมะเขือเทศ</h4>
                    1.เส้นสปาเกตตี้ <br />
                    2.มะเขือเทศ <br />
                    4.หอมหัวใหญ่ <br />
                    5.หมูสับ<br />
                    6.ซอสมะเขือเทศ <br />
                    7.พริกไทยดำ... อ่านต่อ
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
{/* คาโบนาร่า */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/cabonara.png" style={{ width: '220px', height: '220px', objectFit: 'contain', position: 'relative', top: '10px', left: '60px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '5px' }} >
                    <h4>สูตรสปาเกตตี้คาโบนาร่า</h4>
                    1.เส้นสปาเกตตี้ <br />
                    2.ไข่ไก่ <br />
                    4.พาเมซานชีสป่น <br />
                    5.พริกไทยดำ<br />
                    6.เบคอน <br />
                    7.น้ำมันมะกอก... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            {/* ขนมปังแผ่น */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/kanompang.png" style={{ width: '220px', height: '220px', objectFit: 'contain', position: 'relative', top: '10px', left: '60px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '5px' }} >
                    <h4>สูตรขนมปัง</h4>
                    1.แป้งขนมปัง <br />
                    2.น้ำตาลทราย <br />
                    4.นมผง <br />
                    5.ยีสต์<br />
                    6.เกลือ <br />
                    7.น้ำอุ่น... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            {/* โดนัท */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/donut.png" style={{ width: '220px', height: '220px', objectFit: 'contain', position: 'relative', top: '10px', left: '60px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '5px' }} >
                    <h4>สูตรโดนัท</h4>
                    1.นมสดรสหวาน <br />
                    2.น้ำตาลทราย <br />
                    4.ไข่ไก่ <br />
                    5.ยีสต์<br />
                    6.เกลือป่น <br />
                    7.น้ำ... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            {/* ครัวซองต์ */}
            <Col xs={14} sm={4} className='d-flex'>
              <Card style={{ width: '22rem' }}>
                <Card.Title>
                </Card.Title>
                <Card.Img variant="top" src="public/food/croissant.png" style={{ width: '220px', height: '220px', objectFit: 'contain', position: 'relative', top: '10px', left: '60px' }}  />
                <Card.Body>
                  <Card.Text style={{fontFamily:'Prompt', position: 'relative', top: '5px' }} >
                    <h4>สูตรครัวซองต์</h4>
                    1.แป้งขนมปัง หรือ แป้งสาลีอเนกประสงค์ <br />
                    2.น้ำตาลทราย <br />
                    4.นมเย็น <br />
                    5.ยีสต์ <br />
                    6.เกลือ <br />
                    7.น้ำเย็น... อ่านต่อ
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
        </Row>
        </Container>
      </div>
      </div>
        <Pagination style={{position: 'relative', top: '100px', left: '680px', fontFamily:'Prompt' }}>
        <Pagination.First />
        <Pagination.Prev />
        <Pagination.Item>{1}</Pagination.Item>
        <Pagination.Ellipsis />

        <Pagination.Item>{10}</Pagination.Item>
        <Pagination.Item>{11}</Pagination.Item>
        <Pagination.Item active>{12}</Pagination.Item>
        <Pagination.Item>{13}</Pagination.Item>
        <Pagination.Item disabled>{14}</Pagination.Item>

        <Pagination.Ellipsis />
        <Pagination.Item>{20}</Pagination.Item>
        <Pagination.Next />
        <Pagination.Last />
      </Pagination>
      </div>
        <Carousel data-bs-theme="dark" style={{ position: 'relative', top: '170px',right:'18px', fontFamily:'Prompt' }}>
            <Carousel.Item >
                <img
                className="d-block mx-auto"
                src="public/food/somtamrum.jpg"
                alt="First slide"
                style={{width:'1', height:'750px'}}
                
                
                />
            </Carousel.Item>
            <Carousel.Item>
                <img
                className="d-block mx-auto"
                src="public/food/kheawwan.jpg"
                alt="Second slide"
                style={{width:'1', height:'600px'}}
                />
            </Carousel.Item>
            <Carousel.Item>
                <img
                className="d-block mx-auto"
                src="public/food/padthai.jpg"
                alt="Third slide"
                style={{width:'1', height:'600px'}}
                />
            </Carousel.Item>
            </Carousel>
      </div>
        <div style={{position: 'relative', top: '250px', left:'600px', fontFamily:'Prompt'}}>
      <Button href="/thai">เมนูอาหารไทย</Button> <Button type="submit" href="/japan">เมนูอาหารญี่ปุ่น</Button> <Button href="europe">เมนูอาหารยุโรป</Button> <Button type="submit" href="/bakery">เบเกอรี่</Button> <Button type="submit" href="/cleanfood">อาหารรักสุขภาพ</Button>
      
        </div>
      </div>
          <footer style={{ backgroundColor: '#222', color: '#fff', padding: '30px 0', position: 'relative', top: '300px' }}>
                <Container className="text-center">
                  <div style={{ marginBottom: '10px' }}>
                    <FaFacebook size={24} style={{ margin: '0 10px' }} />
                    <FaTwitter size={24} style={{ margin: '0 10px' }} />
                    <FaInstagram size={24} style={{ margin: '0 10px' }} />
                  </div>
                  <div>© 2025 MyWebsite. All rights reserved.</div>
                </Container>
              </footer>
      </div>
    )
  }
}

export default All