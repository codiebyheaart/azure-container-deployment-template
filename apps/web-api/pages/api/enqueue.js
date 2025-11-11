// Minimal example API route that would enqueue to Service Bus.
export default async function handler(req, res) {
  // In production, use environment variable SERVICE_BUS_CONNECTION and queue name.
  // This is a stub showing where to call @azure/service-bus.
  res.status(200).json({ message: "Enqueue endpoint stub — set SERVICE_BUS_CONNECTION to enable." });
}
