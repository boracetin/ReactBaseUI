import {
    Layout,
    Button,
    Badge,
    theme,
    Input,
    Tooltip,
    Divider,
    Space,
    Dropdown,
    Avatar,
} from 'antd';
import {
    MenuFoldOutlined,
    MenuUnfoldOutlined,
    UserOutlined,
    BellOutlined,
    LogoutOutlined,
    SettingOutlined,
    SunOutlined,
    MoonOutlined,
    SearchOutlined,
    GlobalOutlined,
    QuestionCircleOutlined,
    SwapOutlined,
    MessageOutlined,
} from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '@/stores/store';
import { logout } from '@/stores/reducers/authSlice';
import { toggleTheme } from '@/stores/reducers/themeSlice';

const { Header } = Layout;

interface AppHeaderProps {
    collapsed: boolean;
    setCollapsed: (collapsed: boolean) => void;
}

const AppHeader = ({ collapsed, setCollapsed }: AppHeaderProps) => {
    // const { user } = useSelector((state: RootState) => state.auth);
    const isDarkMode = useSelector(
        (state: RootState) => state.theme.isDarkMode
    );

    const dispatch = useDispatch();

    const navigate = useNavigate();
    const { token } = theme.useToken();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    const userMenuItems = [
        {
            key: 'profile',
            label: 'Profile',
            icon: <UserOutlined />,
            onClick: () => navigate('/profile'),
        },
        {
            key: 'settings',
            label: 'Settings',
            icon: <SettingOutlined />,
            onClick: () => navigate('/settings'),
        },
        {
            type: 'divider',
        },
        {
            key: 'logout',
            label: 'Logout',
            icon: <LogoutOutlined />,
            onClick: handleLogout,
        },
    ];

    return (
        <Header
            style={{
                padding: 0,
                background: token.colorBgContainer,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                position: 'sticky',
                top: 0,
                zIndex: 1,
                width: '100%',
                boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.03)',
            }}
        >
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <Button
                    type="text"
                    icon={
                        collapsed ? (
                            <MenuUnfoldOutlined />
                        ) : (
                            <MenuFoldOutlined />
                        )
                    }
                    onClick={() => setCollapsed(!collapsed)}
                    style={{ fontSize: '16px', width: 48, height: 48 }}
                />
                <span
                    style={{
                        fontSize: '16px',
                        fontWeight: 'bold',
                        marginLeft: '16px',
                    }}
                >
                    REACT
                </span>
            </div>

            <div
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginRight: 24,
                    gap: '8px',
                }}
            >
                {/* Search */}
                <Input
                    prefix={<SearchOutlined />}
                    placeholder="Search..."
                    style={{ width: 180, marginRight: 4 }}
                    size="small"
                />

                {/* Language Switch */}
                <Tooltip title="Change Language">
                    <Button
                        type="text"
                        icon={<GlobalOutlined />}
                        size="small"
                    />
                </Tooltip>

                {/* Theme Toggle */}
                <Tooltip title={isDarkMode ? 'Light Mode' : 'Dark Mode'}>
                    <Button
                        type="text"
                        icon={isDarkMode ? <SunOutlined /> : <MoonOutlined />}
                        onClick={() => dispatch(toggleTheme())}
                        size="small"
                    />
                </Tooltip>

                {/* Notifications */}
                <Tooltip title="Notifications">
                    <Badge count={5} size="small">
                        <Button
                            type="text"
                            icon={<BellOutlined />}
                            onClick={() => navigate('/notifications')}
                            size="small"
                        />
                    </Badge>
                </Tooltip>

                {/* Help Center */}
                <Tooltip title="Help Center">
                    <Button
                        type="text"
                        icon={<QuestionCircleOutlined />}
                        size="small"
                    />
                </Tooltip>

                {/* Company Switcher */}
                <Tooltip title="Switch Company">
                    <Button type="text" icon={<SwapOutlined />} size="small" />
                </Tooltip>

                {/* Chat Support */}
                <Tooltip title="Chat Support">
                    <Button
                        type="text"
                        icon={<MessageOutlined />}
                        size="small"
                    />
                </Tooltip>

                {/* Settings */}
                <Tooltip title="Settings">
                    <Button
                        type="text"
                        icon={<SettingOutlined />}
                        onClick={() => navigate('/settings')}
                        size="small"
                    />
                </Tooltip>

                <Divider
                    type="vertical"
                    style={{ height: 24, margin: '0 4px' }}
                />
                <Dropdown
                    menu={{ items: userMenuItems }}
                    placement="bottomRight"
                >
                    <Space style={{ cursor: 'pointer' }}>
                        <Avatar icon={<UserOutlined />} size="small" />
                        <span
                            style={{
                                display: 'inline-block',
                                maxWidth: 80,
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                                fontSize: '12px',
                            }}
                        >
                            {}
                        </span>
                    </Space>
                </Dropdown>
            </div>
        </Header>
    );
};

export default AppHeader;
