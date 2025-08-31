import { QueryBuilderFilterRule } from '@/types/Common/DataFilterModel/QueryBuilderFilterRule';

function cleanNullRules(
    rule: QueryBuilderFilterRule | null | undefined
): QueryBuilderFilterRule | null {
    if (!rule) return null;

    // Eğer kendi içinde anlamlı bir değer yoksa sil
    const isValueEmpty =
        !rule.Value ||
        !Array.isArray(rule.Value) ||
        rule.Value.every((v) => v === '' || v === null || v === undefined);

    const hasNestedRules = Array.isArray(rule.Rules) && rule.Rules.length > 0;

    // Alt kuralları temizle
    let cleanedNestedRules: QueryBuilderFilterRule[] = [];

    if (hasNestedRules) {
        cleanedNestedRules = rule
            .Rules!.map(cleanNullRules)
            .filter((r): r is QueryBuilderFilterRule => r !== null);
    }

    const isRuleValid = !(isValueEmpty && cleanedNestedRules.length === 0);

    if (!isRuleValid) return null;

    return {
        ...rule,
        Rules: cleanedNestedRules.length > 0 ? cleanedNestedRules : null,
    };
}

export { cleanNullRules };
