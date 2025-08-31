import { apiClient } from '@/services/axios/apiClient';
import { PagedResult } from '@/types/Common/PagedResult';
import { Result } from '@/types/Common/Result';
import { BlokBo } from '@/types/ViewObjects/BusinnesObjects/BlokBo';
import { DataFilterModelView } from '@/types/Common/DataFilterModel/DataFilterModelView';
import { jsonToFormData } from '@/utils/form-data-helper';
import useSWR from 'swr';
import useSWRMutation from 'swr/mutation';
import { CreateNewBlokWithMeskenRequestDto } from '@/types/ViewObjects/BlokView/Request/CreateNewBlokWithMeskenRequestDto';

const getAllBlokMutateKey = '/Blok/GetAllBlokByFilter';

function useGetAllBloks(data: DataFilterModelView) {
    const key = data ? [getAllBlokMutateKey, JSON.stringify(data)] : null;

    return useSWR<PagedResult<Array<BlokBo>>>(
        key,
        () =>
            apiClient
                .post<PagedResult<Array<BlokBo>>>(
                    `/Blok/GetAllBlokByFilter`,
                    data
                )
                .then((res) => res.data)
                .catch((err) => {
                    throw err;
                }),
        {
            dedupingInterval: 0, // Aynı key için cache’i hemen temizler
            revalidateOnFocus: false, // Sayfa odaklanınca tekrar fetch etmez
            revalidateIfStale: true, // Veriler bayat olsa bile fetch eder
            revalidateOnReconnect: true, // Bağlantı geri geldiğinde fetch eder
            // refreshInterval: 0, // Eğer otomatik polling istemiyorsan 0 yap
        }
    );
}

const useAddNewBlokWithMesken = () => {
    return useSWRMutation<
        Result<BlokBo>,
        Error,
        string,
        CreateNewBlokWithMeskenRequestDto
    >(`/Blok/CreateNewBlokWithMesken`, async (url, { arg }) => {
        try {
            const response = await apiClient.post(url, jsonToFormData(arg));
            return response.data;
        } catch (error) {
            console.error(error);
            throw error;
        }
    });
};

export { useGetAllBloks, useAddNewBlokWithMesken, getAllBlokMutateKey };
