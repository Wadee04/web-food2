import React, { Component } from 'react'
import { Container } from 'react-bootstrap';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';

export class Footer extends Component {
  render() {
    return (
      <footer style={{ backgroundColor: '#222', color: '#fff', padding: '30px 0', position: 'relative', top: '300px', right: '50px' }}>
      <Container className="text-center">
        <div style={{ marginBottom: '10px' }}>
          <FaFacebook size={24} style={{ margin: '0 10px' }} />
          <FaTwitter size={24} style={{ margin: '0 10px' }} />
          <FaInstagram size={24} style={{ margin: '0 10px' }} />
        </div>
        <div>© 2025 MyWebsite. All rights reserved.</div>
      </Container>
    </footer>
    );
  }
}

export default Footer