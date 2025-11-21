using Microsoft.AspNetCore.Mvc;
using CrudOperationtask.Data;
using CrudOperationtask.Models;

namespace CrudOperationtask.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployeeController : ControllerBase
    {
        private readonly AppDbContext _context;

        public EmployeeController(AppDbContext context)
        {
            _context = context;
        }

        // GET - Get all employees
        [HttpGet]
        public IActionResult GetEmployees()
        {
            var employees = _context.Employees.ToList();
            return Ok(employees);
        }

        // GET by id
        [HttpGet("{id}")]
        public IActionResult GetEmployee(int id)
        {
            var employee = _context.Employees.Find(id);

            if (employee == null)
                return NotFound();

            return Ok(employee);
        }

        // POST - Add employee
        [HttpPost]
        public IActionResult AddEmployee(Employee emp)
        {
            _context.Employees.Add(emp);
            _context.SaveChanges();

            return Ok("Employee Added Successfully");
        }

        // PUT - Update employee
        [HttpPut("{id}")]
        public IActionResult UpdateEmployee(int id, Employee emp)
        {
            var employee = _context.Employees.Find(id);

            if (employee == null)
                return NotFound();

            employee.Name = emp.Name;
            employee.Position = emp.Position;
            employee.Salary = emp.Salary;

            _context.SaveChanges();

            return Ok("Employee Updated Successfully");
        }

        // DELETE
        [HttpDelete("{id}")]
        public IActionResult DeleteEmployee(int id)
        {
            var employee = _context.Employees.Find(id);

            if (employee == null)
                return NotFound();

            _context.Employees.Remove(employee);
            _context.SaveChanges();

            return Ok("Employee Deleted Successfully");
        }
    }
}
