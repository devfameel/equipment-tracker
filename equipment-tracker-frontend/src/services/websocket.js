import { Client } from "@stomp/stompjs";

export function connectEquipmentSocket(onMessage) {
    const client = new Client({
        brokerURL: "ws://localhost:8080/ws",
        reconnectDelay: 5000,

        onConnect: () => {
            console.log("Equipment WebSocket connected");

            client.subscribe("/topic/equipment-updates", (message) => {
                onMessage(JSON.parse(message.body));
            });
        },

        onStompError: (frame) => {
            console.error("Equipment STOMP error:", frame.headers.message);
        },

        onWebSocketError: (error) => {
            console.error("Equipment WebSocket error:", error);
        }
    });

    client.activate();

    return () => client.deactivate();
}

export function connectEquipmentTypeSocket(onMessage) {
    const client = new Client({
        brokerURL: "ws://localhost:8080/ws",
        reconnectDelay: 5000,

        onConnect: () => {
            console.log("Equipment Type WebSocket connected");

            client.subscribe("/topic/equipment-type-updates", (message) => {
                onMessage(JSON.parse(message.body));
            });
        },

        onStompError: (frame) => {
            console.error("Equipment Type STOMP error:", frame.headers.message);
        },

        onWebSocketError: (error) => {
            console.error("Equipment Type WebSocket error:", error);
        }
    });

    client.activate();

    return () => client.deactivate();
}