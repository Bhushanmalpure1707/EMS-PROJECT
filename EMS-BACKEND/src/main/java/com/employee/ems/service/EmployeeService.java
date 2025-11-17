package com.employee.ems.service;

import com.employee.ems.entity.EmployeeEntity;
import java.util.List;

public interface EmployeeService {
    EmployeeEntity addEmployee(EmployeeEntity emp);
    List<EmployeeEntity> getAllEmployees();
    EmployeeEntity getEmployeeById(Long id);
    EmployeeEntity updateEmployee(Long id, EmployeeEntity emp);
    void deleteEmployee(Long id);
}
