document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('registrationForm').addEventListener('submit', function(e) {
        e.preventDefault()
        registerUser()
    })
    
    function registerUser() {
        const name = document.getElementById('name').value
        const email = document.getElementById('email').value
        const password = document.getElementById('password').value
        
        // Check if email already exists
        axios.get(`http://localhost:3006/users?email=${email}`)
            .then(response => {
                if (response.data.length > 0) {
                    showError('Email already registered.')
                } else {
                    // Register new user
                    axios.post('http://localhost:3006/users', {
                        name: name,
                        email: email,
                        password: password
                    })
                    .then(() => {
                        showSuccess('Registration successful!')
                        document.getElementById('registrationForm').reset()
                    })
                    .catch(() => {
                        showError('Registration failed. Please try again.')
                    })
                }
            })
            .catch(() => {
                showError('Error checking email. Please try again.')
            })
    }
    
    function showError(message) {
        const errorElement = document.getElementById('errorMessage')
        errorElement.textContent = message
        errorElement.style.display = 'block'
        
        const successElement = document.getElementById('successMessage')
        successElement.style.display = 'none'
        
        setTimeout(function() {
            errorElement.style.display = 'none'
        }, 5000)
    }
    
    function showSuccess(message) {
        const successElement = document.getElementById('successMessage')
        successElement.textContent = message
        successElement.style.display = 'block'
        
        const errorElement = document.getElementById('errorMessage')
        errorElement.style.display = 'none'
        
        setTimeout(function() {
            successElement.style.display = 'none'
        }, 5000)
    }
})