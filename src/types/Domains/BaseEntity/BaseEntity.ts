export interface BaseEntity {
    ConcurrencyToken: string | null;
    IsActive: boolean;
    IsDeleted: boolean | null;
    DeletedBy: number | null;
    DeletedDate: string | null;
    DeletedNotes: string;
}
