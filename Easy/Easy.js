import {employees} from '../dataset.js'

function getFirstEmployeeFirstName(employee){
   if (employee.length === 0) return; 
    return employee[0].firstName;
}
console.log(getFirstEmployeeFirstName(employees));

function etLastEmployeeLastName(employee){
       if (employee.length === 0) return; 
       return employee[employee.length - 1].lastName;
}
console.log(etLastEmployeeLastName(employees));

function getEmployeeDepartmentById(id, employee){
    for(let i = 0; i < employee.length - 1; i++)
    {
        if(id === employee[i].id)
            return employee[i].department;
    }
}
console.log(getEmployeeDepartmentById(5, employees));

function countEmployees(employee){
    let count = 0;
    for (let i = 0; i < employee.length; i++)
    {
        count += 1;
    }
    return count;
}
console.log(countEmployees(employees));

function hasInactiveEmployees(employee)
{
    if (employee.length > 0)
    {
        return true;
    }
    else
        return false
}
console.log(hasInactiveEmployees(employees));

function calculateAverageAge(employee)
{
    let calcul=0;
    let result;

    for(let i = 0; i < employee.length; i++)
    {
        calcul += employee[i].age;
    }
    result = calcul / employee.length;
    return result;
}
console.log(calculateAverageAge(employees));
