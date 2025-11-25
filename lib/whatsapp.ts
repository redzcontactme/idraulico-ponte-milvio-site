import { siteConfig, emergencyMessage } from './config';

export function getWhatsAppLink(message?: string): string {
  const text = encodeURIComponent(message || emergencyMessage);
  return `https://wa.me/${siteConfig.whatsapp}?text=${text}`;
}

export function getWhatsAppServiceLink(serviceName: string): string {
  const message = `Ciao, vorrei informazioni sul servizio: ${serviceName}`;
  return getWhatsAppLink(message);
}
