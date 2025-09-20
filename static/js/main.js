document.querySelectorAll('.dropdown-submenu > .dropdown-toggle, .dropdown-submenu > a.dropdown-toggle')
  .forEach((trigger) => {
    trigger.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      const submenu = this.nextElementSibling;
      this.closest('.dropdown-menu')
        .querySelectorAll('.dropdown-menu.show')
        .forEach(m => { if (m !== submenu) m.classList.remove('show'); });
      submenu.classList.toggle('show');
    });
  });
document.querySelectorAll('.nav-item.dropdown').forEach(drop => {
  drop.addEventListener('hide.bs.dropdown', function () {
    this.querySelectorAll('.dropdown-menu.show').forEach(m => m.classList.remove('show'));
  });
});
