import { createClient } from '@supabase/supabase-js';

const sanitizeEnv = (val: string | undefined) => {
  if (!val) return undefined;
  // Trim spaces and remove wrapping quotes
  let cleaned = val.trim().replace(/^["'](.+)["']$/, '$1');
  return cleaned;
};

const rawUrl = import.meta.env.VITE_SUPABASE_URL;
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

const supabaseUrl = (() => {
  let url = sanitizeEnv(rawUrl);
  if (!url) return undefined;
  // Ensure protocol
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }
  // Try to parse and get just the origin in case the user pasted the /rest/v1 endpoint
  try {
    const parsed = new URL(url);
    return parsed.origin;
  } catch {
    // Remove trailing slash
    return url.replace(/\/$/, '');
  }
})();

const supabaseAnonKey = sanitizeEnv(rawKey);

const isValidUrl = (url: string | undefined) => {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return (parsed.protocol === 'http:' || parsed.protocol === 'https:') && parsed.hostname.includes('.');
  } catch {
    return false;
  }
};

export const supabaseConfigInfo = {
  hasUrl: Boolean(supabaseUrl),
  hasKey: Boolean(supabaseAnonKey),
  isValidUrl: isValidUrl(supabaseUrl),
  displayUrl: supabaseUrl ? (supabaseUrl.length > 20 ? supabaseUrl.substring(0, 20) + '...' : supabaseUrl) : 'none'
};

export const hasSupabase = Boolean(supabaseUrl && supabaseAnonKey && isValidUrl(supabaseUrl));

export const supabase = hasSupabase 
  ? createClient(supabaseUrl!, supabaseAnonKey!) 
  : null;
