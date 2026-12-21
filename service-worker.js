// जब पुश नोटिफिकेशन प्राप्त होता है
self.addEventListener('push', function(event) {
    // नोटिफिकेशन के ऑप्शन्स (टाइटल, बॉडी, आइकन)
    const options = {
        body: event.data ? event.data.text() : 'You have a new reminder!', // यदि डेटा नहीं है तो डिफॉल्ट मैसेज
        icon: 'icons/notification-icon.png', // नोटिफिकेशन का आइकन
        badge: 'icons/notification-badge.png' // बैज आइकन
    };

    // नोटिफिकेशन को दिखाएं
    event.waitUntil(
        self.registration.showNotification('Health Reminder', options)
    );
});



        