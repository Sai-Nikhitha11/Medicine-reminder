
self.addEventListener("push", function(event) {
    let data = {
        title: "MediCare360 Medicine Reminder",
        body: "It's time to take your medicine!"
    };

    if (event.data) {
        try {
            data = {
                ...data,
                ...event.data.json()
            };
        } catch (error) {
            data.body = event.data.text();
        }
    }

    event.waitUntil(
        self.registration.showNotification(data.title, {
            body: data.body,
            icon: "./icon-192.png",
            badge: "./icon-192.png",
            vibrate: [200, 100, 200],
            tag: "medicine-reminder",
            data: {
                url: "./index.html"
            }
        })
    );
});

self.addEventListener("notificationclick", function(event) {
    event.notification.close();

    event.waitUntil(
        clients.openWindow("./index.html")
    );
});
