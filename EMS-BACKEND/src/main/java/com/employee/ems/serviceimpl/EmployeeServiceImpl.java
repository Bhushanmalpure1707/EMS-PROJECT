package com.employee.ems.serviceimpl;

import com.employee.ems.entity.EmployeeEntity;
import com.employee.ems.repository.EmployeeRepository;
import com.employee.ems.service.EmployeeService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeServiceImpl implements EmployeeService {

    @Autowired
    private EmployeeRepository repo;

    @Override
    public EmployeeEntity addEmployee(EmployeeEntity emp) {
        return repo.save(emp);
    }

    @Override
    public List<EmployeeEntity> getAllEmployees() {
        return repo.findAll();
    }

    @Override
    public EmployeeEntity getEmployeeById(Long id) {
        return repo.findById(id).orElse(null);
    }

    @Override
    public EmployeeEntity updateEmployee(Long id, EmployeeEntity emp) {
        EmployeeEntity existing = repo.findById(id).orElse(null);

        if (existing != null) {
            existing.setName(emp.getName());
            existing.setEmail(emp.getEmail());
            existing.setDepartment(emp.getDepartment());
            existing.setRole(emp.getRole());
            existing.setSalary(emp.getSalary());
            return repo.save(existing);
        }
        return null;
    }

    @Override
    public void deleteEmployee(Long id) {
        repo.deleteById(id);
    }
}
