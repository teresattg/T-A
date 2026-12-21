/**
 * Confirmación de asistencia T&A
 * Instrucciones:
 * 1. Abre https://script.google.com/ y crea un proyecto nuevo.
 * 2. Pega este archivo completo en el editor.
 * 3. Implementar > Nueva implementación > Aplicación web.
 * 4. Ejecutar como: Yo. Quién tiene acceso: Cualquier persona.
 * 5. Copia la URL /exec y colócala en index.html sustituyendo el texto PEGA_AQUI...
 */
const NOTIFICATION_EMAIL = 'teranteran.ter@gmail.com';
const SPREADSHEET_PROPERTY = 'TA_RSVP_SPREADSHEET_ID';

function doGet() {
  return json_({ ok: true, service: 'T&A RSVP', message: 'Servicio activo.' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const payload = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    validate_(payload);
    const ss = getSpreadsheet_();
    const guestsSheet = ss.getSheetByName('Invitados');
    const groupsSheet = ss.getSheetByName('Confirmaciones');
    const now = new Date();
    const attendance = payload.attendance === 'Sí' ? 'Sí' : 'No';
    const guests = attendance === 'Sí' ? payload.guests : [];

    // Evita duplicados exactos por nombre + primer apellido.
    const existing = guestsSheet.getLastRow() > 1
      ? guestsSheet.getRange(2, 1, guestsSheet.getLastRow() - 1, 2).getDisplayValues()
      : [];
    const existingKeys = new Set(existing.map(r => key_(r[0], r[1])));
    const submittedKeys = new Set();
    const duplicates = [];
    guests.forEach(g => {
      const k = key_(g.name, g.surname);
      if (existingKeys.has(k) || submittedKeys.has(k)) duplicates.push(g.name + ' ' + g.surname);
      submittedKeys.add(k);
    });

    if (duplicates.length) {
      MailApp.sendEmail({
        to: NOTIFICATION_EMAIL,
        subject: 'T&A · Posible confirmación duplicada',
        body: 'No se ha guardado esta respuesta porque aparecen nombres ya registrados:\n\n' +
          duplicates.join('\n') + '\n\nRemitente: ' + payload.senderName + ' ' +
          payload.senderSurname + ' (' + payload.email + ').\nRevisa la hoja de cálculo antes de añadir o modificar datos.'
      });
      return json_({ ok: false, duplicate: true });
    }

    groupsSheet.appendRow([now, payload.senderName, payload.senderSurname, payload.email, attendance, guests.length, payload.message || '']);
    guests.forEach(g => guestsSheet.appendRow([
      now, payload.senderName, payload.senderSurname, payload.email,
      g.name, g.surname, g.childMenu ? 'Infantil' : 'Adulto (carne)', g.allergies || ''
    ]));

    const guestSummary = attendance === 'Sí'
      ? guests.map(g => '- ' + g.name + ' ' + g.surname + ' | Menú: ' +
          (g.childMenu ? 'infantil' : 'adulto (carne)') + ' | Necesidades: ' +
          (g.allergies || 'Ninguna indicada')).join('\n')
      : 'No asistirán.';
    MailApp.sendEmail({
      to: NOTIFICATION_EMAIL,
      subject: 'T&A · Nueva confirmación de asistencia',
      body: 'Nueva respuesta recibida.\n\nRemitente: ' + payload.senderName + ' ' +
        payload.senderSurname + '\nCorreo: ' + payload.email + '\nAsistencia: ' + attendance +
        '\n\nInvitados:\n' + guestSummary + '\n\nComentario: ' + (payload.message || 'Ninguno') +
        '\n\nHoja de respuestas: ' + ss.getUrl()
    });
    return json_({ ok: true, spreadsheetUrl: ss.getUrl() });
  } catch (err) {
    MailApp.sendEmail(NOTIFICATION_EMAIL, 'T&A · Error en el formulario de asistencia',
      'No se ha podido procesar una respuesta.\n\n' + String(err));
    return json_({ ok: false, error: String(err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function getSpreadsheet_() {
  const props = PropertiesService.getScriptProperties();
  let id = props.getProperty(SPREADSHEET_PROPERTY);
  if (id) {
    try { return SpreadsheetApp.openById(id); } catch (_) {}
  }
  const ss = SpreadsheetApp.create('T&A · Confirmaciones de boda');
  const groups = ss.getSheets()[0];
  groups.setName('Confirmaciones');
  groups.appendRow(['Fecha', 'Nombre remitente', 'Primer apellido remitente', 'Correo', 'Asistencia', 'Número de invitados', 'Comentario']);
  const guests = ss.insertSheet('Invitados');
  guests.appendRow(['Fecha', 'Nombre remitente', 'Primer apellido remitente', 'Correo remitente', 'Nombre invitado', 'Primer apellido invitado', 'Menú', 'Alergias e intolerancias']);
  props.setProperty(SPREADSHEET_PROPERTY, ss.getId());
  MailApp.sendEmail(NOTIFICATION_EMAIL, 'T&A · Hoja de confirmaciones creada',
    'La hoja de cálculo para las confirmaciones ya está creada. Enlace:\n' + ss.getUrl());
  return ss;
}

function validate_(p) {
  if (!p.senderName || !p.senderSurname || !p.email || !/@/.test(p.email)) throw new Error('Faltan datos del remitente o el correo no es válido.');
  if (p.attendance !== 'Sí' && p.attendance !== 'No') throw new Error('La respuesta de asistencia no es válida.');
  if (p.attendance === 'Sí') {
    if (!Array.isArray(p.guests) || !p.guests.length) throw new Error('Añade al menos un invitado.');
    p.guests.forEach(g => {
      if (!g.name || !g.surname) throw new Error('Cada invitado debe indicar nombre y primer apellido.');
    });
  }
}
function key_(name, surname) {
  return (String(name || '') + ' ' + String(surname || '')).normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').trim().toLowerCase().replace(/\s+/g, ' ');
}
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
