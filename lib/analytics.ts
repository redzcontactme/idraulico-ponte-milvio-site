export function trackPhoneClick(source: string) {
  if (typeof window !== 'undefined') {
    console.log('Analytics event: phone_click', { source });
  }
}

export function trackWhatsAppClick(source: string) {
  if (typeof window !== 'undefined') {
    console.log('Analytics event: whatsapp_click', { source });
  }
}

export function trackEmergencyButtonClick() {
  if (typeof window !== 'undefined') {
    console.log('Analytics event: emergency_button_click');
  }
}
