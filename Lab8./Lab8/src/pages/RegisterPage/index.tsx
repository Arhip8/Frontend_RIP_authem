import { Button, Col, Container, Form, Input, Row } from "reactstrap";
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { register } from "src/app/authSlice";

const RegisterPage = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const { isLoading } = useSelector((state) => state.authSlice);
  const handleChangeUserName = (e) => {
    setUsername(e.target.value);
  };

  const handleChangeEmail = (e) => {
    setEmail(e.target.value);
  };

  const handleChangePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = (e) => {
    console.log("Register");
    e.preventDefault();
    dispatch(register(username, email, password));
    setEmail("");
    setUsername("");
    setPassword("");
  };

  return (
    <Container>
      <Row>
        <h1 className="mb-3">Регистрация пользователя</h1>
        <Form onSubmit={handleSubmit}>
          <Row>
            <Col md="8">
              <Input
                value={username}
                name="username"
                onChange={handleChangeUserName}
                required
                placeholder="Логин"
              ></Input>
            </Col>
          </Row>
          <Row>
            <Col md="8">
              <Input
                value={email}
                name="email"
                onChange={handleChangeEmail}
                required
                placeholder="Email"
              ></Input>
            </Col>
          </Row>
          <Row>
            <Col md="8">
              <Input
                value={password}
                name="password"
                type="password"
                onChange={handleChangePassword}
                required
                placeholder="Пароль"
              ></Input>
            </Col>
          </Row>
          <Row>
            <Col>
              <Button
                color="primary"
                className="w-100 search-btn"
                disabled={isLoading}
              >
                Регистрация
              </Button>
            </Col>
          </Row>
        </Form>
      </Row>
    </Container>
  );
};

export default RegisterPage;
