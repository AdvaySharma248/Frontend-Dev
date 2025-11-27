$(document).ready(function() {
    let searchTimeout
    
    $('#searchInput').on('input', function() {
        const query = $(this).val().trim()
        
        clearTimeout(searchTimeout)
        
        if (query.length === 0) {
            $('#searchResults').empty()
            return
        }
        
        $('#loading').show()
        
        searchTimeout = setTimeout(function() {
            $.ajax({
                url: 'http://localhost:3001/products',
                method: 'GET',
                data: { q: query },
                success: function(data) {
                    $('#loading').hide()
                    displayResults(data)
                },
                error: function() {
                    $('#loading').hide()
                    $('#searchResults').html('<div class="no-results">Error fetching products</div>')
                }
            })
        }, 300)
    })
    
    function displayResults(products) {
        if (products.length === 0) {
            $('#searchResults').html('<div class="no-results">No products found</div>')
            return
        }
        
        let html = ''
        products.forEach(function(product) {
            html += `
                <div class="product-card">
                    <img src="${product.image}" alt="${product.name}" class="product-image">
                    <div class="product-name">${product.name}</div>
                    <div class="product-price">$${product.price}</div>
                </div>
            `
        })
        
        $('#searchResults').html(html)
    }
})