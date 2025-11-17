import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../../Core/Services/api-service';

// PrimeNG Modules
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { InputNumberModule } from 'primeng/inputnumber';
import { ToolbarModule } from 'primeng/toolbar';
import { ToastModule } from 'primeng/toast';
import { CardModule } from 'primeng/card';
import { EmployeeModel } from '../../../Core/Interfaces/employee-model';


@Component({
  selector: 'app-employee',
  imports: [ CommonModule,
    ReactiveFormsModule,
    TableModule,
    ButtonModule,
    DialogModule,
    InputTextModule,
    InputNumberModule,
    ToolbarModule,
    ToastModule,
    CardModule
  ],
  templateUrl: './employee.html',
  styleUrl: './employee.css'
})
export class Employee implements OnInit{

  employees: EmployeeModel[] = [];
  displayDialog = false;
  employeeForm: FormGroup;
  isEdit = false;
  selectedId: string | null = null;

  constructor(
    private api: ApiService,
    private fb: FormBuilder,
    private messageService: MessageService
  ) {
    this.employeeForm = this.fb.group({
      name: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      department: ['', [Validators.required]],
      role: [''],
      salary: [0, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {
    this.api.getAllEmployees().subscribe({
      next: (data: EmployeeModel[]) => (this.employees = data),
      error: (err: any) =>
        this.messageService.add({ severity: 'error', summary: 'Load error', detail: err.message || err })
    });
  }

  openNew() {
    this.employeeForm.reset();
    this.employeeForm.patchValue({ salary: 0 });
    this.isEdit = false;
    this.selectedId = null;
    this.displayDialog = true;
  }

  editEmployee(emp: EmployeeModel) {
    this.isEdit = true;
    this.selectedId = emp.id ?? null;
    this.employeeForm.patchValue({
      name: emp.name,
      email: emp.email,
      department: emp.department,
      role: emp.role,
      salary: emp.salary
    });
    this.displayDialog = true;
  }

  saveEmployee() {
    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      return;
    }

    const payload: EmployeeModel = this.employeeForm.value;
    if (this.isEdit && this.selectedId) {
      this.api.updateEmployee(this.selectedId, payload).subscribe({
        next: (updated: EmployeeModel) => {
          this.messageService.add({ severity: 'success', summary: 'Updated', detail: `${updated.name} updated` });
          this.displayDialog = false;
          this.loadEmployees();
        },
        error: (err: any) =>
          this.messageService.add({ severity: 'error', summary: 'Update failed', detail: err.message || err })
      });
    } else {
      this.api.createEmployee(payload).subscribe({
        next: (created: EmployeeModel) => {
          this.messageService.add({ severity: 'success', summary: 'Created', detail: `${created.name} added` });
          this.displayDialog = false;
          this.loadEmployees();
        },
        error: (err: any) =>
          this.messageService.add({ severity: 'error', summary: 'Create failed', detail: err.message || err })
      });
    }
  }

  deleteEmployee(emp: EmployeeModel) {
    if (!emp.id) return;
    const ok = confirm(`Delete ${emp.name}?`);
    if (!ok) return;

    this.api.deleteEmployee(emp.id).subscribe({
      next: () => {
        this.messageService.add({ severity: 'success', summary: 'Deleted', detail: `${emp.name} removed` });
        this.loadEmployees();
      },
      error: (err: any) =>
        this.messageService.add({ severity: 'error', summary: 'Delete failed', detail: err.message || err })
    });
  }

  cancel() {
    this.displayDialog = false;
  }

}
