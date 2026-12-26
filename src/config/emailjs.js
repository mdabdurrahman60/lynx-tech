export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export function getMissingEmailjsConfig() {
  const names = {
    serviceId: 'VITE_EMAILJS_SERVICE_ID',
    templateId: 'VITE_EMAILJS_TEMPLATE_ID',
    publicKey: 'VITE_EMAILJS_PUBLIC_KEY',
  };

  return Object.entries(names)
    .filter(([key]) => !emailjsConfig[key])
    .map(([, name]) => name);
}
