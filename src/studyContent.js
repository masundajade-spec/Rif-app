// Only send a signed-in user's session to the same-origin RIF API.
export async function requestStudyContent(supabase, feature, curriculum, level, subject, topic) {
  const { data, error } = await supabase.auth.getSession();
  const token = data?.session?.access_token;
  if (error || !token) throw new Error('Please sign in again to generate study material.');
  const response = await fetch('/api/study', {
    method: 'POST',
    redirect: 'error',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
    body: JSON.stringify({ feature, curriculum, level, subject, topic }),
  });
  const result = await response.json().catch(() => null);
  if (response.ok && result?.content) return result.content;
  const messages = {
    locked: 'This chapter needs active access. The first chapter is free.',
    invalid: 'Please check your subject and topic.',
    login: 'Please sign in again.',
    daily: 'You have reached today’s generation limit. Try a saved topic or return tomorrow.',
    busy: 'This topic is already being prepared. Try again in a moment.',
    budget: 'New generation is paused. Saved study material is still available.',
  };
  throw new Error(Object.hasOwn(messages, result?.error)
    ? messages[result.error] : 'New material is unavailable right now. Try a saved topic or come back later.');
}
