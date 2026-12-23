const employees = [
    { name: "Hebert", role: "Developer", salary: 7200 },
    { name: "Lucas", role: "Designer", salary: 5500 },
    { name: "Mariana", role: "Developer", salary: 8500 },
    { name: "Pedro", role: "QA", salary: 6000 }
];

const formatEmployees = employees => {
    const result = employees.map(employee => {
        const name = employee.name != null || employee.name.trim() != "" ? employee.name.trim().toUpperCase() : "";
        const annualSalary = employee.salary != null || Number.isFinite(employee.salary) ? employee.salary * 12 : 0;

        return {
            name,
            annualSalary
        };
    });

    return result;
};

console.log(formatEmployees(employees));