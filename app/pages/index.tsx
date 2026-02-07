import React, { Component } from 'react'
import { Container } from 'react-bootstrap'
import Top from './top';
import Homey from './homey';
import Search from './search';
import Categoies from './categoies';
import Footer from './footer';
import Food from './food';
import Recommend from './recommend';
import Changeface from './changeface';
import Interested from './interested';
import Lovefood from './lovefood';
import All from '~/all/all';



export class Index extends Component {
  render() {
    return (
      <Container>
        <Top></Top>
        <Homey></Homey>
        <Search></Search>     
        <Recommend></Recommend>
        <Food></Food>
        <Changeface></Changeface>      
        <Categoies></Categoies> 
        <Interested></Interested>       
        <Footer></Footer>
        {/* <Lovefood></Lovefood> */}
      </Container>
    )
  }
}

export default Index