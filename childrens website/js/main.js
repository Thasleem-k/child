const themeBtn = document.getElementById('theme-toggle');

themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    
    if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        themeBtn.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeBtn.innerHTML = '<i class="fas fa-sun"></i>';
    }
});
const rtlBtn = document.getElementById('rtl-toggle');

rtlBtn.addEventListener('click', () => {
    const html = document.documentElement;
    
    // Check current direction and flip it
    if (html.getAttribute('dir') === 'rtl') {
        html.setAttribute('dir', 'ltr');
    } else {
        html.setAttribute('dir', 'rtl');
    }
});