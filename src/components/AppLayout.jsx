import { Layout, Menu } from "antd"
import { useLocation, useNavigate } from "react-router-dom"
import { ROUTES } from "../constants/appConstants"
import { AppstoreOutlined, HomeOutlined } from "@ant-design/icons"

const { Header, Sider, Content } = Layout

export default function AppLayout({ children }) {
    const navigate = useNavigate()
    const location = useLocation()
    const selectedKey = location.pathname.startsWith('/dishes') ? ROUTES.DISH_MANAGER : ROUTES.HOME

    const menuItems = [
        {
            key: ROUTES.HOME,
            icon: <HomeOutlined />,
            label: 'Home'
        },
        {
            key: ROUTES.DISH_MANAGER,
            icon: <AppstoreOutlined />,
            label: 'Dish Manager'
        }
    ]

    const handleMenuClick = ({ key }) => {
        navigate(key)
    }

    return (
        <Layout className="app-layout">
            <Sider breakpoint="lg" collapsedWidth="0" className="app-sider">
                <div className="brand">
                    fitshield<span>•</span>
                </div>
                <Menu
                    theme="dark"
                    mode="inline"
                    selectedKeys={[selectedKey]}
                    items={menuItems}
                    onClick={handleMenuClick}
                />
            </Sider>

            <Layout>
                <Header className="top-header">
                    <div>
                        <span className="header-title">Partner App</span>
                        <span className="header-subtitle">Restaurant management</span>
                    </div>
                </Header>
                <Content className="app-content">{children}</Content>
            </Layout>
        </Layout>
    )
}