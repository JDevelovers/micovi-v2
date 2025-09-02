import { FormControl, FormGroup, Validators } from '@angular/forms';

export class registerRepository {
  formRegister(): FormGroup {
    return new FormGroup({
      email: new FormControl('', [Validators.required, Validators.email]),
      name: new FormControl(),
      representanteLegal: new FormControl(),
      caracterId: new FormControl(),
      caracterNombre: new FormControl(),
      paisId: new FormControl(),
      paisNombre: new FormControl(),
      sede: new FormControl(),
      telefono: new FormControl(),
      paginaWeb: new FormControl(),
      contraseña: new FormControl(),
    });
  }
}
