import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EmployeeModel } from '../Interfaces/employee-model';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8080/api/employees';

  constructor(private http: HttpClient) {}

  getAllEmployees(): Observable<EmployeeModel[]> {
    return this.http.get<EmployeeModel[]>(this.baseUrl);
  }

  getEmployeeById(id: string): Observable<EmployeeModel> {
    return this.http.get<EmployeeModel>(`${this.baseUrl}/${id}`);
  }

  createEmployee(emp: EmployeeModel): Observable<EmployeeModel> {
    return this.http.post<EmployeeModel>(this.baseUrl, emp);
  }

  updateEmployee(id: string, emp: EmployeeModel): Observable<EmployeeModel> {
    return this.http.put<EmployeeModel>(`${this.baseUrl}/${id}`, emp);
  }

  // Update here to handle JSON response from DELETE
  deleteEmployee(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`); // returns JSON message
  }
}
