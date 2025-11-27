$(document).ready(function() {
    $(".product").click(function() {
        $(this).toggleClass("highlighted");
    });
    
    $(".product").hover(
        function() {
            $(this).find(".product-details").slideDown();
        },
        function() {
            $(this).find(".product-details").slideUp();
        }
    );
    
    $(".favorite").click(function(event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
    });
    
    $(".product").click(function() {
        if ($(this).data("stock") === "out-of-stock") {
            alert("Sorry, this product is currently out of stock!");
        }
    });
});