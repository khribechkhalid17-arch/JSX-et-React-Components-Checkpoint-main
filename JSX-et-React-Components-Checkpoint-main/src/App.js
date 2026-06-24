import React from 'react';
import { Card, Container } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';

// Import des 4 composants
import Name from './Components/Name';
import Price from './Components/Price';
import Description from './Components/Description';
import Image from './Components/Image'

const App = () => {
  // Variable prénom (modifiable)
  const firstName = "Cheherazad";  

  return (
    <Container className="py-5">
      {/* Carte Bootstrap avec tous les composants */}
      <Card style={{ width: '25rem' }} className="mx-auto shadow">
        <Card.Img variant="top" as={Image} />
        <Card.Body>
          <Name />
          <Price />
          <Description />
        </Card.Body>
      </Card>

      {/* Message personnalisé */}
      <div className="text-center mt-4">
        <h4>
          Hello{firstName ? `, ${firstName}` : ", there"}!
        </h4>
        
        {/* Image conditionnelle si prénom fourni */}
        {firstName && (
          <img 
            src="/tapi.jpg" 
            alt="tapi"
            className="rounded-circle mt-2"
          />
        )}
      </div>
    </Container>
  );
};

export default App;