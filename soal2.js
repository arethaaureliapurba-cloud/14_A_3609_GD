const pubsub = (function () {
    const topics = {};
    let uid = 0;

    return {
        subscribe(topic, func) {
            const token = ++uid;

            if (!topics[topic]) {
                topics[topic] = [];
            }

            topics[topic].push({
                token: token,
                func: func
            });

            return token;
        },

        unsubscribe(token) {
            let ditemukan = false;

            for (const topic in topics) {
                const jumlahAwal = topics[topic].length;

                topics[topic] = topics[topic].filter(
                    subscriber => subscriber.token !== token
                );

                if (topics[topic].length < jumlahAwal) {
                    ditemukan = true;
                }
            }

            return ditemukan;
        },

        publish(topic, data) {
            if (!topics[topic]) {
                return 0;
            }

            topics[topic].forEach(subscriber => {
                subscriber.func(topic, data);
            });

            return topics[topic].length;
        }
    };
})();

// Kode pengujian
const Ani = pubsub.subscribe("olahraga", (t, d) =>
    console.log(`Ani menerima [${t}]: ${d}`)
);

const Budi = pubsub.subscribe("olahraga", (t, d) =>
    console.log(`Budi menerima [${t}]: ${d}`)
);

const Citra = pubsub.subscribe("teknologi", (t, d) =>
    console.log(`Citra menerima [${t}]: ${d}`)
);

console.log("Terkirim ke:",
    pubsub.publish("olahraga", "Indonesia menang 2-0"));

console.log("Terkirim ke:",
    pubsub.publish("teknologi", "Rilis Node.js terbaru"));

console.log("Unsubscribe Budi:",
    pubsub.unsubscribe(Budi));

console.log("Terkirim ke:",
    pubsub.publish("olahraga", "Final digelar besok"));

console.log("Terkirim ke:",
    pubsub.publish("kuliner", "Resep baru"));

console.log("Unsubscribe Budi lagi:",
    pubsub.unsubscribe(Budi));
