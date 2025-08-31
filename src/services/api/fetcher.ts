import { AxiosRequestConfig } from 'axios';
import { apiClient } from '../axios/apiClient';

export const get = async <T>(
    url: string,
    config?: AxiosRequestConfig
): Promise<T> => {
    const res = await apiClient.get<T>(url, config);
    return res.data;
};

export const post = async <T, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig
): Promise<T> => {
    const res = await apiClient.post<T>(url, data, config);
    return res.data;
};

export const put = async <T, D = unknown>(
    url: string,
    data?: D,
    config?: AxiosRequestConfig
): Promise<T> => {
    const res = await apiClient.put<T>(url, data, config);
    return res.data;
};

export const del = async <T>(
    url: string,
    config?: AxiosRequestConfig
): Promise<T> => {
    const res = await apiClient.delete<T>(url, config);
    return res.data;
};

export { get as fetch, post as create, put as update, del as remove };
