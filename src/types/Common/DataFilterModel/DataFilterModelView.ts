import { QueryBuilderFilterRule } from './QueryBuilderFilterRule';

export interface DataFilterModelView {
    Page?: number | null;
    PageSize?: number | null;
    FilterQuery?: QueryBuilderFilterRule | null;
    FilterId?: number | null;
    OrderByField?: string | null;
    OrderByIsAsc?: boolean | null;
    SecondDataPage?: number | null;
    SecondDataPageCount?: number | null;
}
