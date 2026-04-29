import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-consultar',
  templateUrl: './consultar.page.html',
  styleUrls: ['./consultar.page.scss'],
  standalone: false,
})
export class ConsultarPage implements OnInit {

listado:any;

  constructor(private http:HttpClient) {
    this.http.get("http://localhost/practicaBD-NE/consultar.php").
    subscribe(snap=>{
      console.log(snap);
      this.listado=snap;
    })
   }

  ngOnInit() {
  }

}
