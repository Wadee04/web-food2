import React, { Component } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { Col, Row, Stack, Image, Navbar } from "react-bootstrap";
import { Container } from "react-bootstrap";

export class food extends Component {
  render() {
    return (
      <div style={{position: 'relative', top: '80px'}}>
        <h2 style={{fontFamily:'Sriracha', position: 'relative', top: '-10px', left: '20px'  }}> รวมสูตรอาหารทั้งหมด </h2>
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
                <Card.Img variant="top" src="public/food/cabonara.png" style={{ width: '220px', height: '220px', objectFit: 'contain', position: 'relative', top: '-7px', left: '60px' }}  />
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
    )
  }
}

export default food