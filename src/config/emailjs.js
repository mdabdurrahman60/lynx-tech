export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID,
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  requestTemplateId: import.meta.env.VITE_EMAILJS_REQUEST_TEMPLATE_ID,
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
};

export function getMissingEmailjsConfig(template = 'contact') {
  const names = {
    serviceId: 'VITE_EMAILJS_SERVICE_ID',
    templateId: template === 'request'
      ? 'VITE_EMAILJS_REQUEST_TEMPLATE_ID'
      : 'VITE_EMAILJS_TEMPLATE_ID',
    publicKey: 'VITE_EMAILJS_PUBLIC_KEY',
  };

  return Object.entries(names)
    .filter(([key]) => {
      if (key === 'templateId') {
        return template === 'request'
          ? !emailjsConfig.requestTemplateId
          : !emailjsConfig.templateId;
      }
      return !emailjsConfig[key];
    })
    .map(([, name]) => name);
}
