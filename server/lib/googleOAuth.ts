import crypto from 'node:crypto';
import { ApiRequest, ApiResponse, getFirstHeader, getQueryParam, sendHtml, sendJson } from './http.js';

interface SignedOAuthStatePayload {
  origin: string;
  redirectUri: string;
  exp: number;
  nonce: string;
}

const STATE_TTL_MS = 10 * 60 * 1000;

function signOAuthState(payload: SignedOAuthStatePayload, secret: string): string {
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');
  return `${encodedPayload}.${signature}`;
}

function verifyOAuthState(token: string, secret: string): SignedOAuthStatePayload | null {
  const dotIdx = token.indexOf('.');
  if (dotIdx <= 0) return null;
  const encodedPayload = token.slice(0, dotIdx);
  const providedSig = token.slice(dotIdx + 1);
  if (!encodedPayload || !providedSig) return null;

  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encodedPayload)
    .digest('base64url');

  const providedBuf = Buffer.from(providedSig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (providedBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(providedBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encodedPayload, 'base64url').toString('utf8')
    ) as Partial<SignedOAuthStatePayload>;
    if (
      typeof parsed.origin !== 'string' ||
      typeof parsed.redirectUri !== 'string' ||
      typeof parsed.exp !== 'number' ||
      parsed.exp <= Date.now()
    ) {
      return null;
    }
    return {
      origin: parsed.origin,
      redirectUri: parsed.redirectUri,
      exp: parsed.exp,
      nonce: typeof parsed.nonce === 'string' ? parsed.nonce : '',
    };
  } catch {
    return null;
  }
}

function getConfiguredHostOrigins(): string[] {
  const origins: string[] = [];
  const rawCandidates = [
    process.env.APP_URL?.trim(),
    process.env.VERCEL_URL?.trim() ? `https://${process.env.VERCEL_URL.trim()}` : '',
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim()
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL.trim()}`
      : '',
  ];
  for (const raw of rawCandidates) {
    if (!raw) continue;
    try {
      origins.push(new URL(raw).origin);
    } catch {
      // Ignore invalid or placeholder URLs
    }
  }
  return origins;
}

function isAllowedOrigin(candidate: string): boolean {
  try {
    const parsed = new URL(candidate);
    if (
      parsed.protocol === 'https:' &&
      (parsed.hostname.endsWith('.run.app') || parsed.hostname.endsWith('.vercel.app'))
    ) {
      return true;
    }
    if (
      (parsed.protocol === 'http:' || parsed.protocol === 'https:') &&
      (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')
    ) {
      return true;
    }
    if (getConfiguredHostOrigins().includes(parsed.origin)) {
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

function resolveSafeOrigin(req: ApiRequest): string {
  const requestedOrigin = getQueryParam(req, 'origin').trim();
  if (requestedOrigin && isAllowedOrigin(requestedOrigin)) {
    return new URL(requestedOrigin).origin;
  }

  const configuredOrigins = getConfiguredHostOrigins();
  if (configuredOrigins.length > 0 && isAllowedOrigin(configuredOrigins[0])) {
    return configuredOrigins[0];
  }

  const forwardedHost = getFirstHeader(req.headers['x-forwarded-host']).split(',')[0]?.trim();
  const host = forwardedHost || getFirstHeader(req.headers.host).trim();
  const proto =
    getFirstHeader(req.headers['x-forwarded-proto']).split(',')[0]?.trim() ||
    (host.startsWith('localhost') || host.startsWith('127.0.0.1') ? 'http' : 'https');

  if (host) {
    const derived = `${proto}://${host}`;
    if (isAllowedOrigin(derived)) {
      return derived;
    }
  }

  return 'http://localhost:3000';
}

function safeJsonForHtmlScript(value: unknown): string {
  return JSON.stringify(value)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function handleGoogleAuthUrl(req: ApiRequest, res: ApiResponse): void {
  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID?.trim() ?? '';
  const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET?.trim() ?? '';
  const origin = resolveSafeOrigin(req);
  const redirectUri = `${origin}/auth/callback`;

  if (!clientId || !clientSecret) {
    sendJson(res, 200, {
      configured: false,
      redirectUri,
      origin,
    });
    return;
  }

  const state = signOAuthState(
    {
      origin,
      redirectUri,
      exp: Date.now() + STATE_TTL_MS,
      nonce: crypto.randomBytes(16).toString('hex'),
    },
    clientSecret
  );

  const params = new URLSearchParams({
    client_id: clientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    access_type: 'offline',
    prompt: 'select_account',
    state,
  });

  sendJson(res, 200, {
    configured: true,
    url: `https://accounts.google.com/o/oauth2/v2/auth?${params.toString()}`,
    redirectUri,
    origin,
  });
}

function renderPopupResultHtml(payload: Record<string, unknown>, targetOrigin: string, message: string): string {
  const serializedPayload = safeJsonForHtmlScript(payload);
  const serializedOrigin = safeJsonForHtmlScript(targetOrigin);
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>CodePath Sign-In</title>
  </head>
  <body style="font-family: system-ui, sans-serif; padding: 24px; background: #111111; color: #ffffff;">
    <p>${escapeHtml(message)}</p>
    <script>
      (function() {
        try {
          if (window.opener && typeof window.opener.postMessage === 'function') {
            window.opener.postMessage(${serializedPayload}, ${serializedOrigin});
            window.close();
            return;
          }
        } catch (err) {
          // Fallback to redirect home if opener cannot be reached
        }
        window.location.replace('/');
      })();
    </script>
  </body>
</html>`;
}

export async function handleGoogleAuthCallback(req: ApiRequest, res: ApiResponse): Promise<void> {
  const clientId = process.env.GOOGLE_OAUTH_CLIENT_ID?.trim() ?? '';
  const clientSecret = process.env.GOOGLE_OAUTH_CLIENT_SECRET?.trim() ?? '';
  const errorParam = getQueryParam(req, 'error').trim();
  const state = getQueryParam(req, 'state').trim();
  const code = getQueryParam(req, 'code').trim();

  const pending = clientSecret && state ? verifyOAuthState(state, clientSecret) : null;

  if (!pending) {
    sendHtml(
      res,
      400,
      '<!doctype html><html><body style="font-family:system-ui,sans-serif;padding:24px"><p>Invalid or expired OAuth state. Please close this window and try again.</p></body></html>'
    );
    return;
  }

  if (errorParam) {
    sendHtml(
      res,
      200,
      renderPopupResultHtml(
        { type: 'GOOGLE_OAUTH_ERROR', error: errorParam },
        pending.origin,
        'Authentication cancelled. You may close this window.'
      )
    );
    return;
  }

  if (!clientId || !clientSecret || !code) {
    sendHtml(
      res,
      400,
      renderPopupResultHtml(
        { type: 'GOOGLE_OAUTH_ERROR', error: 'missing_code_or_credentials' },
        pending.origin,
        'OAuth configuration incomplete.'
      )
    );
    return;
  }

  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code,
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: pending.redirectUri,
        grant_type: 'authorization_code',
      }).toString(),
    });

    if (!tokenRes.ok) {
      const errText = await tokenRes.text();
      console.error('Google token exchange failed:', tokenRes.status, errText);
      sendHtml(
        res,
        400,
        renderPopupResultHtml(
          { type: 'GOOGLE_OAUTH_ERROR', error: 'token_exchange_failed' },
          pending.origin,
          'Could not complete Google sign-in. Please close this window and try again.'
        )
      );
      return;
    }

    const tokenJson = (await tokenRes.json()) as {
      id_token?: string;
      access_token?: string;
    };

    if (!tokenJson.id_token) {
      sendHtml(
        res,
        400,
        renderPopupResultHtml(
          { type: 'GOOGLE_OAUTH_ERROR', error: 'missing_id_token' },
          pending.origin,
          'Missing ID token from Google response.'
        )
      );
      return;
    }

    sendHtml(
      res,
      200,
      renderPopupResultHtml(
        {
          type: 'GOOGLE_OAUTH_SUCCESS',
          idToken: tokenJson.id_token,
        },
        pending.origin,
        'Authentication successful. Closing window...'
      )
    );
  } catch (err) {
    console.error('Google OAuth callback error:', err);
    sendHtml(
      res,
      500,
      renderPopupResultHtml(
        { type: 'GOOGLE_OAUTH_ERROR', error: 'server_error' },
        pending.origin,
        'Unexpected sign-in error.'
      )
    );
  }
}
