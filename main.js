// ⁄‰œ  Õ„Ì· «·’›Õ… »«·ﬂ«„·
window.onload = function() {
    const statusText = document.getElementById('status');
    const infoText = document.getElementById('info');

    // „Õ«ﬂ«… »œ¡ ⁄„·Ì… «·«” €·«·
    setTimeout(() => {
        statusText.innerHTML = "Exploit Loaded!";
        infoText.innerHTML = "Searching for account inventory...";
        
        // Â‰« Ì„ﬂ‰ﬂ ≈÷«›… ﬂÊœ · ‘€Ì· «·‹ Payload «·Œ«’ »‹ PSFree
        // ÊÂÊ «·„·› «·–Ì √—›ﬁ Â „”»ﬁ« (alert.mjs)
    }, 3000);
};

// „—«ﬁ»… ⁄„·Ì… «·ﬂ«‘ (Offline)
if (window.applicationCache) {
    window.applicationCache.addEventListener('updateready', function() {
        window.location.reload();
    });
}