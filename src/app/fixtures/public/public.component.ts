import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent as headerPublicComponent } from "../../layouts/public/header/header.component";

@Component({
  selector: 'app-public',
  imports: [RouterOutlet, headerPublicComponent],
  templateUrl: './public.component.html',
  styleUrl: './public.component.css'
})
export class PublicComponent {

}
