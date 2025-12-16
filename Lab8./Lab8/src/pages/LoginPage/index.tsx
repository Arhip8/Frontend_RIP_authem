import { Button, Col, Container, Form, Input, Row } from "reactstrap";
import { useSelector, useDispatch } from "react-redux";
import React, { useState } from "react";
import { login } from "src/app/authSlice";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, error } = useSelector((state) => state.authSlice);
  const handleChangeUserName = (e) => {
    setUsername(e.target.value);
  };

  const handleChangePassword = (e) => {
    setPassword(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await dispatch(login(username, password));
    if (!error) {
      setUsername("");
      setPassword("");
      navigate("/profile");
    }
  };
  return (
    <Container>
      <Row>
        <h1 className="mb-3">Вход пользователя</h1>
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
                Авторизоваться
              </Button>
            </Col>
          </Row>
          <Row>
            <Col>{error ? "Неверные логин или пароль" : ""}</Col>
          </Row>
        </Form>
      </Row>
    </Container>
  );
};

export default LoginPage;
