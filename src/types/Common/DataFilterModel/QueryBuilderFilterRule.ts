export interface QueryBuilderFilterRule {
    Condition?: string;
    Field?: string;
    Id?: string;
    Input?: string;
    Operator?: string;
    Rules?: QueryBuilderFilterRule[] | null | undefined;
    Type?: string;
    Value?: string[];
}
