import { Layout, Menu, Typography } from 'antd';
import { Link } from 'react-router-dom';
import type { MenuProps } from 'antd';
import { MenuOutlined } from '@ant-design/icons';
// import './sidebar.css';

const { Sider } = Layout;
const { Text } = Typography;

interface AppSidebarProps {
    collapsed: boolean;
}

// Define menu item type
type MenuItem = Required<MenuProps>['items'][number];

// Helper function to create menu item with standard horizontal layout
const getMenuItem = (
    icon: React.ReactNode,
    label: string,
    key: string,
    path?: string,
    children?: MenuItem[]
): MenuItem => {
    return {
        key,
        icon,
        label: path ? <Link to={path}>{label}</Link> : label,
        children,
    };
};

const AppSidebar = ({ collapsed }: AppSidebarProps) => {
    // Check if user has admin role

    // Define ITSM menu items with icons on top and labels at bottom
    const menuItems: MenuItem[] = [
        getMenuItem(
            <MenuOutlined style={{ fontSize: '20px' }} />,
            'Listeler',
            'Listeler',
            undefined,
            []
        ),
    ];

    // // Add settings and admin items

    return (
        <Sider
            trigger={null}
            collapsible
            collapsed={collapsed}
            breakpoint="lg"
            width={180}
            style={{
                overflow: 'auto',
                height: '100vh',
                position: 'fixed',
                left: 0,
                top: 0,
                bottom: 0,
                zIndex: 10,
            }}
        >
            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '8px 0',
                }}
            >
                {collapsed ? (
                    <Text strong style={{ color: 'white', fontSize: 20 }}>
                        BM
                    </Text>
                ) : (
                    <Text strong style={{ color: 'white', fontSize: 20 }}>
                        REACT
                    </Text>
                )}
            </div>
            <Menu
                theme="dark"
                mode="inline"
                // selectedKeys={[location.pathname.split('/')[1] || 'dashboard']}
                items={menuItems}
            />
        </Sider>
    );
};

export default AppSidebar;
