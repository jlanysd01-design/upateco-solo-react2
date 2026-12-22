// React sin Vite, JSX, Bootstrap ni otras librerías.
const h = React.createElement;
const direccion = 'B° Pereyra Rozas – Ciudad Educativa, Av. Constitución Nacional s/n PB, Salta, Argentina';
const consulta = encodeURIComponent('UPATECO Universidad Provincial de Administración Tecnología y Oficios Ciudad Educativa Salta');
const mapa = 'https://www.google.com/maps?q=' + consulta + '&output=embed';
const ruta = 'https://www.google.com/maps/search/?api=1&query=' + consulta;
function Tarjeta({titulo,detalle,nota,enlace,icono}) {
 return h('a',{className:'tarjeta',href:enlace,target:enlace.startsWith('https')?'_blank':undefined,rel:enlace.startsWith('https')?'noopener noreferrer':undefined},
  h('span',{className:'icono'},icono),h('h3',null,titulo),h('p',null,detalle),h('small',null,nota));
}
function App(){return h(React.Fragment,null,
 h('header',null,h('div',{className:'barra'},h('img',{src:'LOGOUPA.png',alt:'Logo UPATECO'}),h('nav',null,h('a',{href:'#ubicacion'},'Ubicación'),h('a',{href:'#contacto'},'Contacto')))),
 h('main',null,
  h('section',{className:'portada'},h('span',null,'UNIVERSIDAD PROVINCIAL'),h('h1',null,'Bienvenidos a UPATECO'),h('p',null,'Encontrá nuestra sede en Ciudad Educativa, Salta, y conocé nuestros medios de contacto.'),h('a',{className:'boton claro',href:'#ubicacion'},'Ver ubicación ↓')),
  h('section',{className:'contenedor ubicacion',id:'ubicacion'},h('span',{className:'etiqueta'},'NUESTRA SEDE'),h('h2',null,'¿Dónde estamos?'),h('p',{className:'subtitulo'},'Sede Pereyra Rozas, Salta Capital'),h('div',{className:'mapa'},h('iframe',{title:'Mapa de UPATECO en Salta',src:mapa,loading:'lazy',referrerPolicy:'no-referrer-when-downgrade',allowFullScreen:true}),h('div',{className:'pie-mapa'},h('div',null,h('strong',null,'📍 UPATECO · Ciudad Educativa'),h('p',null,direccion)),h('a',{className:'boton',href:ruta,target:'_blank',rel:'noopener noreferrer'},'Cómo llegar ↗')))),
  h('section',{className:'contacto',id:'contacto'},h('div',{className:'contenedor'},h('span',{className:'etiqueta'},'COMUNICATE CON NOSOTROS'),h('h2',null,'Contactanos'),h('p',{className:'subtitulo'},'Estamos para responder tus consultas.'),h('div',{className:'tarjetas'},
    h(Tarjeta,{titulo:'Teléfono',detalle:'+ (54) 3875-569961',nota:'Sin interno',enlace:'tel:+543875569961',icono:'☎'}),
    h(Tarjeta,{titulo:'Correo electrónico',detalle:'consultas@upateco.edu.ar',nota:'Enviar un correo',enlace:'mailto:consultas@upateco.edu.ar',icono:'✉'}),
    h(Tarjeta,{titulo:'Dirección',detalle:direccion,nota:'Ver ubicación ↗',enlace:ruta,icono:'⌖'}))))),
 h('footer',null,'UPATECO · Universidad Provincial de Administración, Tecnología y Oficios · Proyecto académico'));
}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));
