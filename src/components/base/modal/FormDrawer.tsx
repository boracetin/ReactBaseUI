import React, {
    ForwardRefRenderFunction,
    forwardRef,
    useImperativeHandle,
} from 'react';
import {
    Drawer,
    Space,
    Button,
    DrawerProps,
    Row,
    Col,
    Grid,
    ConfigProvider,
} from 'antd';
import { PopUpFormProps } from './PopUpForm';
import { useTranslation } from 'react-i18next';

const { useBreakpoint } = Grid;
export type FormDrawerRef = {};

const FormDrawer: ForwardRefRenderFunction<
    FormDrawerRef,
    PopUpFormProps<false>
> = (
    {
        _handleModalOk,
        modalIsVisible,
        setModalIsVisible,
        setModalIsVisibleCallback,
        title,
        okText = 'Submit',
        componentProps,
        children,
        isLoadingButtons,
    }: PopUpFormProps<false>,
    ref: any
) => {
    const screens = useBreakpoint();
    const { t } = useTranslation();

    useImperativeHandle(ref, () => ({
        // debounceFetcher: debounceFetcher,
    }));

    let props: DrawerProps = {
        title: title,
        open: modalIsVisible,
        destroyOnClose: true,
        onClose: () => {
            if (setModalIsVisible) setModalIsVisible(false);
            if (setModalIsVisibleCallback)
                setModalIsVisibleCallback(false, () => {});
        },
        footer: (
            <Row justify="space-between">
                <Col>
                    <Button
                        onClick={() => {
                            if (setModalIsVisible) setModalIsVisible(false);
                            if (setModalIsVisibleCallback)
                                setModalIsVisibleCallback(false, () => {});
                        }}
                        loading={isLoadingButtons}
                    >
                        {t('Cancel')}
                    </Button>
                </Col>
                <Col>
                    <Button
                        onClick={_handleModalOk}
                        type="primary"
                        loading={isLoadingButtons}
                    >
                        {okText}
                    </Button>
                </Col>
            </Row>
        ),
        width: 1100,
        styles: {
            wrapper: {
                maxWidth:
                    !screens.md && (screens.sm || screens.xs)
                        ? '100vw'
                        : '60vw',
            },
        },
        ...componentProps,
    };

    return (
        <ConfigProvider
            theme={{
                token: {
                    fontWeightStrong: 500,
                },
            }}
        >
            <Drawer push={false} {...props}>
                {children}
            </Drawer>
        </ConfigProvider>
    );
};

export default forwardRef(FormDrawer);
