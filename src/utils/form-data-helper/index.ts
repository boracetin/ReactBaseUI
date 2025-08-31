import moment from 'moment';

function buildFormData(
    formData: FormData,
    data: any,
    parentKey: string | null
) {
    let formDataMaximumFieldLength = 10;
    let formDataMaximumForLoopCount = 0;
    if (
        data &&
        typeof data === 'object' &&
        !(data instanceof Date) &&
        !(data instanceof File)
    ) {
        if (
            parentKey &&
            parentKey.split('[').length < formDataMaximumFieldLength
        ) {
            try {
                Object.keys(data).forEach((key) => {
                    if (
                        parentKey &&
                        parentKey.split('[').length < formDataMaximumFieldLength
                    ) {
                        buildFormData(
                            formData,
                            data[key],
                            parentKey ? `${parentKey}[${key}]` : key
                        );
                    } else if (parentKey == null || parentKey == undefined) {
                        buildFormData(
                            formData,
                            data[key],
                            parentKey ? `${parentKey}[${key}]` : key
                        );
                    } else {
                        //
                        throw {};
                    }
                });
            } catch (e) {}
        } else if (parentKey == null || parentKey == undefined) {
            try {
                Object.keys(data).forEach((key) => {
                    if (
                        parentKey &&
                        (parentKey as any).split('[').length <
                            formDataMaximumFieldLength
                    ) {
                        buildFormData(
                            formData,
                            data[key],
                            parentKey ? `${parentKey}[${key}]` : key
                        );
                    } else if (parentKey == null || parentKey == undefined) {
                        buildFormData(
                            formData,
                            data[key],
                            parentKey ? `${parentKey}[${key}]` : key
                        );
                    } else {
                        throw {};
                    }
                });
            } catch (e) {}
        }
    } else {
        let newValueFormDataField = data == null ? '' : data;
        if (newValueFormDataField instanceof Date) {
            newValueFormDataField = moment(newValueFormDataField).format(
                'YYYY-MM-DDTHH:mm:ss.SSS'
            );
        }
        formData.append(parentKey as any, newValueFormDataField);
    }
}

function jsonToFormData(data: any) {
    const formData = new FormData();
    buildFormData(formData, data, null);
    return formData;
}

function toQueryString(params: Record<string, any>) {
    return Object.entries(params)
        .filter(([_, v]) => v !== undefined && v !== null)
        .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
        .join('&');
}
export { jsonToFormData, buildFormData, toQueryString };
