import { Client } from "@stomp/stompjs";

function createClient(destination, onMessage, logName) {
    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";

    const client = new Client({
        brokerURL: `${protocol}//${window.location.host}/ws`,
        reconnectDelay: 5000,

        onConnect: () => {
            console.log(`${logName} WebSocket connected`);

            client.subscribe(destination, (message) => {
                onMessage(JSON.parse(message.body));
            });
        },

        onStompError: (frame) => {
            console.error(`${logName} STOMP error:`, frame.headers.message);
        },

        onWebSocketError: (error) => {
            console.error(`${logName} WebSocket error:`, error);
        }
    });

    client.activate();

    return () => client.deactivate();
}

export function connectEquipmentSocket(onMessage) {
    return createClient(
        "/topic/equipment-updates",
        onMessage,
        "Equipment"
    );
}

export function connectEquipmentTypeSocket(onMessage) {
    return createClient(
        "/topic/equipment-type-updates",
        onMessage,
        "Equipment Type"
    );
}