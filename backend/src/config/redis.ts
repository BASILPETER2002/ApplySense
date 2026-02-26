// In a production application, export a real Redis connection here for BullMQ
// For local Windows development without Docker, we mock this initialization

export const initRedisMock = () => {
  console.log('Skipping real Redis connection for local development. Using in-memory job queues.');
};
