export interface Job {
  id: string;
  title: string;
  category: 'residenziale' | 'condominio' | 'commerciale';
  location: string;
  description: string;
  problem: string;
  solution: string;
  duration: string;
  images: string[];
}

export const jobs: Job[] = [
  {
    id: '1',
    title: 'Riparazione Perdita Tubatura Bagno',
    category: 'residenziale',
    location: 'Ponte Milvio',
    description: 'Intervento urgente per perdita d\'acqua importante proveniente dalla tubatura del bagno principale.',
    problem: 'Perdita d\'acqua dal soffitto del piano inferiore causata da tubatura corrosa dietro il rivestimento.',
    solution: 'Individuazione precisa della perdita, apertura mirata del rivestimento, sostituzione del tratto danneggiato e ripristino completo.',
    duration: '4 ore',
    images: ['/images/placeholder-job-1.jpg'],
  },
  {
    id: '2',
    title: 'Sblocco Colonna Scarico Condominiale',
    category: 'condominio',
    location: 'Vigna Clara',
    description: 'Disostruzione completa della colonna di scarico condominiale con intervento programmato.',
    problem: 'Scarichi lenti in tutti gli appartamenti dovuti a ostruzione nella colonna principale.',
    solution: 'Videoispezione della colonna, individuazione del punto critico, disostruzione meccanica e pulizia completa dell\'impianto.',
    duration: '1 giornata',
    images: ['/images/placeholder-job-2.jpg'],
  },
  {
    id: '3',
    title: 'Rifacimento Completo Bagno',
    category: 'residenziale',
    location: 'Flaminio',
    description: 'Ristrutturazione completa con nuovo impianto idraulico, sanitari e rubinetteria di design.',
    problem: 'Impianto obsoleto e non a norma, necessità di completa modernizzazione.',
    solution: 'Progettazione nuovo impianto, posa tubazioni, installazione sanitari sospesi, rubinetteria termostatica e box doccia su misura.',
    duration: '2 settimane',
    images: ['/images/placeholder-job-3.jpg'],
  },
  {
    id: '4',
    title: 'Installazione Autoclave Condominio',
    category: 'condominio',
    location: 'Parioli',
    description: 'Installazione nuovo sistema autoclave per garantire pressione adeguata ai piani alti.',
    problem: 'Pressione insufficiente dell\'acqua nei piani superiori del condominio.',
    solution: 'Dimensionamento e installazione nuovo gruppo autoclave con quadro elettrico e sistema di controllo automatico.',
    duration: '3 giorni',
    images: ['/images/placeholder-job-4.jpg'],
  },
  {
    id: '5',
    title: 'Emergenza Allagamento Locale Commerciale',
    category: 'commerciale',
    location: 'Farnesina',
    description: 'Intervento notturno per rottura tubatura in ristorante con allagamento cucina.',
    problem: 'Rottura improvvisa tubatura principale con allagamento locale e blocco attività.',
    solution: 'Intervento immediato in notturna, chiusura acqua, asciugatura, sostituzione tubatura e ripristino servizio in tempo per l\'apertura.',
    duration: '6 ore (notturno)',
    images: ['/images/placeholder-job-5.jpg'],
  },
  {
    id: '6',
    title: 'Sostituzione Caldaia e Termosifoni',
    category: 'residenziale',
    location: 'Tor di Quinto',
    description: 'Sostituzione caldaia obsoleta con nuovo modello a condensazione ad alta efficienza.',
    problem: 'Caldaia vecchia con consumi elevati e frequenti guasti.',
    solution: 'Installazione caldaia a condensazione, rabbocco impianto termico, pulizia termosifoni e messa in funzione con collaudo.',
    duration: '1 giornata',
    images: ['/images/placeholder-job-6.jpg'],
  },
];
