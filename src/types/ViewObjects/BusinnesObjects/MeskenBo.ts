import { AidatGrupBo } from './AidatGrupBo';
import { MeskenTipiBo } from './MeskenTipiBo';

export interface MeskenBo {
    Id: number;
    BlokId: number;
    MeskenTipId: number | null;
    MalikHisse: number;
    Ad: string;
    Kat: number | null;
    KatSayisi: number | null;
    DaireNo: number | null;
    M2: number | null;
    ArsaPayi: number | null;
    Oran1: number;
    Oran2: number;
    Oran3: number;
    Oran4: number;
    Oran5: number;
    Oran6: number;
    Oran7: number;
    Oran8: number;
    Oran9: number;
    KisiSayisi: number | null;
    AidatGrupId: number | null;
    AidatGrup: AidatGrupBo;
    MeskenTipi: MeskenTipiBo;
}
