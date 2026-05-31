const navHTML = `
<nav class="nav-bar">
    <div class="nav-container">
        <a href="index.html" class="nav-link">Home</a>
        <a href="dev_log.html" class="nav-link">Dev Log</a>
        <a href="results.html" class="nav-link">Sample Results</a>
        <a href="https://swingpro-ai-206752517500.us-west2.run.app/" class="nav-link external" target="_blank">Start Analysis</a>
    </div>
</nav>
`;

document.addEventListener('DOMContentLoaded', function() {
    // Insert nav after header
    const header = document.querySelector('header');
    if (header) {
        header.insertAdjacentHTML('afterend', navHTML);
    }

    // Set active link based on current page
    const href = window.location.href;
    if (href.includes('index.html') || href.endsWith('/') || href.endsWith('golfswingai')) {
        document.querySelector('.nav-link[href*="index.html"]').classList.add('active');
    } else if (href.includes('dev_log.html')) {
        document.querySelector('.nav-link[href*="dev_log.html"]').classList.add('active');
    } else if (href.includes('results.html')) {
        document.querySelector('.nav-link[href*="results.html"]').classList.add('active');
    }
});