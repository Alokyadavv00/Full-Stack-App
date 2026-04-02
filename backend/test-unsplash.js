const axios = require('axios');

(async () => {
    try {
        const response = await axios.head('https://images.unsplash.com/photo-tampered', { maxRedirects: 5 });
        console.log("HEAD status:", response.status);
        console.log("HEAD content-type:", response.headers['content-type']);
    } catch (e) {
        console.log("HEAD error:", e.message);
    }
    try {
        const response = await axios.get('https://images.unsplash.com/photo-tampered', { maxRedirects: 5 });
        console.log("GET status:", response.status);
        console.log("GET content-type:", response.headers['content-type']);
    } catch (e) {
        console.log("GET error:", e.message);
    }
})();
