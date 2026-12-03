/* ════════════════════════════════════════════════════════════════════════
   El botó de clar/fosc
   ════════════════════════════════════════════════════════════════════════
   El botó només surt a la portada (la pàgina que duu data-portada al body),
   i el que tria val per a tota l'app: la tria es desa al calaix del
   navegador, que és el mateix per a totes les pàgines del domini. Per això
   l'app de l'staff i la de les jugadores també van sempre igual sense
   haver-ho de triar dues vegades.

   A la resta de pàgines aquest fitxer només fa una cosa: dir-li al mòbil de
   quin color ha de pintar la barra d'estat de dalt. El fons clar ja s'hi
   aplica abans de pintar res, amb les quatre línies del <head>.           */
(function () {
  'use strict';
  const CLAU = 'mcbf-tema';
  let boto = null;

  function triat() {
    try { return localStorage.getItem(CLAU) === 'clar' ? 'clar' : 'fosc'; }
    catch (e) { return 'fosc'; }           // mode privat: el fosc de sempre
  }

  /* La barra d'estat del mòbil no llegeix les variables del full d'estil:
     se li ha de dir a part. Si la pàgina no ho deia (el mapa de tir no ho
     deia), l'etiqueta es crea aquí. */
  function posaColorDeBarra() {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    meta.setAttribute('content',
      getComputedStyle(document.documentElement).getPropertyValue('--bg').trim()
      || '#11141a');
  }

  function posa(t) {
    if (t === 'clar') document.documentElement.setAttribute('data-tema', 'clar');
    else document.documentElement.removeAttribute('data-tema');
    try { localStorage.setItem(CLAU, t); } catch (e) { /* mode privat */ }
    posaColorDeBarra();
    pinta();
  }

  function pinta() {
    if (!boto) return;
    const clar = triat() === 'clar';
    boto.textContent = clar ? '◑' : '◐';
    const diu = clar ? 'Passar al fons fosc' : 'Passar al fons clar';
    boto.setAttribute('aria-label', diu);
    boto.title = diu;
  }

  function munta() {
    posaColorDeBarra();
    if (!document.body.hasAttribute('data-portada')) return;  // només la portada
    if (document.getElementById('boto-tema')) return;
    boto = document.createElement('button');
    boto.id = 'boto-tema';
    boto.type = 'button';
    boto.className = 'boto-tema';
    document.body.appendChild(boto);
    boto.addEventListener('click', function () {
      posa(triat() === 'clar' ? 'fosc' : 'clar');
    });
    pinta();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', munta);
  } else {
    munta();
  }
})();
