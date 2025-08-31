import { apiClient } from '@/services/axios/apiClient';
import { DataFilterModelView } from '@/types/Common/DataFilterModel/DataFilterModelView';
import { PagedResult } from '@/types/Common/PagedResult';
import { UyeBo } from '@/types/ViewObjects/BusinnesObjects/UyeBo';
import { StringToHash } from '@/utils/string-helper';
import useSWR from 'swr';

const getAllUyeListMutateKey = '/Uye/GetAllUyeByFilterByDto';
function useGetAllUyeList(data: DataFilterModelView) {
    const key = `/Uye/GetAllUyeByFilterByDto/${StringToHash(
        JSON.stringify(data)
    )}`;

    return useSWR<PagedResult<Array<UyeBo>>>(key, () =>
        apiClient
            .post<PagedResult<Array<UyeBo>>>(
                '/Uye/GetAllUyeByFilterByDto',
                data
            )
            .then((res) => res.data)
    );
}

export { useGetAllUyeList, getAllUyeListMutateKey };
