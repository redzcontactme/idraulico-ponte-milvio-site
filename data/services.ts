import { Droplets, WrenchIcon, Flame, HomeIcon, BuildingIcon, Zap } from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: any;
  features: string[];
  emergency: boolean;
}

export const services: Service[] = [
  {
    id: 'perdite',
    title: 'Pronto Intervento Perdite',
    description: 'Riparazione immediata di perdite d\'acqua, rotture tubazioni e guarnizioni. Intervento rapido per limitare i danni.',
    icon: Droplets,
    features: [
      'Ricerca perdite con strumenti professionali',
      'Riparazione tubature',
      'Sostituzione guarnizioni',
      'Intervento su contatori e saracinesche',
    ],
    emergency: true,
  },
  {
    id: 'scarichi',
    title: 'Sblocco Scarichi e WC',
    description: 'Disostruzione rapida di scarichi, lavandini, WC e colonne condominiali con attrezzature professionali.',
    icon: WrenchIcon,
    features: [
      'Sblocco WC intasati',
      'Disostruzione lavandini e docce',
      'Pulizia colonne scarico',
      'Videoispezione scarichi',
    ],
    emergency: true,
  },
  {
    id: 'caldaie',
    title: 'Caldaie e Scaldabagni',
    description: 'Installazione, manutenzione e riparazione caldaie a gas e scaldabagni elettrici.',
    icon: Flame,
    features: [
      'Installazione caldaie nuove',
      'Manutenzione ordinaria',
      'Riparazione guasti',
      'Sostituzione scaldabagni',
    ],
    emergency: false,
  },
  {
    id: 'rubinetteria',
    title: 'Rubinetteria e Sanitari',
    description: 'Installazione e sostituzione rubinetti, miscelatori, lavabi, WC e box doccia.',
    icon: HomeIcon,
    features: [
      'Sostituzione rubinetti cucina e bagno',
      'Installazione miscelatori termostatici',
      'Montaggio sanitari',
      'Riparazione cassette WC',
    ],
    emergency: false,
  },
  {
    id: 'condomini',
    title: 'Interventi Condominiali',
    description: 'Servizi specializzati per condomini e amministratori: colonne, autoclave, impianti centralizzati.',
    icon: BuildingIcon,
    features: [
      'Manutenzione autoclave',
      'Riparazione colonne montanti',
      'Gestione emergenze condominiali',
      'Contratti manutenzione programmata',
    ],
    emergency: true,
  },
  {
    id: 'ristrutturazioni',
    title: 'Impianti per Ristrutturazioni',
    description: 'Progettazione e realizzazione di impianti idraulici completi per ristrutturazioni e nuove costruzioni.',
    icon: Zap,
    features: [
      'Progettazione impianti',
      'Rifacimento bagni completi',
      'Impianti a norma',
      'Certificazioni e collaudi',
    ],
    emergency: false,
  },
];
