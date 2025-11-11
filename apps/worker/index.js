// Minimal worker that would process messages from Service Bus.
require('dotenv').config();
const { ServiceBusClient } = require("@azure/service-bus");

async function main() {
  const connStr = process.env.SERVICE_BUS_CONNECTION;
  const queueName = process.env.SERVICE_BUS_QUEUE || "codiebyheart-queue";
  if (!connStr) {
    console.log("SERVICE_BUS_CONNECTION not set. Exiting (stub).");
    process.exit(0);
  }
  const sbClient = new ServiceBusClient(connStr);
  const receiver = sbClient.createReceiver(queueName);
  console.log("Worker started. Listening for messages...");
  const subscription = receiver.subscribe({
    processMessage: async (message) => {
      console.log("Received message:", message.body);
      // TODO: add job processing logic
    },
    processError: async (err) => {
      console.error("Error processing message:", err);
    }
  });
  // keep process alive
}

main().catch(console.error);
