import React, {Component, useState, useRef, useEffect} from "react";
import {Row, Col, Typography, Card, Space} from "antd";
const {Title, Text} = Typography;
const { Option } = Select;
function FrontendEval3({ users = [], roles = [], onRoleChange, onDisable, onInvite }) {
   const handleRoleChange = (userId, newRoleId) => {
    if (onRoleChange) {
      onRoleChange(userId, newRoleId);
    }
  };

  const handleDisable = (userId) => {
    if (onDisable) {
      onDisable(userId);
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
                Evaluation 3
              </Title>
              <Text className="text-gray-600 text-lg">
                Locate the file named "users.hbs". This is an example file of what we are trying to convert to React. Using that file, translate that
                file to a React page and show it in the section below. <br />
                <br />
                You are <b>not</b> expected to understand everything in the file. We know that handlebars is not a commonly taught language, and are
                just wanting to see what you can do with the page in the time allotted. Do your best in the time allotted, and then follow the
                instructions on the home page on how to submit this coding interview.
              </Text>
            </Card>
          </Col>
          {/* Action Section */}
          <Col span={24}>
          <Card>
            <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
              <Col>
                <Title level={4}>Users</Title>
              </Col>
              <Col>
                <Button type="primary" onClick={onInvite}>
                  Invite
                </Button>
              </Col>
            </Row>

            <Table
              dataSource={users}
              rowKey="id"
              size="small"
              pagination={false}
              bordered
            >
              <Table.Column
                title="Username"
                key="username"
                render={(_, user) => user.username || "Not Registered"}
              />
              <Table.Column
                title="Email"
                key="email"
                render={(_, user) => user.email || "No Email"}
              />
              <Table.Column
                title="Role"
                key="role"
                render={(_, user) => (
                  <Select
                    value={user.role_id}
                    onChange={(value) => handleRoleChange(user.id, value)}
                    style={{ width: 160 }}
                  >
                    {roles.map((role) => (
                      <Option key={role.id} value={role.id}>
                        {role.name}
                      </Option>
                    ))}
                  </Select>
                )}
              />
              <Table.Column
                title="Actions"
                key="actions"
                render={(_, user) => (
                  <Button
                    type="text"
                    danger
                    icon={<CloseOutlined />}
                    onClick={() => handleDisable(user.id)}
                  />
                )}
              />
            </Table>
          </Card>
        </Col>
        </Row>
      </div>
    </div>
  );
}

export default FrontendEval3;
