document.addEventListener("DOMContentLoaded", () => {
    // Resume Section - Toggle Active Tabs
    const resumeBtns = document.querySelectorAll('.resume-btn');
    const resumeDetails = document.querySelectorAll('.resume-details');

    resumeBtns.forEach((btn, idx) => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            resumeBtns.forEach(btn => btn.classList.remove('active'));
            btn.classList.add('active'); 

            // Hide all resume details and show the selected one
            resumeDetails.forEach(details => details.classList.remove('active'));      
            resumeDetails[idx].classList.add('active');  
        });
    });

    // Portfolio Section - Ensure Visibility
    const portfolioBoxes = document.querySelectorAll('.portfolio-box');
    portfolioBoxes.forEach(box => box.classList.add('active'));
});
