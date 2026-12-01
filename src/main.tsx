import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { ErrorBoundary } from './components/ErrorBoundary';
import './index.css';

// 1. Defensive DOM Reconciliation Guard against third-party DOM mutations (Google Translate, autofill extensions, rapid portal/modal unmounts)
// Prevents fatal "NotFoundError: Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node"
if (typeof window !== 'undefined' && typeof Node !== 'undefined' && Node.prototype) {
  const originalRemoveChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function <T extends Node>(child: T): T {
    if (child && child.parentNode !== this) {
      if (child.parentNode) {
        return originalRemoveChild.call(child.parentNode, child) as T;
      }
      return child;
    }
    return originalRemoveChild.apply(this, arguments as unknown as [Node]) as T;
  };

  const originalInsertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(newNode: T, referenceNode: Node | null): T {
    if (referenceNode && referenceNode.parentNode !== this) {
      return this.appendChild(newNode) as T;
    }
    return originalInsertBefore.apply(this, arguments as unknown as [Node, Node | null]) as T;
  };

  // 2. Hydrate & normalize WordPress Plugin Configuration so ajaxUrl and restUrl dynamically resolve against window.location.origin
  try {
    const win = window as unknown as { ADOR_WP_CONFIG?: Record<string, unknown> };
    const wpMeta = document.querySelector('meta[name="ador-wp-config"]');
    if (wpMeta) {
      const content = wpMeta.getAttribute('content');
      if (content) {
        win.ADOR_WP_CONFIG = {
          ...(win.ADOR_WP_CONFIG || {}),
          ...JSON.parse(content),
        };
      }
    }
    if (win.ADOR_WP_CONFIG && window.location && window.location.origin) {
      const origin = window.location.origin;
      const rewriteToActiveOrigin = (rawUrl: unknown, fallbackPath: string): string => {
        if (typeof rawUrl === 'string' && rawUrl.trim()) {
          try {
            const parsed = new URL(rawUrl, origin);
            return `${origin}${parsed.pathname}${parsed.search}`;
          } catch {
            // Fall through to fallbackPath
          }
        }
        return `${origin}${fallbackPath}`;
      };
      win.ADOR_WP_CONFIG.ajaxUrl = rewriteToActiveOrigin(win.ADOR_WP_CONFIG.ajaxUrl, '/wp-admin/admin-ajax.php');
      win.ADOR_WP_CONFIG.restUrl = rewriteToActiveOrigin(win.ADOR_WP_CONFIG.restUrl, '/wp-json/adortutorial/v1/').replace(/\/?$/, '/');
      win.ADOR_WP_CONFIG.syncUrl = rewriteToActiveOrigin(win.ADOR_WP_CONFIG.syncUrl, '/wp-json/adortutorial/v1/sync');
      if (win.ADOR_WP_CONFIG.siteUrl) {
        win.ADOR_WP_CONFIG.siteUrl = rewriteToActiveOrigin(win.ADOR_WP_CONFIG.siteUrl, '/');
      }
      if (win.ADOR_WP_CONFIG.pluginUrl) {
        win.ADOR_WP_CONFIG.pluginUrl = rewriteToActiveOrigin(win.ADOR_WP_CONFIG.pluginUrl, '/wp-content/plugins/adortutorial-wordpress-plugin/');
      }
      if (win.ADOR_WP_CONFIG.appBaseUrl) {
        win.ADOR_WP_CONFIG.appBaseUrl = rewriteToActiveOrigin(win.ADOR_WP_CONFIG.appBaseUrl, '/wp-content/plugins/adortutorial-wordpress-plugin/');
      }
    }

    // 3. Same-Origin Fetch Guard: rewrite any www.adortutorial.com <-> adortutorial.com URL mismatch to window.location.origin and attach credentials: 'same-origin'
    if (typeof window.fetch === 'function') {
      const nativeFetch = window.fetch.bind(window);
      window.fetch = function (input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
        let nextInput = input;
        if (typeof input === 'string' && window.location && window.location.origin) {
          try {
            const parsed = new URL(input, window.location.origin);
            const activeHost = window.location.hostname.replace(/^www\./i, '').toLowerCase();
            const targetHost = parsed.hostname.replace(/^www\./i, '').toLowerCase();
            if (
              (activeHost && activeHost === targetHost && parsed.origin !== window.location.origin) ||
              (/^(www\.)?adortutorial\.com$/i.test(parsed.hostname) && /^(www\.)?adortutorial\.com$/i.test(window.location.hostname))
            ) {
              nextInput = `${window.location.origin}${parsed.pathname}${parsed.search}`;
            }
          } catch {
            // Keep original input
          }
        }
        const nextInit: RequestInit = {
          credentials: 'same-origin',
          ...(init || {}),
        };
        return nativeFetch(nextInput, nextInit);
      };
    }
  } catch {
    // Ignore malformed meta config
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
);
