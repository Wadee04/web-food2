import React, { Component } from 'react'
import Carousel from 'react-bootstrap/Carousel';
import ExampleCarouselImage from 'react-bootstrap/Carousel';
import Card from 'react-bootstrap/Card';

export class Interested extends Component {
  render() {
    return (
            <Carousel data-bs-theme="dark" style={{position: 'relative', top: '190px',right:'18px', fontFamily:'Prompt' }}>
            <Carousel.Item >
                <img
                className="d-block w-100"
                src="public/food/somtamrum.jpg"
                alt="First slide"
                
                
                />
            </Carousel.Item>
            <Carousel.Item>
                <img
                className="d-block w-100"
                src="public/food/kheawwan.jpg"
                alt="Second slide"
                />
            </Carousel.Item>
            <Carousel.Item>
                <img
                className="d-block w-100"
                src="public/food/padthai.jpg"
                alt="Third slide"
                />
            </Carousel.Item>
            </Carousel>
    )
  }
}

export default Interested