import { ConfigProvider, App as AntApp, theme } from 'antd';
import { ErrorBoundary } from 'react-error-boundary';
import { useRoutes } from 'react-router-dom';
import ErrorFallback from '@/components/error-empty-unauth/ErrorFallback';
import routes from '@/routes';
import trTR from 'antd/es/locale/tr_TR';
import { I18nextProvider } from 'react-i18next';
import i18next from './localize/config';
import { useSelector } from 'react-redux';
import { RootState } from './stores/store';
// import dayjs from 'dayjs';
// import 'dayjs/locale/tr';

// dayjs.locale('tr');

function App() {
    const isDarkMode = useSelector(
        (state: RootState) => state.theme.isDarkMode
    );

    const routing = useRoutes(routes);

    return (
        <ErrorBoundary FallbackComponent={ErrorFallback}>
            <I18nextProvider i18n={i18next}>
                <ConfigProvider
                    locale={trTR}
                    theme={{
                        algorithm: isDarkMode
                            ? theme.darkAlgorithm
                            : theme.defaultAlgorithm,
                        token: {
                            colorPrimary: '#1677ff',
                            borderRadius: 4,
                        },
                    }}
                >
                    <AntApp>{routing}</AntApp>
                </ConfigProvider>
            </I18nextProvider>
        </ErrorBoundary>
    );
}

export default App;
