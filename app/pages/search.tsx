import React, { Component } from 'react'
import { Container } from "react-bootstrap";
import { Col, Row, Stack, Image, Navbar } from "react-bootstrap";
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import InputGroup from 'react-bootstrap/InputGroup';

export class Search extends Component {
  render() {
    return (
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
                style={{position: 'relative', top: '1px', left: '700px', fontFamily:'Prompt' }}
              /> 
            </Col>
            <Col xs="auto">
              <Button type="submit" 
              style={{position: 'relative', top: '1px', left: '700px', fontFamily:'Prompt'  }}>Submit
              </Button>
            </Col>
          </Row>
        </Form>
      </Navbar>
    )
  }
}

export default Search