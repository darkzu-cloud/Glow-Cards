const boxes = document.querySelectorAll('.glow-box');

boxes.forEach((box) => {
    // 1. Mouse Tracking & 3D Parallax Calculation
    box.addEventListener('mousemove', (e) => {
        const rect = box.getBoundingClientRect();
        
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        box.style.setProperty('--mouse-x', `${x}px`);
        box.style.setProperty('--mouse-y', `${y-top}px`);

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const percentX = (x - centerX) / centerX;
        const percentY = (y - centerY) / centerY;

        const maxTilt = 12;
        const rotateX = -(percentY * maxTilt); 
        const rotateY = percentX * maxTilt;

        box.style.setProperty('--rotate-x', `${rotateX}deg`);
        box.style.setProperty('--rotate-y', `${rotateY}deg`);
    });

    // 2. Smooth Reset Sequence on Mouse Leave
    box.addEventListener('mouseleave', () => {
        box.style.transition = 'transform 0.5s ease';
        box.style.setProperty('--rotate-x', '0deg');
        box.style.setProperty('--rotate-y', '0deg');
    });

    box.addEventListener('mouseenter', () => {
        box.style.transition = 'transform 0.1s ease-out, box-shadow 0.3s ease';
    });

    // 3. Dynamic Click Ripple Generator
    box.addEventListener('click', (e) => {
        const rect = box.getBoundingClientRect();
        const contentWindow = box.querySelector('.content');

        // Locate click cursor offsets inside the content box
        const clickX = e.clientX - rect.left;
        const clickY = e.clientY - rect.top;

        // Generate the ripple element
        const ripple = document.createElement('span');
        ripple.classList.add('click-ripple');
        
        // Position the center of the ripple exactly at the click location
        ripple.style.left = `${clickX}px`;
        ripple.style.top = `${clickY}px`;

        // Determine target diameter size dynamically based on layout width metric
        const size = Math.max(rect.width, rect.height);
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;

        // Inject the ripple directly into the masked content window
        contentWindow.appendChild(ripple);

        // Remove the element from the DOM after the animation completes
        ripple.addEventListener('animationend', () => {
            ripple.remove();
        });
    });
});
