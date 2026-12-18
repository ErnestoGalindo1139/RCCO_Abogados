// import { useEffect, useRef, useState, type ReactElement } from 'react';
// import { Send } from 'lucide-react';
// import { API_URL } from '../../config/api';
// import { apiFetch } from '../auth/session';

// const endpoint = `${API_URL}/admin/invitaciones-simposio`;

// type Config = { configured: boolean; enabled: boolean };
// type Summary = {
//   matched: number;
//   invalid: number;
//   duplicates: number;
//   pending: number;
//   accepted: number;
//   review: number;
//   confirmation: string;
//   running: boolean;
// };

// async function request<T>(path = '', body?: object): Promise<T> {
//   const response = await apiFetch(
//     `${endpoint}${path}`,
//     body && {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify(body),
//     }
//   );
//   const data = await response.json().catch(() => null);
//   if (!response.ok || !data) {
//     throw new Error(data?.message || 'No fue posible completar la solicitud.');
//   }
//   return data;
// }

// export function InvitacionesSimposio(): ReactElement {
//   const dialog = useRef<HTMLDialogElement>(null);
//   const [open, setOpen] = useState(false);
//   const [config, setConfig] = useState<Config>();
//   const [summary, setSummary] = useState<Summary>();
//   const [phone, setPhone] = useState('');
//   const [name, setName] = useState('');
//   const [busy, setBusy] = useState(false);
//   const [notice, setNotice] = useState('');
//   const [error, setError] = useState('');
//   const [feedbackSection, setFeedbackSection] = useState<'test' | 'campaign'>(
//     'test'
//   );
//   const running = summary?.running ?? false;

//   useEffect(() => {
//     if (!open || !running) return;
//     let active = true;
//     const timer = window.setInterval(async () => {
//       try {
//         const result = await request<Summary>('/campana');
//         if (active) setSummary(result);
//       } catch {
//         if (active)
//           setError(
//             'Se perdió la actualización del envío. Vuelve a consultar el conteo.'
//           );
//       }
//     }, 2500);
//     return (): void => {
//       active = false;
//       window.clearInterval(timer);
//     };
//   }, [open, running]);

//   async function run(
//     action: () => Promise<void>,
//     section: 'test' | 'campaign' = 'campaign'
//   ): Promise<void> {
//     setFeedbackSection(section);
//     setBusy(true);
//     setError('');
//     setNotice('');
//     try {
//       await action();
//     } catch (err) {
//       setError(
//         err instanceof Error
//           ? err.message
//           : 'No fue posible completar la solicitud.'
//       );
//     } finally {
//       setBusy(false);
//     }
//   }

//   function show(): void {
//     dialog.current?.showModal();
//     setOpen(true);
//     void run(async () => setConfig(await request<Config>()), 'test');
//   }

//   function test(mode: 'simulate' | 'send'): void {
//     if (
//       mode === 'send' &&
//       !window.confirm(
//         `¿Enviar la invitación de prueba por WhatsApp a ${phone}?`
//       )
//     )
//       return;
//     void run(async () => {
//       const result = await request<{
//         to?: string;
//         name?: string;
//         messageId?: string;
//       }>('/prueba', { phone, name, mode });
//       setNotice(
//         mode === 'simulate'
//           ? `Simulación correcta. Saludo «¡Hola, ${result.name}!». Destinatario ${result.to}. Para recibir el mensaje, usa «Enviar prueba por WhatsApp».`
//           : `Prueba aceptada por YCloud. ID ${result.messageId}. Revisa el WhatsApp del destinatario.`
//       );
//     }, 'test');
//   }

//   function send(): void {
//     if (
//       !summary?.pending ||
//       !window.confirm(
//         `¿Confirmas que los ${summary.pending} destinatarios pendientes de PLD-2026 están autorizados para recibir esta invitación por WhatsApp?`
//       )
//     )
//       return;
//     void run(async () => {
//       await request('/campana', { confirmation: summary.confirmation });
//       setSummary({ ...summary, running: true });
//       setNotice(
//         'Se inició el envío. El conteo muestra las solicitudes aceptadas por YCloud.'
//       );
//     });
//   }

//   const feedback = (
//     <>
//       {notice && <p role="status">{notice}</p>}
//       {error && <p role="alert">{error}</p>}
//     </>
//   );

//   return (
//     <>
//       <button type="button" className="rg-export" onClick={show}>
//         <Send size={18} /> Enviar invitación
//       </button>
//       <dialog
//         className="rg-invitation"
//         aria-labelledby="rg-invitation-title"
//         ref={dialog}
//         onClose={() => {
//           setOpen(false);
//           setSummary(undefined);
//         }}
//       >
//         <header>
//           <h2 id="rg-invitation-title">Invitación al Simposio 2027</h2>
//           <button type="button" onClick={() => dialog.current?.close()}>
//             Cerrar
//           </button>
//         </header>
//         <section aria-labelledby="rg-invitation-test">
//           <h3 id="rg-invitation-test">Prueba con un número manual</h3>
//           <label htmlFor="rg-invitation-name">
//             Nombre completo del asistente
//           </label>
//           <input
//             id="rg-invitation-name"
//             type="text"
//             autoComplete="name"
//             maxLength={200}
//             value={name}
//             onChange={(event) => setName(event.target.value)}
//           />
//           <label htmlFor="rg-invitation-phone">Número de WhatsApp</label>
//           <input
//             id="rg-invitation-phone"
//             type="tel"
//             placeholder="+52 669 000 0000"
//             value={phone}
//             onChange={(event) => setPhone(event.target.value)}
//           />
//           <div className="rg-invitation-actions">
//             <button
//               type="button"
//               disabled={busy || !name.trim() || !phone.trim()}
//               onClick={() => test('simulate')}
//             >
//               Simular
//             </button>
//             <button
//               type="button"
//               disabled={
//                 busy || !name.trim() || !phone.trim() || !config?.configured
//               }
//               onClick={() => test('send')}
//             >
//               Enviar prueba por WhatsApp
//             </button>
//           </div>
//           {feedbackSection === 'test' && feedback}
//           {config && !config.configured && (
//             <p>
//               Configura la plantilla y el cartel para habilitar la prueba por
//               WhatsApp.
//             </p>
//           )}
//         </section>
//         <section aria-labelledby="rg-invitation-campaign">
//           <h3 id="rg-invitation-campaign">Primera edición · PLD-2026</h3>
//           {config && !config.enabled && (
//             <p>El envío masivo está desactivado en el servidor.</p>
//           )}
//           {summary && (
//             <ul>
//               <li>{summary.matched} registros activos con folio PLD-2026</li>
//               <li>
//                 {summary.invalid} con celular inválido o vacío ·{' '}
//                 {summary.duplicates} duplicados
//               </li>
//               <li>
//                 {summary.pending} pendientes · {summary.accepted} aceptados por
//                 YCloud
//               </li>
//               <li>{summary.review} en proceso o por revisar</li>
//             </ul>
//           )}
//           <div className="rg-invitation-actions">
//             <button
//               type="button"
//               disabled={busy || running}
//               onClick={() =>
//                 void run(async () => {
//                   setSummary(undefined);
//                   setSummary(await request<Summary>('/campana'));
//                 })
//               }
//             >
//               Consultar destinatarios
//             </button>
//             <button
//               type="button"
//               disabled={
//                 busy ||
//                 running ||
//                 !config?.enabled ||
//                 !config?.configured ||
//                 !summary?.pending
//               }
//               onClick={send}
//             >
//               {running ? 'Envío en curso…' : 'Enviar a los pendientes'}
//             </button>
//           </div>
//           {feedbackSection === 'campaign' && feedback}
//         </section>
//       </dialog>
//     </>
//   );
// }
