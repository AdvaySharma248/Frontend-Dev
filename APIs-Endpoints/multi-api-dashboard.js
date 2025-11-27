document.addEventListener('DOMContentLoaded', function() {
    loadData()
    
    function loadData() {
        const usersPromise = fetch('http://localhost:3004/users')
            .then(response => response.json())
            .catch(() => null)
        
        const ordersPromise = fetch('http://localhost:3004/orders')
            .then(response => response.json())
            .catch(() => null)
        
        const productsPromise = fetch('http://localhost:3004/products')
            .then(response => response.json())
            .catch(() => null)
        
        Promise.all([usersPromise, ordersPromise, productsPromise])
            .then(results => {
                const [users, orders, products] = results
                
                if (users) {
                    document.getElementById('usersCount').textContent = users.length
                    document.getElementById('usersCount').classList.remove('skeleton')
                } else {
                    showError()
                }
                
                if (orders) {
                    document.getElementById('ordersCount').textContent = orders.length
                    document.getElementById('ordersCount').classList.remove('skeleton')
                } else {
                    showError()
                }
                
                if (products) {
                    document.getElementById('productsCount').textContent = products.length
                    document.getElementById('productsCount').classList.remove('skeleton')
                } else {
                    showError()
                }
            })
            .catch(() => {
                showError()
            })
    }
    
    function showError() {
        document.getElementById('warningMessage').style.display = 'block'
        document.getElementById('usersCount').textContent = 'N/A'
        document.getElementById('ordersCount').textContent = 'N/A'
        document.getElementById('productsCount').textContent = 'N/A'
        document.getElementById('usersCount').classList.remove('skeleton')
        document.getElementById('ordersCount').classList.remove('skeleton')
        document.getElementById('productsCount').classList.remove('skeleton')
    }
})