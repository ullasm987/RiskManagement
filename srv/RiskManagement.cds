using um.company.asset as db from '../db/schema';

// using { BusinessPartnerA2X } from './external/BusinessPartnerA2X';

service RiskManagement {
    @odata.draft.enabled
    entity Risk              as projection on db.Risks;

    @odata.draft.enabled
    entity Mitigation        as projection on db.Mitigations;

    entity A_BusinessPartner as projection on db.A_BusinessPartner
}
