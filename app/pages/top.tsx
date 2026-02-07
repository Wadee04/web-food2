import React, { Component } from 'react'
import { Container } from "react-bootstrap";
import { Col, Row, Stack, Image, Navbar } from "react-bootstrap";
import ButtonGroup from 'react-bootstrap/ButtonGroup';
import Dropdown from 'react-bootstrap/Dropdown';
import DropdownButton from 'react-bootstrap/DropdownButton';

export class Top extends Component {
  render() {
    return (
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
    )
  }
}

export default Top