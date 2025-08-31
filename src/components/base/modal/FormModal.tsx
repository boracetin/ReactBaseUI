import {
    ForwardRefRenderFunction,
    forwardRef,
    useImperativeHandle,
} from 'react';
import { ConfigProvider, Modal, ModalProps } from 'antd';
import { PopUpFormProps } from './PopUpForm';
export type FormModalRef = {};

const FormModal: ForwardRefRenderFunction<
    FormModalRef,
    PopUpFormProps<true>
> = (
    {
        _handleModalOk,
        modalIsVisible,
        setModalIsVisible,
        setModalIsVisibleCallback,
        title,
        okText = 'Submit',
        componentProps,
        componentStyle,
        children,
    }: PopUpFormProps<true>,
    ref: any
) => {
    useImperativeHandle(ref, () => ({
        // debounceFetcher: debounceFetcher,
    }));

    let props: ModalProps = {
        title: title,
        centered: true,
        open: modalIsVisible,
        destroyOnClose: true,
        onOk: _handleModalOk,
        okText: okText,
        onCancel: () => {
            if (setModalIsVisible) setModalIsVisible(false);
            else if (setModalIsVisibleCallback)
                setModalIsVisibleCallback(false, () => {});
        },
        width: componentProps?.width ?? 800,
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
            <Modal style={componentStyle} {...props}>
                {children}
            </Modal>
        </ConfigProvider>
    );
};

export default forwardRef(FormModal);
