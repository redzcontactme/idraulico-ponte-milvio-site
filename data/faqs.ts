export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: 'generale' | 'emergenza' | 'prezzi' | 'servizi';
}

export const faqs: FAQ[] = [
  {
    id: '1',
    question: 'Qual è il tempo di intervento per un\'emergenza?',
    answer: 'Per le emergenze nella zona di Ponte Milvio e Roma Nord, garantiamo un intervento entro 60 minuti dalla chiamata, 24 ore su 24, 7 giorni su 7. Il tempo può variare leggermente in base al traffico e alla zona specifica.',
    category: 'emergenza',
  },
  {
    id: '2',
    question: 'Quanto costa l\'intervento?',
    answer: 'Il costo dipende dal tipo di intervento. L\'uscita base feriale è di €80, mentre per interventi serali, notturni o festivi il costo aumenta. Forniamo sempre un preventivo trasparente prima di iniziare i lavori, senza sorprese sul conto finale.',
    category: 'prezzi',
  },
  {
    id: '3',
    question: 'Quali zone coprite?',
    answer: 'Operiamo principalmente nella zona di Roma Nord: Ponte Milvio, Vigna Clara, Farnesina, Flaminio, Parioli, Foro Italico, Tor di Quinto, Monte Mario e Balduina. Per altre zone di Roma, contattateci per verificare la disponibilità.',
    category: 'generale',
  },
  {
    id: '4',
    question: 'Fate preventivi gratuiti?',
    answer: 'Sì, i preventivi per lavori programmati sono sempre gratuiti. Per interventi complessi come ristrutturazioni, offriamo anche un sopralluogo gratuito per valutare con precisione i lavori necessari.',
    category: 'prezzi',
  },
  {
    id: '5',
    question: 'Quali metodi di pagamento accettate?',
    answer: 'Accettiamo contanti, carte di credito/debito, bonifico bancario e, per importi rilevanti, pagamenti rateali. Rilasciamo sempre fattura per tutti i nostri interventi.',
    category: 'generale',
  },
  {
    id: '6',
    question: 'Siete assicurati?',
    answer: 'Sì, siamo coperti da assicurazione di responsabilità civile professionale. Tutti i nostri tecnici sono qualificati e abilitati secondo le normative vigenti.',
    category: 'generale',
  },
  {
    id: '7',
    question: 'Cosa include il servizio di emergenza 24h?',
    answer: 'Il servizio emergenza copre tutte le urgenze idrauliche: perdite d\'acqua, allagamenti, scarichi completamente bloccati, rotture tubature, guasti caldaia in inverno. Siamo operativi ogni giorno dell\'anno, festivi compresi.',
    category: 'emergenza',
  },
  {
    id: '8',
    question: 'Rilasciate certificazioni per gli impianti?',
    answer: 'Sì, per tutti gli interventi su impianti idraulici, caldaie e lavori in ambito condominiale rilasciamo le certificazioni necessarie secondo le normative vigenti, complete di schemi e collaudi.',
    category: 'servizi',
  },
  {
    id: '9',
    question: 'Lavorate anche per condomini?',
    answer: 'Certamente. Collaboriamo con diversi amministratori di condominio a Roma Nord per manutenzioni programmate, emergenze e rifacimenti impianti. Offriamo contratti di manutenzione dedicati con condizioni agevolate.',
    category: 'servizi',
  },
  {
    id: '10',
    question: 'Quanto dura la garanzia sui vostri lavori?',
    answer: 'Tutti i nostri interventi sono garantiti: 2 anni sulla manodopera e secondo le specifiche del produttore sui materiali installati. Utilizziamo solo materiali certificati di alta qualità.',
    category: 'servizi',
  },
];
