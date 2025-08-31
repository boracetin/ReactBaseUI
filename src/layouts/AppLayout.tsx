import { useState, useEffect } from 'react';
import { Layout, theme } from 'antd';
import { Outlet, useLocation } from 'react-router-dom';
import AppSidebar from './sidebar/AppSidebar';
import AppHeader from './header/AppHeader';
import { useSelector } from 'react-redux';
import { RootState } from '@/stores/store';

const { Content } = Layout;

const AppLayout = () => {
    const [collapsed, setCollapsed] = useState(false);
    const isDarkMode = useSelector(
        (state: RootState) => state.theme.isDarkMode
    );
    const location = useLocation();

    // Auto-collapse sidebar on mobile
    useEffect(() => {
        const handleResize = () => {
            setCollapsed(window.innerWidth < 768);
        };

        window.addEventListener('resize', handleResize);
        handleResize(); // Initial check

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Close sidebar when changing routes on mobile
    useEffect(() => {
        if (window.innerWidth < 768) {
            setCollapsed(true);
        }
    }, [location.pathname]);

    // Get token colors from theme
    const { token } = theme.useToken();

    return (
        <Layout style={{ minHeight: '100vh' }}>
            <AppSidebar collapsed={collapsed} />
            <Layout
                className="site-layout"
                style={{
                    marginLeft: collapsed ? 80 : 180,
                    transition: 'margin-left 0.2s',
                }}
            >
                <AppHeader collapsed={collapsed} setCollapsed={setCollapsed} />
                <Content
                    style={{
                        margin: '12px 12px',
                        padding: 12,
                        minHeight: 280,
                        background: isDarkMode
                            ? token.colorBgContainer
                            : '#fff',
                        borderRadius: token.borderRadius,
                        overflow: 'auto',
                    }}
                >
                    <Outlet />
                </Content>
            </Layout>
        </Layout>
    );
};

export default AppLayout;
