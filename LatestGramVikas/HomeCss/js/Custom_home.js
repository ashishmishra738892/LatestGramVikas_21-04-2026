$(document).ready(function () {
    // Slider						
    $('#flexSlider').flexslider({
        animation: "slide",
        controlNav: false,
        start: function (slider) {
            $('body').removeClass('loading');
        }
    });
    $('#flexSlider1').flexslider({
        animation: "slide",
        controlNav: false,
        start: function (slider) {
            $('body').removeClass('loading');
        }
    });
    $('#flexSlider2').flexslider({
        animation: "slide",
        controlNav: false,
        start: function (slider) {
            $('body').removeClass('loading');
        }
    });


    $('#contSlider1').flexslider({
        animation: "slide",
        controlNav: false,
        start: function (slider) {
            $('body').removeClass('loading');
        }
    });

    $('#contSlider2').flexslider({
        animation: "slide",
        controlNav: false,
        start: function (slider) {
            $('body').removeClass('loading');
        }
    });

    // Carousel						
    $('#flexCarousel').flexslider({
        animation: "slide",
        animationLoop: false,
        itemWidth: 200,
        itemMargin: 5,
        minItems: 2,
        maxItems: 6,
        slideshow: 1,
        move: 1,
        controlNav: false,
        start: function (slider) {
            $('body').removeClass('loading');
            if (slider.pagingCount === 1) slider.addClass('flex-centered');
        }
    });

    $('#flexCarousel1').flexslider({
        animation: "slide",
        animationLoop: false,
        itemWidth: 168,
        itemMargin: 20,
        minItems: 1,
        maxItems: 4,
        slideshow: 1,
        move: 1,
        controlNav: false,
        start: function (slider) {
            $('body').removeClass('loading');
            //if (slider.pagingCount === 1) slider.addClass('flex-centered');
        }
    });

    // Gallery
    $('#galleryCarousel').flexslider({
        animation: "fade",
        controlNav: "thumbnails",
        start: function (slider) {
            $('body').removeClass('loading');
        }
    });

    // Can also be used with $(document).ready()
    $('.flexslider').flexslider({
        animation: "slide"
    });

});



$(document).ready(function () {
    $("#menuzord").menuzord({
        align: "left"
    });
    $('.indicator').html('<i class="fa fa-angle-down"></i>');

    $("#edit-submit").click(function () {
        $('#middle_part').hide('slow');
        $('#address_form').hide('slow');
    });
    $("#ContentPlaceHolder1_txt_DOB").datepicker({
        changeMonth: true,
        changeYear: true,
        inline: true,
    });

    //  Error Model Message
    $('#Error_close').click(function () {
        $('#ErrorBox').css("right", "-380px");
    });
});




$(document).ready(function () {
    $('figure img').ma5gallery({
        preload: true
    });
});


function RefreshCaptcha() {
    var img = document.getElementById("img1");
    img.src = "Captcha.ashx?query=" + Math.random();
    var txtbx = document.getElementById("<%=txtInput.ClientID%>");
    $(txtbx).focus();
}

function RefreshCaptcha_hi() {
    var img = document.getElementById("img1");
    img.src = "../Captcha/Captcha.ashx?query=" + Math.random();
    var txtbx = document.getElementById("<%=txtInput.ClientID%>");
    $(txtbx).focus();
}

function ShowErrorBox(msg) {
    $('.ErrorMsg').text(msg);
    $('.popup').css("right", "20px");
}


function OpenMenuModal(id, Text) {
    PageMethods.GetMenuDetails(id, OnSuccess);
}


function OnSuccess(response, userContext, methodName) {
    console.log(response);
    $("#Menu_Item").html(response);
    $('#Menu_Item_Modal').modal('show');
}
