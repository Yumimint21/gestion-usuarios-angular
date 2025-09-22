import { Component, OnInit } from '@angular/core';
import { UsuariosService } from 'src/app/core/usuarios.service';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrls: ['./usuarios.component.scss']
})
export class UsuariosComponent implements OnInit {
  usuarios: any[] = [];
  isLoading: boolean = true; 
  constructor(private usuariosService: UsuariosService) { }

  ngOnInit(): void {
  
    setTimeout(() => {
      this.usuariosService.obtenerUsuarios().subscribe(data => {
        this.usuarios = data;
        this.isLoading = false;
      });
    }, 2000); 
  }
}