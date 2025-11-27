document.addEventListener('DOMContentLoaded', function() {
    loadEmployees()
    
    function loadEmployees() {
        const xhr = new XMLHttpRequest()
        xhr.open('GET', 'http://localhost:3002/employees', true)
        
        xhr.onload = function() {
            if (xhr.status === 200) {
                const employees = JSON.parse(xhr.responseText)
                displayEmployees(employees)
            } else {
                showError('Failed to load employees')
            }
        }
        
        xhr.onerror = function() {
            showError('Network error occurred')
        }
        
        xhr.send()
    }
    
    function displayEmployees(employees) {
        const employeeList = document.getElementById('employeeList')
        employeeList.innerHTML = ''
        
        employees.forEach(function(employee) {
            const employeeRow = document.createElement('div')
            employeeRow.className = `employee-row employee-${employee.status}`
            employeeRow.innerHTML = `
                <div>
                    <strong>${employee.name}</strong>
                </div>
                <label class="toggle-switch">
                    <input type="checkbox" ${employee.status === 'active' ? 'checked' : ''} 
                           onchange="toggleEmployeeStatus(${employee.id}, this.checked)">
                    <span class="slider"></span>
                </label>
            `
            employeeList.appendChild(employeeRow)
        })
    }
    
    window.toggleEmployeeStatus = function(employeeId, newStatus) {
        const status = newStatus ? 'active' : 'inactive'
        const originalStatus = newStatus ? 'inactive' : 'active'
        
        const xhr = new XMLHttpRequest()
        xhr.open('PATCH', `http://localhost:3002/employees/${employeeId}`, true)
        xhr.setRequestHeader('Content-Type', 'application/json')
        
        xhr.onload = function() {
            if (xhr.status !== 200) {
                showError('Failed to update employee status')
                revertToggle(employeeId, originalStatus)
            }
        }
        
        xhr.onerror = function() {
            showError('Network error occurred')
            revertToggle(employeeId, originalStatus)
        }
        
        xhr.send(JSON.stringify({ status: status }))
    }
    
    function revertToggle(employeeId, status) {
        const checkbox = document.querySelector(`input[onchange*="${employeeId}"]`)
        if (checkbox) {
            checkbox.checked = (status === 'active')
        }
    }
    
    function showError(message) {
        const errorElement = document.getElementById('errorMessage')
        errorElement.textContent = message
        errorElement.style.display = 'block'
        
        setTimeout(function() {
            errorElement.style.display = 'none'
        }, 5000)
    }
})