import React from "react";
import Container from "./Container";
import Header from "./Header";
import Card from "./Card";
import Button from "./Button";

const ReusableSection = ({ headerText, cardTitle, cardDescription, buttonText, onButtonClick }) => {
  return (
    <Container>
      <Header title={headerText} />
      <Card title={cardTitle} description={cardDescription}>
        <Button onClick={onButtonClick} label={buttonText} style={{ background: "blue", color: "white" }} />
      </Card>
    </Container>
  );
};

export default ReusableSection;
