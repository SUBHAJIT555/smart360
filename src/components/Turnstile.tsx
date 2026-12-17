import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

/**
 * Cloudflare Turnstile (Managed widget, explicit render).
 *
 * The site key is public. This component only collects a token. It does not
 * verify that token. A stolen or forged token still passes any check that
 * lives only in the browser.
 *
 * Production bot protection requires server-side Siteverify
 * (https://challenges.cloudflare.com/turnstile/v0/siteverify) from a
 * Cloudflare Worker or other serverless function, using the secret key.
 * Never put that secret in a VITE_ variable or in frontend code.
 * Create the widget in the Cloudflare dashboard as Managed; this client
 * renders it in place and lets Cloudflare decide the challenge.
 */

const SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

const FAILED_MESSAGE = "CAPTCHA verification failed. Please try again.";
const EXPIRED_MESSAGE = "CAPTCHA expired. Please verify again.";
const LOAD_MESSAGE = "CAPTCHA could not be loaded. Refresh the page and try again.";

function describeTurnstileError(code: string | undefined): string {
  const hostname = window.location.hostname;
  if (code === "110200") {
    const where =
      hostname === "localhost" || hostname === "127.0.0.1"
        ? "localhost"
        : hostname;
    return `CAPTCHA could not load because ${where} is not an allowed hostname for this site key. Add it in the Cloudflare Turnstile widget's Hostname Management. Do not include a port.`;
  }
  if (code === "110100" || code === "110110" || code === "400020") {
    return "CAPTCHA could not load because the site key is invalid.";
  }
  if (code === "400070") {
    return "CAPTCHA could not load because this site key is disabled.";
  }
  if (code === "200500") {
    return "CAPTCHA could not load. The Cloudflare challenge may be blocked.";
  }
  if (code === "110600" || code === "110620") {
    return "CAPTCHA timed out. Please verify again.";
  }
  return FAILED_MESSAGE;
}

type TurnstileSize = "normal" | "compact" | "flexible";

type TurnstileRenderOptions = {
  sitekey: string;
  theme: "light" | "dark" | "auto";
  size: TurnstileSize;
  appearance: "always";
  execution: "render";
  "refresh-expired": "manual";
  "refresh-timeout": "manual";
  callback: (token: string) => void;
  "expired-callback": () => void;
  "error-callback": (code?: string) => void;
  "timeout-callback": () => void;
};

type TurnstileApi = {
  ready: (callback: () => void) => void;
  render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export type TurnstileHandle = {
  reset: () => void;
};

type TurnstileProps = {
  onChange: (token: string | null) => void;
  theme?: "light" | "dark" | "auto";
  size?: TurnstileSize;
  className?: string;
};

let scriptPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    const fail = (message: string) => {
      scriptPromise = null;
      console.error(message, { src: SCRIPT_SRC });
      reject(new Error(message));
    };

    const succeed = () => {
      if (window.turnstile) {
        resolve();
        return;
      }
      fail("Turnstile script loaded but window.turnstile is unavailable");
    };

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]',
    );

    if (existing) {
      existing.addEventListener("load", succeed, { once: true });
      existing.addEventListener(
        "error",
        () => fail("Turnstile script failed to load"),
        { once: true },
      );
      return;
    }

    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.addEventListener("load", succeed, { once: true });
    script.addEventListener(
      "error",
      () => fail("Turnstile script failed to load"),
      { once: true },
    );
    document.head.appendChild(script);
  });

  return scriptPromise;
}

const Turnstile = forwardRef<TurnstileHandle, TurnstileProps>(
  function Turnstile({ onChange, theme = "auto", size = "flexible", className }, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<string | null>(null);
    const onChangeRef = useRef(onChange);
    const loggedCodesRef = useRef<Set<string>>(new Set());
    const [error, setError] = useState<string | null>(null);
    const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY;

    onChangeRef.current = onChange;

    const clearWidget = () => {
      const widgetId = widgetIdRef.current;
      if (widgetId && window.turnstile) {
        window.turnstile.remove(widgetId);
      }
      widgetIdRef.current = null;
    };

    const reset = () => {
      setError(null);
      onChangeRef.current(null);
      const widgetId = widgetIdRef.current;
      if (widgetId && window.turnstile) {
        window.turnstile.reset(widgetId);
      }
    };

    useImperativeHandle(ref, () => ({ reset }), []);

    useEffect(() => {
      if (!siteKey) {
        setError("CAPTCHA is unavailable. The site key is not configured.");
        onChangeRef.current(null);
        return;
      }

      let cancelled = false;

      const report = (code: string | undefined) => {
        const key = code ?? "unknown";
        if (!loggedCodesRef.current.has(key)) {
          loggedCodesRef.current.add(key);
          console.error("Turnstile widget error", {
            code: key,
            hostname: window.location.hostname,
          });
        }
        onChangeRef.current(null);
        setError(describeTurnstileError(code));
      };

      loadTurnstileScript()
        .then(() => {
          if (cancelled || !containerRef.current || !window.turnstile || widgetIdRef.current) {
            return;
          }
          const turnstile = window.turnstile;
          const container = containerRef.current;
          try {
            widgetIdRef.current = turnstile.render(container, {
              sitekey: siteKey,
              theme,
              size,
              appearance: "always",
              execution: "render",
              "refresh-expired": "manual",
              "refresh-timeout": "manual",
              callback: (token) => {
                setError(null);
                onChangeRef.current(token);
              },
              "expired-callback": () => {
                console.warn("Turnstile token expired", {
                  hostname: window.location.hostname,
                });
                onChangeRef.current(null);
                setError(EXPIRED_MESSAGE);
                const widgetId = widgetIdRef.current;
                if (widgetId) turnstile.reset(widgetId);
              },
              "error-callback": (code?: string) => {
                report(code);
              },
              "timeout-callback": () => {
                console.warn("Turnstile challenge timed out", {
                  hostname: window.location.hostname,
                });
                onChangeRef.current(null);
                setError("CAPTCHA timed out. Please verify again.");
                const widgetId = widgetIdRef.current;
                if (widgetId) turnstile.reset(widgetId);
              },
            });
          } catch (error) {
            const message = error instanceof Error ? error.message : String(error);
            console.error("Turnstile render failed", {
              message,
              hostname: window.location.hostname,
            });
            onChangeRef.current(null);
            setError(LOAD_MESSAGE);
          }
        })
        .catch((error: unknown) => {
          if (cancelled) return;
          const message = error instanceof Error ? error.message : String(error);
          console.error("Turnstile script failed", {
            message,
            hostname: window.location.hostname,
          });
          onChangeRef.current(null);
          setError(LOAD_MESSAGE);
        });

      return () => {
        cancelled = true;
        clearWidget();
        onChangeRef.current(null);
      };
    }, [siteKey, theme, size]);

    return (
      <div className={className}>
        <div ref={containerRef} className="max-w-full overflow-hidden" />
        {error && (
          <p className="mt-2 text-sm text-red-500" role="alert">
            {error}
          </p>
        )}
      </div>
    );
  },
);

export default Turnstile;
