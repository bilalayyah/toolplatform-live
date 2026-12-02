export function onRequest(): Response {
  return new Response('410 Gone', {
    status: 410,
    headers: { 'Content-Type': 'text/plain' },
  });
}
