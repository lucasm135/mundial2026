// ─── data.js ─────────────────────────────────────────────────────────────────
// Datos estáticos del torneo. No cambian en runtime.
// ─────────────────────────────────────────────────────────────────────────────

// Emojis de banderas por nombre oficial
const FL = {
  'Mexico':'🇲🇽','South Africa':'🇿🇦','South Korea':'🇰🇷','Canada':'🇨🇦','Qatar':'🇶🇦',
  'Switzerland':'🇨🇭','Brazil':'🇧🇷','Morocco':'🇲🇦','Haiti':'🇭🇹','Scotland':'🏴󠁧󠁢󠁳󠁣󠁴󠁿',
  'USA':'🇺🇸','Paraguay':'🇵🇾','Australia':'🇦🇺','Germany':'🇩🇪','Curaçao':'🇨🇼',
  'Ivory Coast':'🇨🇮','Ecuador':'🇪🇨','Netherlands':'🇳🇱','Japan':'🇯🇵','Tunisia':'🇹🇳',
  'Belgium':'🇧🇪','Egypt':'🇪🇬','Iran':'🇮🇷','New Zealand':'🇳🇿','Spain':'🇪🇸',
  'Cape Verde':'🇨🇻','Saudi Arabia':'🇸🇦','Uruguay':'🇺🇾','France':'🇫🇷','Senegal':'🇸🇳',
  'Norway':'🇳🇴','Argentina':'🇦🇷','Algeria':'🇩🇿','Austria':'🇦🇹','Jordan':'🇯🇴',
  'Portugal':'🇵🇹','Uzbekistan':'🇺🇿','Colombia':'🇨🇴','England':'🏴󠁧󠁢󠁥󠁮󠁧󠁿','Croatia':'🇭🇷',
  'Ghana':'🇬🇭','Panama':'🇵🇦'
};

// Nombres en español
const NES = {
  'Brazil':'Brasil','Germany':'Alemania','France':'Francia','Spain':'España',
  'England':'Inglaterra','Netherlands':'P. Bajos','Belgium':'Bélgica','Argentina':'Argentina',
  'Uruguay':'Uruguay','Colombia':'Colombia','Ecuador':'Ecuador','Mexico':'México',
  'USA':'EE.UU.','Canada':'Canadá','Switzerland':'Suiza','Croatia':'Croacia',
  'Japan':'Japón','South Korea':'Corea del Sur','Morocco':'Marruecos','Senegal':'Senegal',
  'Ghana':'Ghana','Tunisia':'Túnez','South Africa':'Sudáfrica','Ivory Coast':'C. Marfil',
  'Egypt':'Egipto','Algeria':'Argelia','Saudi Arabia':'Ar. Saudita','Iran':'Irán',
  'Australia':'Australia','New Zealand':'N. Zelanda','Scotland':'Escocia','Norway':'Noruega',
  'Austria':'Austria','Paraguay':'Paraguay','Cape Verde':'Cabo Verde','Qatar':'Catar',
  'Jordan':'Jordania','Uzbekistan':'Uzbekistán','Curaçao':'Curazao','Panama':'Panamá',
  'Haiti':'Haití',
  'UEFA Path A winner':'Rep.UEFA-A','UEFA Path B winner':'Rep.UEFA-B',
  'UEFA Path C winner':'Rep.UEFA-C','UEFA Path D winner':'Rep.UEFA-D',
  'IC Path 1 winner':'Interconf.1','IC Path 2 winner':'Interconf.2'
};

// Helpers
function fl(n)  { return FL[n]  || '🏳'; }
function nes(n) { return NES[n] || n;    }

// Grupos del torneo
const GRP = {
  'A': ['Mexico','South Africa','South Korea','UEFA Path D winner'],
  'B': ['Canada','Qatar','Switzerland','UEFA Path A winner'],
  'C': ['Brazil','Morocco','Haiti','Scotland'],
  'D': ['USA','Paraguay','Australia','UEFA Path C winner'],
  'E': ['Germany','Curaçao','Ivory Coast','Ecuador'],
  'F': ['Netherlands','Japan','UEFA Path B winner','Tunisia'],
  'G': ['Belgium','Egypt','Iran','New Zealand'],
  'H': ['Spain','Cape Verde','Saudi Arabia','Uruguay'],
  'I': ['France','Senegal','IC Path 2 winner','Norway'],
  'J': ['Argentina','Algeria','Austria','Jordan'],
  'K': ['Portugal','IC Path 1 winner','Uzbekistan','Colombia'],
  'L': ['England','Croatia','Ghana','Panama']
};

// Sedes oficiales
const VENUES = {
  'MetLife Stadium':        { city:'East Rutherford, NJ', country:'🇺🇸', cap:'82,500', lat:40.8135,  lng:-74.0745,  matches:['Final','SF'] },
  'AT&T Stadium':           { city:'Arlington, TX',        country:'🇺🇸', cap:'80,000', lat:32.7480,  lng:-97.0929,  matches:['QF'] },
  'SoFi Stadium':           { city:'Inglewood, CA',        country:'🇺🇸', cap:'70,240', lat:33.9535,  lng:-118.3392, matches:['SF','QF'] },
  "Levi's Stadium":         { city:'Santa Clara, CA',      country:'🇺🇸', cap:'68,500', lat:37.4033,  lng:-121.9694, matches:['Grupos'] },
  'Hard Rock Stadium':      { city:'Miami Gardens, FL',    country:'🇺🇸', cap:'65,326', lat:25.9580,  lng:-80.2389,  matches:['QF'] },
  'Arrowhead Stadium':      { city:'Kansas City, MO',      country:'🇺🇸', cap:'76,416', lat:39.0489,  lng:-94.4839,  matches:['Grupos'] },
  'Lincoln Financial Field':{ city:'Philadelphia, PA',     country:'🇺🇸', cap:'69,796', lat:39.9007,  lng:-75.1674,  matches:['Grupos'] },
  'Seattle…Seahawks':       { city:'Seattle, WA',          country:'🇺🇸', cap:'72,000', lat:47.5952,  lng:-122.3316, matches:['Grupos'] },
  'Rose Bowl':              { city:'Pasadena, CA',         country:'🇺🇸', cap:'88,565', lat:34.1614,  lng:-118.1676, matches:['R32'] },
  'BC Place':               { city:'Vancouver, BC',        country:'🇨🇦', cap:'54,500', lat:49.2768,  lng:-123.1117, matches:['Grupos'] },
  'BMO Field':              { city:'Toronto, ON',          country:'🇨🇦', cap:'45,000', lat:43.6333,  lng:-79.4167,  matches:['Grupos'] },
  'Estadio Azteca':         { city:'Ciudad de México',     country:'🇲🇽', cap:'87,000', lat:19.3029,  lng:-99.1505,  matches:['Grupos','Inauguración'] },
  'Estadio BBVA':           { city:'Guadalupe, NL',        country:'🇲🇽', cap:'53,500', lat:25.6694,  lng:-100.2488, matches:['Grupos'] },
  'Estadio Akron':          { city:'Zapopan, JAL',         country:'🇲🇽', cap:'46,232', lat:20.6891,  lng:-103.4693, matches:['Grupos'] },
  'NRG Stadium':            { city:'Houston, TX',          country:'🇺🇸', cap:'72,220', lat:29.6847,  lng:-95.4107,  matches:['R32','QF'] },
  'Gillette Stadium':       { city:'Foxborough, MA',       country:'🇺🇸', cap:'65,878', lat:42.0909,  lng:-71.2643,  matches:['Grupos'] },
};

// Colores de avatares de jugadores
const ABG = ['#B5D4F4','#9FE1CB','#F5C4B3','#F4C0D1','#C0DD97','#FAC775'];
const ATX = ['#0C447C','#085041','#993C1D','#993356','#3B6D11','#854F0B'];

// Labels de fases
const PLBL = {
  r32: 'Round of 32', r16: 'Octavos de Final',
  qf:  'Cuartos de Final', sf: 'Semifinales', fin: 'Final'
};

// Bracket: partidos de cada fase (slots)
const BR32 = [
  {id:'b1', h:'1A',a:'2B',date:'28 jun',ground:'MetLife Stadium'},
  {id:'b2', h:'1B',a:'2A',date:'28 jun',ground:'AT&T Stadium'},
  {id:'b3', h:'1C',a:'2D',date:'29 jun',ground:'Hard Rock Stadium'},
  {id:'b4', h:'1D',a:'2C',date:'29 jun',ground:'SoFi Stadium'},
  {id:'b5', h:'1E',a:'2F',date:'30 jun',ground:"Levi's Stadium"},
  {id:'b6', h:'1F',a:'2E',date:'30 jun',ground:'NRG Stadium'},
  {id:'b7', h:'1G',a:'2H',date:'1 jul', ground:'Rose Bowl'},
  {id:'b8', h:'1H',a:'2G',date:'1 jul', ground:'BC Place'},
  {id:'b9', h:'1I',a:'3-ABF',date:'2 jul',ground:'AT&T Stadium'},
  {id:'b10',h:'1J',a:'3-CDH',date:'2 jul',ground:'MetLife Stadium'},
  {id:'b11',h:'1K',a:'3-EGI',date:'3 jul',ground:'NRG Stadium'},
  {id:'b12',h:'1L',a:'3-JKL',date:'3 jul',ground:'SoFi Stadium'},
  {id:'b13',h:'2I',a:'3-BCG',date:'4 jul',ground:'Lincoln Financial Field'},
  {id:'b14',h:'2J',a:'3-DEL',date:'4 jul',ground:'Arrowhead Stadium'},
  {id:'b15',h:'2K',a:'3-ACJ',date:'5 jul',ground:'Gillette Stadium'},
  {id:'b16',h:'2L',a:'3-FHK',date:'5 jul',ground:'BMO Field'},
];

const BR16 = Array.from({length:16}, (_,i) => ({
  id: 'c'+(i+1), h: 'W R32-'+(2*i+1), a: 'W R32-'+(2*i+2), date: '6-7 jul', ground: ''
}));

const BQF = Array.from({length:8}, (_,i) => ({
  id: 'q'+(i+1), h: 'W R16-'+(2*i+1), a: 'W R16-'+(2*i+2), date: '9-11 jul',
  ground: ['AT&T Stadium','MetLife Stadium','SoFi Stadium','Hard Rock Stadium','NRG Stadium','Rose Bowl','BC Place','BMO Field'][i] || ''
}));

const BSF = Array.from({length:4}, (_,i) => ({
  id: 's'+(i+1), h: 'W QF-'+(2*i+1), a: 'W QF-'+(2*i+2), date: '14-15 jul',
  ground: ['MetLife Stadium','SoFi Stadium','AT&T Stadium','Hard Rock Stadium'][i] || ''
}));

const BFIN = [
  {id:'f1', h:'W SF-1', a:'W SF-2', date:'19 jul', ground:'MetLife Stadium'}
];
