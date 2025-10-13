// @ts-nocheck
import mqtt from "mqtt";

// Create the real MQTT client only in the browser environment.
// On the server (Node) export a safe noop stub to avoid "document is not defined"
// errors during Next.js server-side rendering / build.
let mqttClient;

if (typeof window !== "undefined") {
  class Client {
    client;

    constructor(url, options) {
      this.client = mqtt.connect(url, {
        ...options,
        clean: true,
        connectTimeout: 4000,
      });

      this.client.on("message", (topic, payload) => {
        // Only dispatch events in the browser where `document` exists
        try {
          document.dispatchEvent(
            new CustomEvent("client.message", {
              detail: {
                topic: topic,
                payload: JSON.parse(payload),
              },
            })
          );
        } catch (e) {
          console.warn("Failed to dispatch client.message event", e);
        }
      });

      this.client.on("connect", () => {
        console.log("🟢 Connected to MQTT Server");
        try {
          document.dispatchEvent(new Event("client.connected"));
        } catch (e) {
          // ignore
        }
      });

      this.client.on("reconnect", () =>
        console.log("🟡 Reconnecting to MQTT Server..")
      );

      this.client.on("close", () =>
        console.log("🔴 Disconnected from MQTT Server")
      );

      this.client.on("error", (err) => {
        console.error("MQTT Error:", err);
      });
    }

    subscribe(topic) {
      this.client.subscribe(topic, { qos: 0 }, (error) => {
        if (error) {
          console.error(`❌ Failed to subscribe to '${topic}':`, error);
          return;
        }
        console.log(`✔️ Subscribed   : '${topic}'`);
      });
    }

    unsubscribe(topic) {
      this.client.unsubscribe(topic, (error) => {
        if (error) {
          console.error(`❌ Failed to unsubscribe from '${topic}':`, error);
          return;
        }
        console.log(`➖ Unsubscribed : '${topic}'`);
      });
    }

    publish(topic, payload) {
      this.client.publish(topic, JSON.stringify(payload));
    }
  }

  mqttClient = new Client("wss://mqtt.lunka.io/mqtt");
} else {
  // Server-side stub: safe no-op implementation to avoid runtime errors
  class NoopClient {
    subscribe(topic) {
      // no-op on server
      console.debug(`mqtt.subscribe called on server for topic: ${topic}`);
    }
    unsubscribe(topic) {
      console.debug(`mqtt.unsubscribe called on server for topic: ${topic}`);
    }
    publish(topic, payload) {
      console.debug(`mqtt.publish called on server for topic: ${topic}`);
    }
  }

  mqttClient = new NoopClient();
}

export { mqttClient };
