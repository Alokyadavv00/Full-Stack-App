const axios = require('axios');

(async () => {
    try {
        const response = await axios.head('https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Image_created_with_a_mobile_phone.png/500px-Image_created_with_a_mobile_phone.png');
        console.log("HEAD status:", response.status);
    } catch (e) {
        console.log("HEAD error:", e.response ? e.response.status : e.message);
    }
})();
