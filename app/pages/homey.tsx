import React, { Component } from 'react'
import { Container } from "react-bootstrap";
import { Col, Row, Stack, Image, Navbar,  } from "react-bootstrap";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { Link } from 'react-router-dom';
import Nav  from 'react-bootstrap/Nav';

export class Homey extends Component {
  render() {
    return (
      <Nav
      defaultActiveKey="profile"
      id="fill-tab-example"
      className="mb-3"
      fill
      style={{fontFamily:'Prompt' }}
    >
        <Nav variant="tabs" defaultActiveKey="/home">
          <Nav.Item>
            <Nav.Link href="/home" style={{width:'259px'}}>หน้าหลัก</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="/fav" style={{width:'259px'}}>รายการโปรด</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="/review" style={{width:'259px'}}>รีวิวจากลูกค้า</Nav.Link>
          </Nav.Item>
          <Nav.Item>
            <Nav.Link href="/contact" style={{width:'259px'}}>ติดต่อฉัน</Nav.Link>
          </Nav.Item>          
          <Nav.Item>
            <Nav.Link href="/about" style={{width:'259px'}}>เกี่ยวกับฉัน</Nav.Link>
          </Nav.Item>
        </Nav>
    </Nav>
  );
}
}
export default Homey