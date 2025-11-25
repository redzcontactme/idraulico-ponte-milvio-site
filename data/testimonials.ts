export interface Testimonial {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Marco R.',
    location: 'Ponte Milvio',
    rating: 5,
    text: 'Perdita improvvisa nel weekend, sono arrivati in meno di un\'ora. Lavoro perfetto e prezzo onesto. Professionali e cordiali, li consiglio vivamente!',
    date: '2025-01-15',
  },
  {
    id: '2',
    name: 'Laura S.',
    location: 'Vigna Clara',
    rating: 5,
    text: 'Ho chiamato per uno scarico intasato. Intervento rapido e risolutivo. Finalmente un idraulico serio e affidabile a Roma Nord!',
    date: '2025-01-10',
  },
  {
    id: '3',
    name: 'Alessandro B.',
    location: 'Farnesina',
    rating: 5,
    text: 'Ottima esperienza. Preventivo chiaro prima di iniziare il lavoro, nessuna sorpresa sul conto finale. Tornerò sicuramente per altri lavori.',
    date: '2025-01-05',
  },
  {
    id: '4',
    name: 'Amministratore Condominio',
    location: 'Flaminio',
    rating: 5,
    text: 'Collaboriamo da anni per la manutenzione del nostro condominio. Sempre puntuali, competenti e con prezzi corretti. Un punto di riferimento per noi.',
    date: '2024-12-20',
  },
  {
    id: '5',
    name: 'Giulia M.',
    location: 'Parioli',
    rating: 5,
    text: 'Hanno rifatto completamente l\'impianto del bagno durante la ristrutturazione. Lavoro impeccabile, consigli preziosi e grande professionalità.',
    date: '2024-12-15',
  },
];
