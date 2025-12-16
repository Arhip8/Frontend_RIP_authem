import {Breadcrumb, BreadcrumbItem} from "reactstrap";
import {Link, useLocation} from "react-router-dom";
import {T_Container} from "modules/types.ts";

interface Props {
    selectedContainer: T_Container | null
}

const Breadcrumbs = ({ selectedContainer }: Props) => {

    const location = useLocation()

    return (
        <Breadcrumb className="fs-5">
			{location.pathname == "/" &&
				<BreadcrumbItem>
					<Link to="/">
						Главная
					</Link>
				</BreadcrumbItem>
			}
			{location.pathname.includes("/containers") &&
                <BreadcrumbItem active>
                    <Link to="/containers">
						Контейнеры
                    </Link>
                </BreadcrumbItem>
			}
            {selectedContainer &&
                <BreadcrumbItem active>
                    <Link to={location.pathname}>
                        { selectedContainer.name }
                    </Link>
                </BreadcrumbItem>
            }
			<BreadcrumbItem />
        </Breadcrumb>
    );
};

export default Breadcrumbs