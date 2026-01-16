document.addEventListener('DOMContentLoaded', function () {
    // Select all "READ MORE" buttons
    const readMoreButtons = document.querySelectorAll('.read-more-btn');

    readMoreButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Find the extra content: it's the element just before the button
            const extraContent = this.previousElementSibling;

            if (extraContent && extraContent.classList.contains('extra-content')) {
                if (extraContent.style.display === 'block') {
                    // Hide content
                    extraContent.style.display = 'none';
                    this.textContent = 'READ MORE';
                } else {
                    // Show content
                    extraContent.style.display = 'block';
                    this.textContent = 'READ LESS';
                }
            }
        });
    });
});