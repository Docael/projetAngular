export enum statutdemandemodel{
    EN_ATTENTE = "en_attente",
    ACCEPTEE = "acceptee",
    REFUSEE = "refusee"
}

export enum spacilitedemademodel{
    CARDIOLOGIE = "cardiologie",
    NEUROLOGIE = "neurologie",
    DERMATOLOGIE = "dermatologie",
    GENERALISTE = "generaliste",
    OCUSTIQUE = "ocustique"
}

export interface DemandeListmodel {
    demande_id: number;
    specialite: spacilitedemademodel;
    datedemande: string;
    heure: string;
    statut: statutdemandemodel;

}