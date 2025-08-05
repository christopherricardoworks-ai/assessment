import React, {Component, useState, useRef, useEffect} from "react";
import {Row, Col, Button, Typography, Card, Space} from "antd";

const {Title, Text} = Typography;

function FrontendEval1(props) {
   const [name, setName] = useState("");
     const handleSubmit = () => {
    if (name.trim()) {
      alert(`Hello, ${name}`);
    } else {
      alert("Please enter your name first.");
    }
  };
  return (
    <div>
      <div style={{margin: "20px"}}>
        <Row gutter={[24, 24]}>
          {/* Welcome Section */}
          <Col span={24}>
            <Card style={{marginBottom: 24}}>
              <Title level={2} className="text-gray-800 mb-4">
                Evaluation 1
              </Title>
              <Text className="text-gray-600 text-lg">
                In the section below, create an input field that allows someone to put in their name. When they hit submit, show a prompt that says
                "Hello, NAME", where the NAME is replaced with the name they input.
              </Text>
            </Card>
          </Col>
          {/* Action Section */}
           <Col span={24}>
            <Card>
              <input
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ maxWidth: 300, marginBottom: 16 }}
              />
              <br />
              <Button type="primary" onClick={handleSubmit}>
                Submit
              </Button>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
}

export default FrontendEval1;
