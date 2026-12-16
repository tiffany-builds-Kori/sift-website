// Sift password reset.
//  1. Someone enters their email (here, or under "Forgot password?" in the app).
//  2. Supabase emails a one-time button that expires in 10 minutes and brings them back here,
//     signed in to that exact account only for the purpose of resetting.
//  3. If the account has two-step verification, the authenticator code is required too.
//  4. The new password replaces the old one (only a one-way hash is ever stored), Supabase emails
//     a "your password was changed" confirmation, and every device is signed out.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.120.1/+esm';

const SUPABASE_URL = 'https://bwowlxzjnnyuvjkmstog.supabase.co';
const PUBLISHABLE_KEY = 'sb_publishable_oMyGFM33ajEc20PR_vmr_Q_MhkSX1um'; // public by design; access is enforced in the database
const HERE = 'https://tiffany-builds-kori.github.io/sift-website/reset/';

// Read what Supabase put in the link, then wipe it from the address bar and history.
const hash = new URLSearchParams(location.hash.slice(1));
const query = new URLSearchParams(location.search);
const linkError = hash.get('error_description') || query.get('error_description') || hash.get('error') || query.get('error');
const accessToken = hash.get('access_token');
const refreshToken = hash.get('refresh_token');
const linkType = hash.get('type');
history.replaceState(null, '', location.pathname);

const supabase = createClient(SUPABASE_URL, PUBLISHABLE_KEY, {
  auth: { flowType: 'implicit', persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
});

const $ = (id) => document.getElementById(id);
function show(id) {
  for (const s of ['request', 'mfa', 'choose', 'done', 'expired']) $(s).hidden = s !== id;
}
function fail(id, msg) {
  $(id).textContent = msg;
  $(id).hidden = false;
}

// ---------- password rules (same as the app) ----------
const RULES = [
  ['At least 12 characters', (p) => [...p].length >= 12],
  ['An uppercase letter', (p) => /[A-Z]/.test(p)],
  ['A lowercase letter', (p) => /[a-z]/.test(p)],
  ['A number', (p) => /[0-9]/.test(p)],
  ['A symbol, like ! ? # or @', (p) => /[!"#$%&'()*+,\-./:;<=>?@[\\\]^_`{|}~]/.test(p)],
];
function renderRules() {
  const pw = $('pw').value;
  $('rules').innerHTML = '';
  let all = true;
  for (const [label, test] of RULES) {
    const ok = test(pw);
    all &&= ok;
    const li = document.createElement('li');
    li.className = ok ? 'ok' : '';
    li.textContent = `${ok ? '✓' : '○'} ${label}`;
    $('rules').append(li);
  }
  $('save').disabled = !(all && pw === $('pw2').value);
}

/** True if the password appears in known data breaches. Only the first 5 characters of its
 *  SHA-1 hash leave this browser (k-anonymity), never the password itself. */
async function isBreached(pw) {
  try {
    const buf = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(pw));
    const hex = [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
    const res = await fetch(`https://api.pwnedpasswords.com/range/${hex.slice(0, 5)}`, { headers: { 'Add-Padding': 'true' } });
    if (!res.ok) return false;
    const suffix = hex.slice(5);
    return (await res.text()).split('\n').some((line) => {
      const [s, count] = line.trim().split(':');
      return s === suffix && Number(count) > 0;
    });
  } catch {
    return false; // never block a reset because the check was unreachable
  }
}

// ---------- step 1: request ----------
async function sendReset(email) {
  // Same message whether or not the email exists, so this page can't be used to find accounts.
  await supabase.auth.resetPasswordForEmail(email.trim().toLowerCase(), { redirectTo: HERE });
}
$('request-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('request-err').hidden = true;
  const email = $('email').value;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) return fail('request-err', 'Enter a valid email address.');
  $('request-btn').disabled = true;
  try {
    await sendReset(email);
    $('request-form').hidden = true;
    $('request-done').hidden = false;
  } catch (err) {
    $('request-btn').disabled = false;
    fail('request-err', /rate|security/i.test(err.message) ? 'Please wait a minute before asking again.' : 'Something went wrong. Please try again.');
  }
});
$('again').addEventListener('click', () => show('request'));

// ---------- step 2: two-step verification ----------
async function needsMfa() {
  const { data } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
  return data && data.nextLevel === 'aal2' && data.currentLevel !== 'aal2';
}
$('mfa-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('mfa-err').hidden = true;
  const { data: factors } = await supabase.auth.mfa.listFactors();
  const totp = factors?.totp?.find((f) => f.status === 'verified');
  if (!totp) return fail('mfa-err', 'No authenticator found on this account. Contact Sift support.');
  const { error } = await supabase.auth.mfa.challengeAndVerify({ factorId: totp.id, code: $('code').value.trim() });
  if (error) return fail('mfa-err', 'That code didn’t work. Check the time on your phone and try the newest code.');
  show('choose');
});

// ---------- step 3: new password ----------
$('pw').addEventListener('input', renderRules);
$('pw2').addEventListener('input', renderRules);
$('choose-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('choose-err').hidden = true;
  const pw = $('pw').value;
  $('save').disabled = true;
  if (await isBreached(pw)) {
    $('save').disabled = false;
    return fail('choose-err', 'That password has shown up in a data breach, so it’s easy for hackers to guess. Please choose a different one.');
  }
  const { error } = await supabase.auth.updateUser({ password: pw, data: { password_set: true } });
  if (error) {
    $('save').disabled = false;
    if (/same/i.test(error.message)) return fail('choose-err', 'Choose a password you haven’t used for Sift before.');
    if (/weak|characters/i.test(error.message)) return fail('choose-err', 'That password doesn’t meet the rules above.');
    return fail('choose-err', error.message);
  }
  // Kick out every other session, including any attacker's, then forget this one.
  await supabase.auth.signOut({ scope: 'global' });
  $('pw').value = '';
  $('pw2').value = '';
  show('done');
});

// ---------- start ----------
(async () => {
  if (linkError) return show('expired');
  if (accessToken && refreshToken && linkType === 'recovery') {
    const { data, error } = await supabase.auth.setSession({ access_token: accessToken, refresh_token: refreshToken });
    if (error || !data.session) return show('expired');
    $('who').textContent = data.session.user.email ?? 'your account';
    $('username').value = data.session.user.email ?? '';
    renderRules();
    return show((await needsMfa()) ? 'mfa' : 'choose');
  }
  show('request');
})();
