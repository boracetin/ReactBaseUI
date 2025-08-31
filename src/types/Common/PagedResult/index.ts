import { Result } from '../Result';

export interface PagedResult<T> extends Result<T> {
    ActivePage: number;
    PageSize: number;
    PageCount: number;
    TotalRowCount: number;
    Title: string;
    Link: string;
    Query: string;
    Parameters: any[];
    Controller: string;
    Action: string;
    SecondDataPage: number;
    SecondDataPageCount: number;
}
