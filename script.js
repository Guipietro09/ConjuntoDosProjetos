const links = document.querySelectorAll('.nav-pill .nav-link');

links.forEach(function (link) {
    link.addEventListener('click', function () {
        links.forEach(function (item) {
            item.classList.remove('active');
        });
        link.classList.add('active');
    });
});
