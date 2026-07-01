import { Component, OnInit } from '@angular/core';
import { comunas } from '../../config/comunas';
import { regiones } from '../../config/regiones';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Personas } from '../../services/personas';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  listadoPersonas:  any[] = [];
  comunasFiltradas: any[] = [];
  regiones: any[] = regiones;
  comunas:  any[] = comunas;
  persona:  any   = {
    nombre: '',
    apellido: '',
    email: '',
    edad: null,
    region: '',
    comuna: ''
  };

  constructor(private personasService: Personas) { }

  ngOnInit(): void {
    this.listarPersonas();
  }

  listarPersonas(){
    this.personasService.listarPersonas().subscribe({
      next: (personas) => {
        console.log('Personas listadas: ', personas);
        this.listadoPersonas = personas;
      },
      error: (error) => {
        console.error('Error al listar las personas: ', error);
        this.listadoPersonas = [];
      }
    });
  }

  cambiarRegion(): void {
    const regionId = Number(this.persona.region);

    this.comunasFiltradas = this.comunas.filter(comuna => comuna.regionId === regionId);
    this.persona.comuna   = '';
  }

  validarEmail(email: string): boolean {
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return formatoEmail.test(email);
  }

  agregarPersona(): void {
    // Verifica que estén todos los campos
    if (this.persona.nombre && this.persona.apellido && this.persona.email && this.persona.edad && this.persona.region && this.persona.comuna) {
      // Verifica que la persona sea mayor de edad (18 años o más)
      if(this.persona.edad >= 18) {
        // Verifica que el email tenga un formato válido
        if (this.validarEmail(this.persona.email)) {
          
          // Logica para enviar los datos de la persona al backend
          this.personasService.agregarPersona(this.persona).subscribe({
            next: (response) => {
              console.log('Persona agregada con éxito: ', response);

              // Limpiar el formulario después de agregar la persona
              this.persona = {
                nombre: '',
                apellido: '',
                email: '',
                edad: null,
                region: '',
                comuna: ''
              };
              this.comunasFiltradas = [];

              // Actualiza la lista de personas después de agregar una nueva
              this.listarPersonas();
            },
            error: (error) => {
              console.error('Error al agregar la persona: ', error);
            } 
          })
        } else {
          alert('El email ingresado no tiene un formato válido.');
        }
      } else {
        alert('La persona debe ser mayor de edad (18 años o más).');
      }
    } else {
      alert('Por favor, completa todos los campos del formulario.');
    }
  }

  verPersona(id: number): void {
    // Lógica para obtener la información de la persona por su ID y mostrarla en un modal
    this.personasService.obtenerPersonaPorId(id).subscribe({
      next: (persona) => {
        console.log('Persona obtenida: ', persona);

        const nombreRegion = this.obtenerNombreRegion(persona.region);
        const nombreComuna = this.obtenerNombreComuna(persona.comuna);

        // Muestra la información de la persona en un modal usando SweetAlert2
        Swal.fire({
          title: 'Detalle de la persona',
          html: `
            <div style="text-align: left; font-size: 15px;">
              <div style="
                background: #f0fdf4;
                border: 1px solid #86efac;
                border-radius: 10px;
                padding: 15px;
                margin-top: 10px;
              ">
                <p><strong>ID:</strong> ${persona.id}</p>
                <p><strong>Nombre:</strong> ${persona.nombre}</p>
                <p><strong>Apellido:</strong> ${persona.apellido}</p>
                <p><strong>Email:</strong> ${persona.email}</p>
                <p><strong>Edad:</strong> ${persona.edad} años</p>
                <p><strong>Región:</strong> ${nombreRegion}</p>
                <p><strong>Comuna:</strong> ${nombreComuna}</p>
              </div>
            </div>
          `,
          icon: 'info',
          confirmButtonText: 'Cerrar',
          confirmButtonColor: '#22c55e'
        });
      },
      error: (error) => {
        console.error('Error al obtener la persona: ', error);

        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'No se pudo obtener la información de la persona.',
          confirmButtonText: 'Aceptar'
        });
      }
    });
  }

  eliminarPersona(id: number): void {
    // Pide confirmación antes de eliminar la persona
    Swal.fire({
      icon: 'warning',
      title: '¿Eliminar persona?',
      text: 'Esta acción eliminará a la persona del listado.',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#ef4444',
      cancelButtonColor: '#6b7280'
    }).then((resultado) => {
      // Si el usuario confirma la eliminación, procede a eliminar la persona
      if (resultado.isConfirmed) {
        this.personasService.eliminarPersona(id).subscribe({
          next: () => {
            console.log('Persona eliminada con éxito');

            Swal.fire({
              icon: 'success',
              title: 'Persona eliminada',
              text: 'La persona fue eliminada correctamente.',
              confirmButtonText: 'Aceptar',
              confirmButtonColor: '#22c55e'
            });

            this.listarPersonas();
          },
          error: (error) => {
            console.error('Error al eliminar la persona: ', error);

            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'No se pudo eliminar la persona.',
              confirmButtonText: 'Aceptar',
              confirmButtonColor: '#ef4444'
            });
          }
        });
      }
    });
  }

  obtenerNombreRegion(regionId: number): string {
    const region = this.regiones.find(region => Number(region.id) === Number(regionId));
    return region ? region.nombre : 'No encontrada';
  }

  obtenerNombreComuna(comunaId: number): string {
    const comuna = this.comunas.find(comuna => Number(comuna.id) === Number(comunaId));
    return comuna ? comuna.nombre : 'No encontrada';
  }
}
