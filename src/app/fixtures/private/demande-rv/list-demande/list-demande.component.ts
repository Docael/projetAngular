import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";
import { DemandeListmodel } from '../../models/demande.model';
import { statutdemandemodel } from '../../models/demande.model';
import { spacilitedemademodel } from '../../models/demande.model';


@Component({
  selector: 'app-list-demande',
  imports: [RouterLink],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent {

  demande:DemandeListmodel[] = [
    {
      demande_id: 1,specialite: spacilitedemademodel.CARDIOLOGIE,datedemande: "2024-06-15",heure: "10:00",statut: statutdemandemodel.EN_ATTENTE},
    {
      demande_id: 2,specialite: spacilitedemademodel.NEUROLOGIE,datedemande: "2024-06-16",heure: "14:00",statut: statutdemandemodel.ACCEPTEE},
    {
      demande_id: 3,specialite: spacilitedemademodel.DERMATOLOGIE,datedemande: "2024-06-17",heure: "09:00",statut: statutdemandemodel.REFUSEE}, 
    { 
      demande_id: 4,specialite: spacilitedemademodel.GENERALISTE,datedemande: "2024-06-18",heure: "11:00",statut: statutdemandemodel.EN_ATTENTE},
    {
      demande_id: 5,specialite: spacilitedemademodel.OCUSTIQUE,datedemande: "2024-06-19",heure: "15:00",statut: statutdemandemodel.ACCEPTEE
    }]

}
