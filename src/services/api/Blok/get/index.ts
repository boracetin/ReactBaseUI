import { apiClient } from '@/services/axios/apiClient';
import { Result } from '@/types/Common/Result';
import { BlokBo } from '@/types/ViewObjects/BusinnesObjects/BlokBo';
import useSWR from 'swr';

export const useGetAllBlok = () => {
    return useSWR<Result<Array<BlokBo>>>(`/Blok`, (url: string) =>
        apiClient
            .get(url)
            .then((res) => res.data)
            .catch((x) => {
                console.error(x);
                throw x;
            })
    );
};
