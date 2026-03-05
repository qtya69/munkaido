/*
* File: work.component.ts
* Author: Traxler Koppány
* Copyright: 2026, Traxler Koppány
* Group: Szoft II-N
* Date: 2026-03-05
* Github: https://github.com/qtya69/
* Licenc: MIT
*/
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-work',
  standalone: true,
  imports: [ReactiveFormsModule], // Csak a reaktív űrlap modul kell
  templateUrl: './work.component.html'
})
export class WorkComponent {
  workForm: FormGroup;
  today= new Date().toISOString().split('T')[0];

  constructor(private fb: FormBuilder) {
    this.workForm = this.fb.group({
      projekt: ['', [Validators.required, Validators.minLength(3)]],
      datum: ['', [Validators.required, Validators.max(this.today as any)]],
      ora: ['', [Validators.required, Validators.min(0.5), Validators.max(12)]],
      leiras: ['', [Validators.required, Validators.maxLength(30)]]
    });
  }

  submit() {
    if (this.workForm.valid) {
      console.log(this.workForm.value);
      alert("Sikeres mentés!");
      this.workForm.reset();
    }
  }
}