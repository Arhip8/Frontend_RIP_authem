import {
  Col,
  Container,
  Nav,
  Navbar,
  NavbarBrand,
  NavItem,
  NavLink,
  Row,
  Button,
} from "reactstrap";
import { NavLink as RRNavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "src/app/authSlice";
import { setTransportationId, addContainers } from "app/transportationsSlice";
import { RootState } from "src/app/store";

const Header = () => {
  const { token, user } = useSelector((state: RootState) => state.authSlice);
  const { containers } = useSelector(
    (state: RootState) => state.transportationsSlice
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogin = () => {
    if (token) {
      dispatch(logout());
      dispatch(setTransportationId(null));
      dispatch(addContainers([]));
      navigate("/");
    } else {
      navigate("/login");
    }
  };

  return (
    <header>
      <Navbar className="p-3" expand="lg">
        <Container>
          <Row className="w-100">
            <Col md="6" className="d-flex align-items-center">
              <NavbarBrand tag={RRNavLink} to="/">
                Логистика контейнеров
              </NavbarBrand>
            </Col>
            <Col
              md="6"
              className="d-flex justify-content-end align-items-center"
            >
              <Nav className="fs-5 gap-3" navbar>
                <NavItem>
                  <NavLink tag={RRNavLink} to="/containers">
                    Контейнеры
                  </NavLink>
                </NavItem>

                {token && user && (
                  <NavItem>
                    <NavLink tag={RRNavLink} to="/profile">
                      Профиль ({user.username})
                    </NavLink>

                    <NavLink
                      tag={RRNavLink}
                      disabled={containers.length === 0}
                      to="/transportations"
                    >
                      Транспортировка
                    </NavLink>

                    <NavLink tag={RRNavLink} to="/transportations_list">
                      История заказов
                    </NavLink>
                  </NavItem>
                )}

                {token && user && user.is_superuser && (
                  <NavItem>
                    <NavLink tag={RRNavLink} to="/moderation">
                      Модерация
                    </NavLink>
                  </NavItem>
                )}

                <NavItem>
                  <Button color="primary" onClick={handleLogin}>
                    {token ? "Выход" : "Вход"}
                  </Button>
                </NavItem>
              </Nav>
            </Col>
          </Row>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
