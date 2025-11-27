$(document).ready(function() {
    $("#hideBanner").click(function() {
        $(".banner:first").hide();
    });
    $("#showBanner").click(function() {
        $(".banner:hidden").show();
    });
    
    $("#slideUp").click(function() {
        $(".banner:visible").slideUp();
    });
    
    $("#slideDown").click(function() {
        $(".banner:hidden").slideDown();
    });
    
    $("#fadeOut").click(function() {
        $(".banner:visible").fadeOut();
    });
    
    $("#fadeIn").click(function() {
        $(".banner:hidden").fadeIn();
    });
    
    let currentIndex = 0;
    const banners = $(".banner");
    
    function rotateBanners() {
        banners.fadeOut();
        $(banners[currentIndex]).fadeIn();
        currentIndex = (currentIndex + 1) % banners.length;
    }
    
    setInterval(rotateBanners, 5000);
    
    banners.hide();
    $(banners[0]).show();
});