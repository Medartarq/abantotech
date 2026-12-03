'use strict';
// Los campos permanecen inactivos si JavaScript no llega a inicializarse.
const nav=document.querySelector('#navigation');const toggle=document.querySelector('.menu-toggle');
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';toggle.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open);});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{toggle.setAttribute('aria-expanded','false');nav.classList.remove('open');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.focus();}});
const stages={solicitud:{title:'Una solicitud con contexto.',description:'Reunir la necesidad, el cliente y los datos del servicio en un registro que el equipo pueda consultar.',items:['Información necesaria para evaluar el trabajo.','Responsable de revisar la solicitud.','Estado y siguiente acción visibles.'],label:'Solicitud SR-024',record:'Mantenimiento de equipos',status:'Por revisar'},cotizacion:{title:'Una propuesta que deja claros los acuerdos.',description:'Relacionar la necesidad con el alcance, las condiciones y la versión de la cotización que se está revisando.',items:['Funciones para preparar y consultar la propuesta.','Registro de revisiones y aceptación acordada.','Seguimiento del estado comercial.'],label:'Cotización CT-024 · Versión 2',record:'Alcance y condiciones del servicio',status:'En revisión'},ejecucion:{title:'El trabajo avanza con responsables.',description:'Organizar las tareas y consultar qué está pendiente, quién lo atiende y qué necesita una decisión.',items:['Asignación de tareas según permisos.','Seguimiento de estados y fechas acordadas.','Documentos asociados al trabajo.'],label:'Trabajo TR-024',record:'Coordinación de la ejecución',status:'En ejecución'},entrega:{title:'Cerrar con información disponible.',description:'Documentar la entrega y conservar el seguimiento del servicio y de los cobros registrados cuando corresponda.',items:['Evidencias y revisión de la entrega.','Registro de observaciones y cierre.','Consulta de saldos registrados, si está en alcance.'],label:'Entrega EN-024',record:'Revisión final del servicio',status:'Por confirmar'}};
const tabs=[...document.querySelectorAll('[data-step]')];function activate(tab){const data=stages[tab.dataset.step];tabs.forEach(t=>{const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.tabIndex=selected?0:-1;});document.querySelector('#flow-panel').setAttribute('aria-labelledby',tab.id);document.querySelector('#flow-title').textContent=data.title;document.querySelector('#flow-description').textContent=data.description;const list=document.querySelector('#flow-items');list.replaceChildren(...data.items.map(s=>{const li=document.createElement('li');li.textContent=s;return li;}));document.querySelector('#record-label').textContent=data.label;document.querySelector('#record-title').textContent=data.record;document.querySelector('#record-status').textContent=data.status;updateFlowPreview(tab);}
tabs.forEach((tab,i)=>{tab.addEventListener('click',()=>activate(tab));tab.addEventListener('keydown',e=>{let next;if(e.key==='ArrowDown'||e.key==='ArrowRight')next=(i+1)%tabs.length;else if(e.key==='ArrowUp'||e.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=tabs.length-1;if(next!==undefined){e.preventDefault();activate(tabs[next]);tabs[next].focus();}});});
const modal=document.querySelector('#modal'),content=document.querySelector('#modal-content');let lastFocus;
function openModal(html){lastFocus=document.activeElement;content.innerHTML=html;modal.showModal();document.body.classList.add('modal-open');modal.querySelector('.modal-close').focus();}
function closeModal(){modal.close();}
document.querySelector('.modal-close').addEventListener('click',closeModal);modal.addEventListener('close',()=>{document.body.classList.remove('modal-open');if(lastFocus?.isConnected)lastFocus.focus();});modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal();}});
function success(type){content.innerHTML=`<span class="success-mark" aria-hidden="true">✓</span><p class="eyebrow">SIMULACIÓN COMPLETADA</p><h2 class="modal-title" id="modal-title">${type==='project'?'Así se vería tu confirmación.':'Has recorrido la postulación de ejemplo.'}</h2><p>No se ha enviado información ni creado ${type==='project'?'una solicitud':'una candidatura'} real. Los datos del formulario se han borrado.</p><p>En la versión final, este paso deberá conectarse con el sistema de gestión y sus condiciones de privacidad.</p><button class="button" id="done">Volver al sitio</button>`;document.querySelector('#done').addEventListener('click',closeModal);document.querySelector('#done').focus();}
const projectForm=document.querySelector('#project-form');projectForm.addEventListener('submit',e=>{e.preventDefault();if(!projectForm.reportValidity())return;projectForm.reset();openModal('<h2 id="modal-title">Confirmación de ejemplo</h2>');success('project');});
const jobs={desarrollo:{title:'Desarrollador/a web',intro:'Construir aplicaciones adaptadas a la operación de cada negocio, con revisión y acompañamiento técnico.',tasks:['Desarrollar interfaces, validaciones y funciones acordadas.','Trabajar con datos, reglas de negocio y Git.','Participar en pruebas, revisiones y documentación.'],requirements:'Fundamentos de HTML, CSS y JavaScript; nociones de HTTP, APIs y bases de datos. Formación en Sistemas, Software, Informática, Computación o conocimientos equivalentes demostrables.',portfolio:'Un proyecto propio o académico y una explicación de tu contribución.'},analisis:{title:'Analista funcional y de calidad',intro:'Comprender el proceso, ordenar requerimientos y comprobar que la aplicación responda a lo acordado.',tasks:['Identificar actores, estados, reglas y dudas del proceso.','Redactar criterios de aceptación verificables.','Preparar pruebas y reportar incidencias reproducibles.'],requirements:'Escucha, escritura clara y comprensión básica de procesos y pruebas funcionales. Formación en Sistemas, Informática, Ingeniería Industrial o conocimientos equivalentes demostrables.',portfolio:'Un ejemplo académico, ficticio o autorizado de proceso, requerimiento o prueba.'},diseno:{title:'Diseñador/a gráfico/a',intro:'Desarrollar la comunicación visual de ABANTOTECH, con nociones de diseño web y edición básica de video.',tasks:['Diseñar piezas gráficas y materiales comerciales de marca.','Apoyar la composición visual web en coordinación con desarrollo.','Editar videos breves con cortes, títulos y subtítulos.'],requirements:'Fundamentos de composición, tipografía y color; manejo de una herramienta gráfica, nociones de Figma o equivalente y edición sencilla de video. Formación afín o portafolio demostrable. No se exige programación.',portfolio:'Entre tres y cinco trabajos; si los tienes, incluye una pieza gráfica, una composición web y un video. Explica lo que hiciste tú.'}};
document.querySelectorAll('[data-job]').forEach(button=>button.addEventListener('click',()=>{const job=jobs[button.dataset.job];openModal(`<span class="demo-tag">PERFIL EN PREPARACIÓN · NIVEL INICIAL</span><h2 class="modal-title" id="modal-title">${job.title}</h2><p>${job.intro}</p><h3>Tu contribución</h3><ul>${job.tasks.map(s=>`<li>${s}</li>`).join('')}</ul><h3>Qué necesitamos</h3><p>${job.requirements}</p><h3>Qué puedes presentar</h3><p>${job.portfolio}</p><p>Se aceptan proyectos académicos y personales. No se exige experiencia laboral previa. Si usas IA, nos interesa cómo comprendes y verificas el resultado.</p><p><strong>Condiciones por definir:</strong> modalidad, ubicación, dedicación, compensación, fechas y acompañamiento. Esta maqueta no recibe postulaciones.</p><button class="button" id="apply">Simular postulación</button>`);document.querySelector('#apply').addEventListener('click',()=>showApplication(job.title));}));
function showApplication(title){content.innerHTML=`<span class="demo-tag">FORMULARIO SIMULADO</span><h2 class="modal-title" id="modal-title">Postulación de ejemplo</h2><p>${title}. Utiliza datos ficticios. No adjuntes documentos ni datos personales reales.</p><form id="apply-form"><label>Nombre ficticio<input name="name" required maxlength="80" autocomplete="off" placeholder="Alex Demo"></label><label>Correo ficticio<input name="email" type="email" required maxlength="150" autocomplete="off" placeholder="demo@example.com"></label><label>Proyecto que te gustaría presentar<textarea name="project" required minlength="15" maxlength="1000" rows="4" placeholder="Describe brevemente un proyecto ficticio."></textarea></label><label class="checkbox"><input type="checkbox" required><span>Entiendo que no estoy enviando una candidatura real.</span></label><button class="button" type="submit">Simular postulación</button></form>`;const form=document.querySelector('#apply-form');form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;form.reset();success('job');});form.querySelector('input').focus();}
document.querySelector('#privacy').addEventListener('click',()=>openModal('<span class="demo-tag">INFORMACIÓN DE ESTA VERSIÓN</span><h2 class="modal-title" id="modal-title">Privacidad de la maqueta</h2><p>Este sitio estático no incorpora analítica, cookies de seguimiento ni servicios externos de formularios. Las fuentes se sirven desde los archivos del sitio.</p><p>Las solicitudes y postulaciones se simulan en la memoria de la página. No se transmiten a ABANTOTECH ni se guardan en almacenamiento persistente del navegador. Usa datos ficticios. El navegador puede ofrecer funciones propias de autocompletado.</p><p>El proveedor que aloje la web puede registrar las visitas conforme a sus propias condiciones. Antes del lanzamiento real deberán definirse el responsable, la política de privacidad y el tratamiento de datos del sistema conectado.</p>'));
document.querySelector('#project-fields').disabled=false;

// La banda activa coincide con el punto de llegada de los enlaces internos.
const sectionLinks = [...nav.querySelectorAll('a[href^="#"]')];
const sections = [...document.querySelectorAll('main > section[id]')];
let sectionObserver;
function observeNavigation() {
  if (!('IntersectionObserver' in window)) return;
  sectionObserver?.disconnect();
  const top = Math.min(innerHeight - 1, parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0);
  const bottom = Math.max(0, innerHeight - top - 2);
  sectionObserver = new IntersectionObserver(() => {
    const current = sections.find(section => {
      const rect = section.getBoundingClientRect();
      return rect.top <= top + 2 && rect.bottom > top;
    });
    sectionLinks.forEach(link => {
      if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, {rootMargin: `-${top}px 0px -${bottom}px 0px`});
  sections.forEach(section => sectionObserver.observe(section));
}
observeNavigation();
window.addEventListener('resize', observeNavigation);

function updateFlowPreview(tab){
  const index=tabs.indexOf(tab);
  document.querySelectorAll('.flow-dot').forEach((dot,i)=>dot.classList.toggle('is-complete',i<=index));
  const panel=document.querySelector('#flow-panel');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&panel.animate){
    panel.getAnimations().forEach(animation=>animation.cancel());
    panel.animate([{opacity:.6,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'ease-out'});
  }
}
const methodSteps=[...document.querySelectorAll('[data-method-step]')];
const methodVisual=document.querySelector('.method-visual');
if(methodSteps.length&&methodVisual&&'IntersectionObserver' in window){
  const methodObserver=new IntersectionObserver(entries=>{
    const visible=entries.filter(entry=>entry.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
    if(!visible.length)return;
    const step=visible[0].target;
    const index=methodSteps.indexOf(step);
    methodSteps.forEach(item=>item.classList.toggle('is-current',item===step));
    document.querySelector('#method-stage-label').textContent=step.querySelector('h3').textContent;
    methodVisual.style.setProperty('--method-progress',((index+1)/methodSteps.length*100)+'%');
  },{rootMargin:'-100px 0px -120px 0px',threshold:[0,.25,.5,.75,1]});
  methodSteps.forEach(step=>methodObserver.observe(step));
}


