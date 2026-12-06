# Security Considerations

_Draft. Expand as the design is finalized._

## Threat context
Static, local-only site with no backend, user accounts, or stored data. Primary risks are content leakage, unsafe third-party code, and unsafe code patterns.

## Requirements
1. **No secrets** (keys, tokens, personal phone/address) committed to the repo. Review before every push.
2. **Personal data minimization:** publish only contact details intended to be public.
3. **Dependencies:** avoid external scripts/CDNs; if any are approved, pin versions and use Subresource Integrity.
4. **Safe JS:** no `eval`, no inline event handlers, no `innerHTML` with variable data.
5. **Contact method:** use a `mailto:` link or links to profiles; no custom form handler.
6. **Local server:** `run.bat` binds to `127.0.0.1` only so the site is not exposed to the local network.
7. **External links:** use `rel="noopener noreferrer"` with `target="_blank"`.
8. **Content Security Policy:** add a restrictive `<meta>` CSP suited to a static page.
9. **AI-generated code review:** all AI output is reviewed for the issues above before being committed.

## Verification
_TODO: link results in `docs/testing.md`._
