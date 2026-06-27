import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonButton, IonContent, IonHeader, IonInput, IonItem, IonTextarea, IonTitle, IonToolbar } from '@ionic/angular/standalone';

@Component({
  selector: 'app-contacto',
  templateUrl: './contacto.page.html',
  styleUrls: ['./contacto.page.scss'],
  standalone: true,
  imports: [IonContent, IonHeader, IonTitle, IonToolbar, CommonModule, FormsModule,
            IonButton,IonItem,IonInput,IonTextarea
  ]
})
export class ContactoPage implements OnInit {

  constructor() { }

  ngOnInit() {
  }

  nombre:string ="";
  correo:string = "";
  mensaje:string = "";
  resultado: any = "";

  guardar(){
   this.resultado = {
      nombre:this.nombre,
      correo:this.correo,
      mensaje:this.mensaje
    }
  };

}
