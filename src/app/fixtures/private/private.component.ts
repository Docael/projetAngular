import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent as headerPrivateComponent } from "../../layouts/private/header/header.component";

@Component({
  selector: 'app-private',
  imports: [RouterOutlet, headerPrivateComponent],
  templateUrl: './private.component.html',
  styleUrl: './private.component.css'
})
export class PrivateComponent {

}
