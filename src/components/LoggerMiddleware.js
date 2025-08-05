export const logEvent = (eventName, data) => {
  const timestamp = new Date().toISOString();
  const log = { timestamp, eventName, ...data };
  localStorage.setItem(`log-${timestamp}`, JSON.stringify(log));
};
