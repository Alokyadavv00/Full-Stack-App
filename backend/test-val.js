const { validateContent } = require('./validators/contentValidator');

(async () => {
    const res1 = await validateContent({
        heading: 'Test',
        paragraph: '<p>Test</p>',
        backgroundImage: 'https://images.unsplash.com/photo-1506744038136-aaaaaa46273834b3fb', // tampered unsplash URL
        textColor: '#FFFFFF'
    });
    console.log("Tampered Unsplash URL:", res1);
    
    const res2 = await validateContent({
        heading: 'Test',
        paragraph: '<p>Test</p>',
        backgroundImage: 'https://thisdoesnotexist.example.com/image.jpg', // broken domain
        textColor: '#FFFFFF'
    });
    console.log("Broken domain:", res2);

})();
