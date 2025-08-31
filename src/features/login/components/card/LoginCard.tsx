import { useAppDispatch } from '@/hooks/useAppDispatch';
import { login } from '@/stores/reducers/authSlice';
import { LockOutlined, UserOutlined } from '@ant-design/icons';
import { Button, Card, Form, Input, message, Typography } from 'antd';
import { FunctionComponent, startTransition, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface LoginFormValues {
    userName: string;
    password: string;
    sitecode: string;
}
const { Title, Text } = Typography;

interface LoginCardProps {}
const LoginCard: FunctionComponent<LoginCardProps> = () => {
    const [loading, setLoading] = useState(false);
    const { t } = useTranslation();
    const dispatch = useAppDispatch();

    const handleSubmit = async (values: LoginFormValues) => {
        try {
            setLoading(true);
            // Eğer dispatch login async ise await kullan
            await dispatch(
                login({
                    email: values.userName,
                    password: values.password,
                    sitecode: values.sitecode,
                })
            ).unwrap(); // eğer redux-toolkit kullanıyorsan unwrap hata fırlatır, kontrol etmek için

            // UI güncellemelerini startTransition içine al
            startTransition(() => {
                message.success(t('loginSuccess'));
                // navigate('/dashboard', { replace: true });
            });
        } catch (error) {
            message.error(t('loginFailedPleaseCheckYourCredentials'));
        } finally {
            setLoading(false);
        }
    };
    return (
        <div
            style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: '100vh',
                background: '#f0f2f5',
            }}
        >
            <Card
                style={{
                    width: '100%',
                    maxWidth: 400,
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.08)',
                }}
            >
                <div style={{ textAlign: 'center', marginBottom: 24 }}>
                    <Title level={2} style={{ marginBottom: 8 }}>
                        REACT
                    </Title>
                    <Text type="secondary">{t('signIntoYourAccount')}</Text>
                </div>

                <Form
                    name="login"
                    initialValues={{ remember: true }}
                    onFinish={handleSubmit}
                    layout="vertical"
                    requiredMark={false}
                >
                    <Form.Item
                        name="userName"
                        rules={[
                            {
                                required: true,
                                message: t('pleaseEnterValidData'),
                            },
                        ]}
                    >
                        <Input
                            prefix={<UserOutlined />}
                            placeholder={t('userName')}
                            size="large"
                        />
                    </Form.Item>

                    <Form.Item
                        name="password"
                        rules={[
                            {
                                required: true,
                                message: t('pleaseEnterValidData'),
                            },
                        ]}
                    >
                        <Input.Password
                            prefix={<LockOutlined />}
                            placeholder={t('password')}
                            size="large"
                        />
                    </Form.Item>

                    <Form.Item>
                        <Button
                            type="primary"
                            htmlType="submit"
                            loading={loading}
                            block
                            size="large"
                        >
                            {t('signIn')}
                        </Button>
                    </Form.Item>
                </Form>
            </Card>
        </div>
    );
};

export default LoginCard;
