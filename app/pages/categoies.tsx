import React, { Component } from 'react'
import Button from 'react-bootstrap/Button';


export class Categoies extends Component {
  render() {
    return (
      <>
      <div style={{position: 'relative', top: '1000px', left:'300px', fontFamily:'Prompt'}}>
      <Button href="/thai">เมนูอาหารไทย</Button> <Button type="submit" href="/japan">เมนูอาหารญี่ปุ่น</Button> <Button href="europe">เมนูอาหารยุโรป</Button> <Button type="submit" href="/bakery">เบเกอรี่</Button> <Button type="submit" href="/cleanfood">อาหารรักสุขภาพ</Button>
      </div>
    </>

    );
  }
}

export default Categoies