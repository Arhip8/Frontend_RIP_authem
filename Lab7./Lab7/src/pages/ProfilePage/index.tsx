import { Button, Col, Container, Form, Input, Row } from "reactstrap";
import React, { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import api from "api/axios";
import { useNavigate } from "react-router-dom";
import { setUserData } from "src/app/authSlice";

const ProfilePage = () => {
  const { user, token } = useSelector((state) => state.authSlice);

  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    if (user) {
      setUsername(user.username || "");
      setEmail(user.email || "");
    }
  }, [user, token, navigate]);

  const dispatch = useDispatch();

  const handleChangeUserName = (e) => {
    setUsername(e.target.value);
  };

  const handleChangeEmail = (e) => {
    setEmail(e.target.value);
  };

  const handleChangePassword = (e) => {
    setPassword(e.target.value);
  };

  const updateUser =
    (username: string, email: string, password: string) => async (dispatch) => {
      try {
        console.log("password", password);
        setError("");
        setMessage("");
        setIsLoading(true);
        const response = await api.put(
          `/users/update/`,
          {
            username,
            email,
            password: password || undefined,
          },
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        if (response) {
          setMessage("Данные обновлены");
          dispatch(setUserData(response.data));
        }
        setIsLoading(false);
      } catch (error) {
        console.log(error);
        setIsLoading(false);
        setError("Ошибка обновления данных");
      }
    };

  const handleSubmit = (e) => {
    console.log("Register");
    e.preventDefault();
    dispatch(updateUser(username, email, password));
    // setEmail("");
    // setUsername("");
    setPassword("");
  };

  return (
    <Container>
      <Row>
        <h1 className="mb-3">Данные пользователя</h1>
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
                Изменить данные
              </Button>
            </Col>
          </Row>
          <Row>
            <Col>
              {error}
              {message}
            </Col>
          </Row>
        </Form>
      </Row>
    </Container>
  );
};

export default ProfilePage;
