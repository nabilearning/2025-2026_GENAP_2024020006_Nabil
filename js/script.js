$(document).ready(function() {
    // Mobile Menu Toggle
    $('.mobile-menu-btn').on('click', function() {
        $('.mobile-nav-panel').slideToggle('fast').toggleClass('open');
    });

    // Gallery Filter
    $('.gallery-filter-btn').on('click', function() {
        $('.gallery-filter-btn').removeClass('active').addClass('btn-outline-dark').removeClass('btn-secondary');
        $(this).addClass('active btn-secondary').removeClass('btn-outline-dark');
        
        var filterValue = $(this).attr('data-filter');
        
        if (filterValue === 'all') {
            $('.gallery-item').show();
        } else {
            $('.gallery-item').hide();
            $('.gallery-item[data-category="' + filterValue + '"]').show();
        }
    });

    // Simulated Form Submission (Contact & Admission)
    $('form.simulated-form').on('submit', function(e) {
        e.preventDefault();
        alert('Simulasi: Formulir berhasil dikirim!');
        $(this)[0].reset();
    });

    // Gallery Modal Logic
    $('.gallery-item').on('click', function() {
        var imgSrc = $(this).find('img').attr('src');
        $('#modal-image').attr('src', imgSrc);
        $('#image-modal').fadeIn('fast').css('display', 'flex');
        $('body').css('overflow', 'hidden');
    });

    $('.close-modal').on('click', function(e) {
        if(e.target === this || $(e.target).closest('button').length) {
            $('#image-modal').fadeOut('fast');
            $('body').css('overflow', '');
        }
    });

    $(document).on('keydown', function(e) {
        if (e.key === "Escape" && $('#image-modal').is(':visible')) {
            $('#image-modal').fadeOut('fast');
            $('body').css('overflow', '');
        }
    });
});
