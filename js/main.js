//search
$(".btn_search").click(function () {
    $(".search").fadeIn();
})
$(".search_close").click(function () {
    $(".search").fadeOut();
})

//mgnb
$(".btn_ham").click(function () {
    $(".dim").fadeIn();
    $(".mgnb_wrap").animate({ "right": "0" }, 500);
})
$(".mgnb_close").click(function () {
    $(".dim").fadeOut();
    $(".mgnb_wrap").animate({ "right": "-100%" }, 500);
})


// visual

const visual_list = new Swiper(".visual_list", {
    effect: "fade",
    pagination: {
        el: ".swiper-pagination",
        type: "fraction",
    },
    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },
})

//depth2

$(".gnb>li").hover(function () {
    $(this).find(".depth2").stop().fadeToggle();
});

//about_txt
const about_txt_list = new Swiper(".about_txt_list", {
    effect: "fade",
    fadeEffect: {
        crossFade: true
    },
    autoplay: {
        delay: 3000,
        disableOnInteraction: false,
    }
})

//about_img
const about_img_list = new Swiper(".about_img_list", {
    pagination: {
        el: ".swiper-pagination",
        type: 'bullets',
    },
})

//슬라이드 연결
about_txt_list.controller.control = about_img_list
about_img_list.controller.control = about_txt_list

//prd

const prd_list = new Swiper(".prd_list", {
    centeredSlides: true,
    loop: true,
    slidesPerView: 1,
    breakpoints: {
        1200: {
            slidesPerView: 3,
        },
        750: {
            slidesPerView: 2,
        },

    },
    spaceBetween: 10,
    navigation: {
        nextEl: ".prd-next",
        prevEl: ".prd-prev",
    },
})

//collection

$(".collection ul li").click(function () {
    $(this).addClass("active").siblings().removeClass("active");
})