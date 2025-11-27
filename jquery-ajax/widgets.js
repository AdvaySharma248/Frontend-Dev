
var $jq1 = jQuery.noConflict(true);
var $jq2 = jQuery.noConflict(true);

$jq1(document).ready(function() {
    var currentSlide = 0;
    var slides = $jq1(".carousel-item");
    var totalSlides = slides.length;
    
    function showSlide(index) {
        $jq1(".carousel").scrollLeft(index * $jq1(".carousel").width());
    }
    
    $jq1("#nextSlide").click(function() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    });
    
    $jq1("#prevSlide").click(function() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(currentSlide);
    });
    
    $jq1(".widget").click(function() {
        $jq1(".widget").removeClass("active-widget");
        $jq1(this).addClass("active-widget");
    });
});

$jq2(document).ready(function() {
    $jq2("#openModal").click(function() {
        $jq2("#notificationModal").fadeIn();
    });
    
    $jq2(".close, .modal").click(function(event) {
        if (event.target === this) {
            $jq2("#notificationModal").fadeOut();
        }
    });
    
    $jq2(".tooltip").hover(
        function() {
            $jq2(this).find(".tooltiptext").fadeIn();
        },
        function() {
            $jq2(this).find(".tooltiptext").fadeOut();
        }
    );
});

setInterval(function() {
    if (typeof $jq1 !== 'undefined' && $jq1(".carousel-item").length > 0) {
        var currentSlide = $jq1(".carousel").scrollLeft() / $jq1(".carousel").width();
        var totalSlides = $jq1(".carousel-item").length;
        var nextSlide = (currentSlide + 1) % totalSlides;
        $jq1(".carousel").scrollLeft(nextSlide * $jq1(".carousel").width());
    }
}, 3000);