// Account deletion request from the web (required by Google Play; works without the app).
// Proving ownership: a one-time, 10-minute email button signs the person in here, plus their
// authenticator code if two-step verification is on. The request is logged in Supabase and a
// nightly job deletes the account 30 days later unless the person cancels in the app.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/+esm';

const SUPABASE_URL = 'https://bwowlxzjnnyuvjkmstog.supabase.co';
const PUBLISHABLE_KEY = 'sb_publishable_oMyGFM33ajEc20PR_vmr_Q_MhkSX1um'; // public by design; access is enforced in the database
const HERE = 'https://tiffany-builds-kori.github.io/sift-website/delete-account/';

const hash = new URLSearchParams(location.hash.slice(1));
const query = new URLSearchParams(location.search);
const linkError = hash.get('error_description') || query.get('error_description') || hash.get('error') || query.get('error');
const accessToken = hash.get('access_token');
const refreshToken = hash.get('refresh_token');
history.replaceState(null, '', location.pathname);

const supabase = createClient(SUPABASE_URL, PUBLISHABLE_KEY, {
  auth: { flowType: 'implicit', persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
});

const $ = (id) => document.getElementById(id);
function show(id) {
  for (const s of ['request', 'mfa', 'confirm', 'pending', 'expired']) $(s).hidden = s !== id;
}
function fail(id, msg) {
  $(id).textContent = msg;
  $(id).hidden = false;
}
const fmt = (iso) => new Date(iso).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' });

$('request-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('request-err').hidden = true;
  const email = $('email').value.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) return fail('request-err', 'Enter a valid email address.');
  $('request-btn').disabled = true;
  // shouldCreateUser: false — this never creates an account. Same message either way.
  const { error } = await supabase.auth.signInWithOtp({ email, options: { shouldCreateUser: false, emailRedirectTo: HERE } });
  if (error && /rate|security/i.test(error.message)) {
    $('request-btn').disabled = false;
    return fail('request-err', 'Please wait a minute before asking again.');
  }
  $('request-form').hidden = true;
  $('request-done').hidden = false;
});
$('again').addEventListener('click', () => show('request'));

$('mfa-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('mfa-err').hidden = true;
  const { data: factors } = await supabase.auth.mfa.listFactors();
  const totp = factors?.totp?.find((f) => f.status === 'verified');
  if (!totp) return fail('mfa-err', 'No authenticator found on this account.');
  const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: totp.id, code: $('code').value.trim() });
  if (error) return fail('mfa-err', 'That code didn’t work. Use the newest code.');
  await afterVerified();
});

$('sure').addEventListener('change', () => { $('delete-btn').disabled = !$('sure').checked; });
$('delete-btn').addEventListener('click', async () => {
  $('confirm-err').hidden = true;
  $('delete-btn').disabled = true;
  const { data, error } = await supabase.rpc('request_account_deletion', { p_source: 'web' });
  if (error) {
    $('delete-btn').disabled = false;
    return fail('confirm-err', 'Something went wrong. Please try again.');
  }
  await supabase.auth.signOut({ scope: 'global' });
  $('when').textContent = fmt(data.delete_after);
  show('pending');
});

async function afterVerified() {
  const { data } = await supabase.rpc('account_deletion_status');
  if (data && data.status === 'pending') {
    await supabase.auth.signOut({ scope: 'local' });
    $('when').textContent = fmt(data.delete_after);
    return show('pending');
  }
  show('confirm');
}

(async () => {
  if (linkError) return show('expired');
  if (accessToken && refreshToken) {
    const { data, error } = await supabase.auth.setSession({ access_token: accessToken, refresh_token: refreshToken });
    if (error || !data.session) return show('expired');
    $('who').textContent = data.session.user.email ?? 'your account';
    const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (aal && aal.nextLevel === 'aal2' && aal.currentLevel !== 'aal2') return show('mfa');
    return afterVerified();
  }
  show('request');
})();
