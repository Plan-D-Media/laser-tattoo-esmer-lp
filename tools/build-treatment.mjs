/* Builds a treatment landing page from the homepage.
     node tools/build-treatment.mjs <slug>
   Reads  index.html (template, never written) and content/treatments/<slug>.mjs
   Writes <slug>.html beside index.html, so every relative path keeps working.
   Each slot must match the homepage exactly the expected number of times;
   anything else stops the build instead of producing a half-updated page. */

import { readFile, writeFile } from 'node:fs/promises';

/**
 * @typedef {{ q: string, a: string | null }} Faq  a: null keeps the homepage answer
 * @typedef {{ badge: string, title: string, line: string, chips: string[], imageAlt: string }} Tile
 * @typedef {{
 *   slug: string,
 *   meta: { title: string, description: string },
 *   hero: { h1: [string, string, string], sub: string, chips: string[], badgeTitle: string, badgeSub: string, imageAlt: string },
 *   trustDoctors: string,
 *   ribbon: string[],
 *   services: { eyebrow: string, h2: string, intro: string, tiles: [Tile, Tile, Tile, Tile], ctaText: string },
 *   technology: { h2: string, intro: string, cards: { device: string, title: string, line: string }[] },
 *   how: [string, string, string, string],
 *   doctors: { intro: string, names: string[] },
 *   faq: { label: string, items: Faq[] }[],
 *   concerns: string[]
 * }} TreatmentContent
 */

const ROOT = new URL('../', import.meta.url);

/* ---- text -> HTML (the site's files are plain ASCII, so entities throughout) */
const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '–': '&ndash;', '—': '&mdash;', '·': '&middot;' };
const text = (s) => s
  .replace(/[&<>"–—·]/g, (c) => ENTITIES[c])
  .replace(/[^\x00-\x7F]/gu, (c) => '&#' + c.codePointAt(0) + ';');
const accented = (s) => text(s).replace(/\*(.+?)\*/g, '<em>$1</em>');

/* ---- strict editing helpers */
const fail = (message) => { throw new Error('build-treatment: ' + message); };

/** Edit only the part of the page from startMarker up to and including endMarker. */
const within = (html, startMarker, endMarker, edit) => {
  const start = html.indexOf(startMarker);
  if (start < 0 || html.indexOf(startMarker, start + 1) >= 0) fail('need exactly one ' + startMarker);
  const end = html.indexOf(endMarker, start);
  if (end < 0) fail('no ' + endMarker + ' after ' + startMarker);
  const stop = end + endMarker.length;
  return html.slice(0, start) + edit(html.slice(start, stop)) + html.slice(stop);
};

/** Replace the inner HTML of every element opening with openTag, one value each. */
const fill = (html, openTag, values) => {
  const parts = html.split(openTag);
  if (parts.length - 1 !== values.length) {
    fail(openTag + ' found ' + (parts.length - 1) + ' times, content has ' + values.length);
  }
  const closeTag = '</' + openTag.match(/^<(\w+)/)[1] + '>';
  return parts[0] + parts.slice(1).map((part, i) => {
    const close = part.indexOf(closeTag);
    if (close < 0) fail('unclosed ' + openTag);
    return openTag + values[i] + part.slice(close);
  }).join('');
};

/** Replace one attribute value, matched by the text just before it. */
const setAttr = (html, pattern, value) => {
  const hits = html.match(new RegExp(pattern, 'g')) || [];
  if (hits.length !== 1) fail(pattern + ' found ' + hits.length + ' times');
  return html.replace(new RegExp(pattern), (_, before, after) => before + value + after);
};

const blocks = (html, pattern) => html.match(pattern) || [];

/** Replace the first..last of a run of sibling blocks with new ones. */
const replaceRun = (html, found, next) => {
  if (!found.length) fail('empty run');
  const start = html.indexOf(found[0]);
  const last = found[found.length - 1];
  return html.slice(0, start) + next + html.slice(html.lastIndexOf(last) + last.length);
};

/* ---- the page */
/** @param {string} home @param {TreatmentContent} c */
const render = (home, c) => {
  let page = home;
  const section = (marker, edit, end = '</section>') => { page = within(page, marker, end, edit); };

  section('<title>', (s) => {
    s = fill(s, '<title>', [text(c.meta.title)]);
    return setAttr(s, '(<meta name="description"\\s+content=")[^"]*(")', text(c.meta.description));
  }, '</head>');

  section('<section class="s-hero"', (s) => {
    s = fill(s, '<span class="dly-15">', [text(c.hero.h1[0])]);
    s = fill(s, '<span class="dly-28">', [text(c.hero.h1[1])]);
    s = fill(s, '<span class="accent dly-41">', [text(c.hero.h1[2])]);
    s = fill(s, '<p class="hero-sub in dly-55">', ['\n          ' + text(c.hero.sub) + '\n        ']);
    s = fill(s, '<span class="chip">', c.hero.chips.map(text));
    s = fill(s, '<span class="hero-badge-title">', [text(c.hero.badgeTitle)]);
    s = fill(s, '<span class="hero-badge-sub">', [text(c.hero.badgeSub)]);
    // width on the same line: skips the commented-out <picture> version
    return setAttr(s, '(<img class="photo kb" data-photo src="images/hero-trio.png" width="1536" height="1024"\\s+alt=")[^"]*(")',
      text(c.hero.imageAlt));
  });

  section('<section class="s-trust"', (s) =>
    setAttr(s, '(<span class="trust-fact">)8 WBMC-registered doctors(</span>)', text(c.trustDoctors)));

  section('<div class="s-ribbon"', (s) => {
    const items = blocks(s, /<span class="marq-item">[\s\S]*?<\/span>/g);
    const star = items[0].slice(items[0].indexOf('\n'));
    const run = [...c.ribbon, ...c.ribbon].map((t) => '<span class="marq-item">' + text(t) + star);
    return replaceRun(s, items, run.join('\n      '));
  }, '<!-- ====');

  section('<section class="s-services"', (s) => {
    const { eyebrow, h2, intro, tiles, ctaText } = c.services;
    s = fill(s, '<p class="eyebrow rv">', [text(eyebrow)]);
    s = fill(s, '<h2 class="rv">', [accented(h2)]);
    s = fill(s, '<p class="sec-intro sec-intro-380 rv">', ['\n          ' + text(intro) + '\n        ']);
    s = fill(s, '<span class="tile-count">', tiles.map((t) => text(t.badge)));
    s = fill(s, '<h3 class="tile-title">', tiles.map((t) => text(t.title)));
    s = fill(s, '<p class="tile-line">', tiles.map((t) => text(t.line)));
    s = fill(s, '<div class="chips">', tiles.map((t) =>
      t.chips.map((chip) => '\n              <span class="chip-photo">' + text(chip) + '</span>').join('') + '\n            '));
    let i = 0;
    s = s.replace(/(<img class="photo"[^>]*?\salt=")[^"]*(")/g, (_, a, b) => a + text(tiles[i++].imageAlt) + b);
    if (i !== tiles.length) fail('tile images: ' + i);
    i = 0;
    s = s.replace(/<!-- .+? -->(?=\s*<a class="tile)/g, () => '<!-- ' + tiles[i++].title + ' -->');
    return setAttr(s, '(<div class="cta-bar rv">\\s*<p>)[^<]*(</p>)', text(ctaText));
  });

  section('<section class="s-tech"', (s) => {
    s = fill(s, '<h2 class="on-dark rv">', [accented(c.technology.h2)]);
    s = fill(s, '<p class="sec-intro sec-intro-dark rv">', ['\n          ' + text(c.technology.intro) + '\n        ']);
    const cards = blocks(s, /<article class="tech-card[\s\S]*?<\/article>/g);
    const chosen = c.technology.cards.map((card, i) => {
      let html = cards.find((h) => h.includes('<span class="tech-device">' + text(card.device) + '</span>'))
        || fail('no homepage card for ' + card.device);
      html = fill(html, '<span class="tech-num">', [String(i + 1).padStart(2, '0')]);
      html = fill(html, '<h3 class="tech-title">', [text(card.title)]);
      return fill(html, '<p class="tech-line">', [text(card.line)]);
    });
    return replaceRun(s, cards, chosen.join('\n\n      '));
  });

  section('<section class="s-how"', (s) => fill(s, '<p>', c.how.map(text)));

  section('<section class="s-doctors"', (s) => {
    s = fill(s, '<p>', [text(c.doctors.intro)]);
    const cards = blocks(s, /<div class="doctor-card[\s\S]*?<div class="doctor-body">[\s\S]*?<\/div>\s*<\/div>/g);
    const chosen = c.doctors.names.map((name) =>
      cards.find((h) => h.includes('<h3 class="doctor-name">' + text(name) + '</h3>')) || fail('no doctor ' + name));
    return replaceRun(s, cards, chosen.join('\n        '));
  });

  section('<section class="s-faq"', (s) => {
    const homeAnswer = (q) => {
      const item = blocks(s, /<details class="faq-item"[\s\S]*?<\/details>/g).find((h) => h.includes('<summary>' + text(q)));
      return item ? item.match(/<p>([\s\S]*?)<\/p>/)[1] : fail('no homepage answer for ' + q);
    };
    const groups = c.faq.map((group, g) => [
      '<div class="faq-group">',
      '          <p class="faq-group-label">' + text(group.label) + '</p>',
      ...group.items.map((item, i) => [
        '',
        '          <details class="faq-item"' + (g === 0 && i === 0 ? ' open' : '') + '>',
        '            <summary>' + text(item.q),
        '              <span class="faq-plus" aria-hidden="true">+</span>',
        '            </summary>',
        '            <p>' + (item.a === null ? homeAnswer(item.q) : text(item.a)) + '</p>',
        '          </details>'
      ].join('\n')),
      '        </div>'
    ].join('\n'));
    const start = s.indexOf('<div class="faq-group">');
    const end = s.indexOf('      </div>\n    </div>\n  </section>');
    if (start < 0 || end < start) fail('faq groups');
    return s.slice(0, start) + groups.join('\n\n        ') + '\n' + s.slice(end);
  });

  // Both forms: concern options, plus the treatment the lead came from.
  // The seasonal option keeps its value, which the plan buttons preselect.
  for (const id of ['hero-form', 'final-form']) {
    section('id="' + id + '"', (s) => {
      s = within(s, '<select name="concern"', '</select>', (select) => {
        const options = blocks(select, /<option>[^<]*<\/option>/g);
        const pad = select.match(/\n( +)<option>/)[1];
        return replaceRun(select, options, c.concerns.map((o) => '<option>' + text(o) + '</option>').join('\n' + pad));
      });
      s = s.replace(/( +)<input type="hidden" name="plan" value="">\n/, (line, pad) =>
        line + pad + '<input type="hidden" name="treatment" value="' + c.slug + '">\n');
      return s.includes('name="treatment"') ? s : fail('no hidden fields in ' + id);
    }, '</form>');
  }

  // Developer comments that only describe the homepage
  page = page
    .replace(/horizontal snap rail, 8 cards\.[\s\S]*?(?=\n     =+ -->)/, 'horizontal snap rail.')
    .replace(/\n     COMPLIANCE: the canvas wording[\s\S]*?(?=\n     Help card photo)/, '');
  return page;
};

const slug = process.argv[2];
if (!/^[a-z0-9-]+$/.test(slug || '')) fail('usage: node tools/build-treatment.mjs <slug>');
const { default: content } = await import(new URL('content/treatments/' + slug + '.mjs', ROOT));
if (content.slug !== slug) fail('content slug is ' + content.slug);
const home = (await readFile(new URL('index.html', ROOT), 'utf8')).replace(/\r\n/g, '\n');
await writeFile(new URL(slug + '.html', ROOT), render(home, content).replace(/\n/g, '\r\n'));
console.log('Built ' + slug + '.html');
