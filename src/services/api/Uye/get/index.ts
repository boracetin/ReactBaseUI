import { apiClient } from '@/services/axios/apiClient';
import { Result } from '@/types/Common/Result';
import { UyeBo } from '@/types/ViewObjects/BusinnesObjects/UyeBo';
import useSWR from 'swr';

const useGetUye = () => {
    return useSWR<Result<Array<UyeBo>>>(`/Uye`, (url: string) =>
        apiClient
            .get(url)
            .then((res) => res.data)
            .catch((x) => {
                console.error(x);
                throw x;
            })
    );
};

export { useGetUye };
