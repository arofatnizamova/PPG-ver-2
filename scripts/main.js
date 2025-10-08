$(document).ready(function () {
    //sidebar on main page initialization
    $(".menu").metisMenu();
    $('.slick-slider').each(function () {
        let slider = $(this);
        let options = {
            prevArrow: slider.parent().find('.slider-prev'),
            nextArrow: slider.parent().find('.slider-next'),
            infinite: true,
            autoPlay: true,
        }
        let extraOptions = {}
        if (slider.hasClass('watch-later')) {
            extraOptions = {
                slidesToShow: 4,
                slidesToScroll: 1,
                centerMode: false,
                arrows: true,
                autoPlay: true,
                responsive: [
                    {
                        breakpoint: 1200,
                        settings: {
                            slidesToShow: 3.5,
                            slidesToScroll: 1,
                            dots: true,
                        }
                    },
                    {
                        breakpoint: 992,
                        settings: {
                            slidesToShow: 2.1,
                            slidesToScroll: 1,
                            dots: true,
                        }
                    },
                    {
                        breakpoint: 576,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                            dots: true,
                        }
                    },
                ]
            }
        } else if (slider.hasClass('cards')) {
            extraOptions = {
                slidesToShow: 3,
                slidesToScroll: 1,
                centerMode: false,
                arrows: true,
                autoPlay: true,
                adaptiveHeight: true,
                responsive: [
                    {
                        breakpoint: 1200,
                        settings: {
                            slidesToShow: 2.5,
                            slidesToScroll: 1,
                            dots: true,
                        }
                    },
                    {
                        breakpoint: 992,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1,
                            dots: true,
                            arrows: false,
                            adaptiveHeight: true,
                        }
                    }, {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                            dots: true,
                            adaptiveHeight: true,
                        }
                    },
                    {
                        breakpoint: 576,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                            dots: true,
                            adaptiveHeight: true,
                        }
                    },
                ]
            }
        } else if (slider.hasClass('team')) {
            extraOptions = {
                slidesToShow: 4,
                slidesToScroll: 1,
                centerMode: false,
                arrows: true,
                autoPlay: true,
                adaptiveHeight: true,
                responsive: [
                    {
                        breakpoint: 1200,
                        settings: {
                            slidesToShow: 2.5,
                            slidesToScroll: 1,
                            dots: true,
                        }
                    },
                    {
                        breakpoint: 992,
                        settings: {
                            slidesToShow: 2,
                            slidesToScroll: 1,
                            dots: true,
                            arrows: false,
                            adaptiveHeight: true,
                        }
                    }, {
                        breakpoint: 768,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                            dots: true,
                            adaptiveHeight: true,
                        }
                    },
                    {
                        breakpoint: 576,
                        settings: {
                            slidesToShow: 1,
                            slidesToScroll: 1,
                            dots: true,
                            adaptiveHeight: true,
                        }
                    },
                ]
            }
        }
        slider.slick($.extend({}, extraOptions, options));
    })
    let currentActiveBgId = 0;

    // Обработчики кликов на карточки
    $('.card-frame').on('click', function (e) {
        e.preventDefault();

        const newBgId = $(this).data('bg-id');
        if (newBgId === currentActiveBgId) return;

        // Смена фона
        $('.frame-bg.active').removeClass('active');
        $(`.frame-bg[data-bg-id="${newBgId}"]`).addClass('active');

        // Смена заголовка
        $('.frame-title.active').removeClass('active');
        $(`.frame-title[data-title-id="${newBgId}"]`).addClass('active');

        // Обновление состояния карточек
        $('.card-frame').removeClass('active');
        $(`.card-frame[data-bg-id="${newBgId}"]`).addClass('active');

        currentActiveBgId = newBgId;
    });

    // Инициализация
    $(`.card-frame[data-bg-id="${currentActiveBgId}"]`).addClass('active');

})