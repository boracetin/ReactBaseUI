import { Mesken } from '@/types/Domains/Mesken/Mesken';
import { MeskenBo } from './MeskenBo';

export interface BlokBo {
    Id: number;
    Ad: string;
    ToplamDaireSayisi: number;
    ToplamKatSayisi: number;
    VarsayilanKattakiDaireSayisi: number;
    KatBaslangicKati: number;
    MeskenOlusturuldu: boolean;
    BlokTipId: number;
    IlId: number;
    IlceId: number;
    MahalleKoyMezraMevki: string;
    CaddeSokak: string;
    Apartman: string;
    BinaNo: string;
    Aciklama: string;
    Meskens: Array<MeskenBo>;
}
