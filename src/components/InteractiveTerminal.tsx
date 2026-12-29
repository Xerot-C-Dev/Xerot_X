'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, Play, RotateCcw, AlertTriangle } from 'lucide-react';

interface CommandOutput {
  command: string;
  output: string[];
  type?: 'info' | 'success' | 'warn' | 'error';
}

const AVAILABLE_COMMANDS = [
  'help',
  'scan-demo',
  'headers-check',
  'tls-check',
  'owasp',
  'methodology',
  'cve-lookup',
  'status',
  'whoami',
  'clear',
];

const INITIAL_BANNER: CommandOutput = {
  command: 'zenx --version',
  output: [
    'ZenX Security Command Suite v2.4.0 (Linux/x86_64)',
    'Legal Disclaimer: For use strictly on authorized target systems or educational lab environments.',
    'Type "help" or click any quick command below to run simulated sandbox diagnostics.',
  ],
  type: 'info',
};

const QUICK_COMMANDS = [
  'help',
  'scan-demo',
  'headers-check',
  'tls-check',
  'owasp',
  'methodology',
  'cve-lookup',
  'status',
  'whoami',
  'clear',
];

export const InteractiveTerminal = () => {
  const [inputVal, setInputVal] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const [history, setHistory] = useState<CommandOutput[]>([INITIAL_BANNER]);

  const screenRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (screenRef.current) {
      screenRef.current.scrollTop = screenRef.current.scrollHeight;
    }
  }, [history]);

  const executeCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim();
    if (!cmd) return;

    setCmdHistory((prev) => [cmd, ...prev]);
    setHistoryIndex(-1);

    const lower = cmd.toLowerCase();
    let newEntry: CommandOutput;

    if (lower === 'clear') {
      setHistory([INITIAL_BANNER]);
      setInputVal('');
      return;
    } else if (lower === 'help') {
      newEntry = {
        command: cmd,
        output: [
          'Available ZenX Diagnostic Commands (Tab to autocomplete, Up/Down for history):',
          '  help             - Show this help manual',
          '  scan-demo        - Simulate an authorized port exposure verification',
          '  headers-check    - Inspect HTTP security response headers',
          '  tls-check        - Verify TLS 1.3 cipher suite & certificate posture',
          '  owasp            - Print OWASP Top 10 / ASVS audit coverage',
          '  methodology      - Print the 6-phase penetration testing workflow',
          '  cve-lookup       - Display recent highlighted vulnerability analysis',
          '  status           - View current ZenX research and testing operations',
          '  whoami           - Display active operator session',
          '  clear            - Wipe terminal buffer',
        ],
        type: 'info',
      };
    } else if (lower === 'scan-demo') {
      newEntry = {
        command: cmd,
        output: [
          '[+] Target: lab.zenxsecurity.local (Authorized Sandbox)',
          '[+] Running TCP SYN stealth scan against ports 1-1024...',
          '-------------------------------------------------------',
          'PORT     STATE  SERVICE       VERSION',
          '22/tcp   open   ssh           OpenSSH 9.3p1 (Strict Mode)',
          '80/tcp   open   http          nginx/1.24.0 (Redirect 301)',
          '443/tcp  open   https         nginx/1.24.0 (TLS 1.3 only)',
          '8080/tcp closed http-proxy    -',
          '-------------------------------------------------------',
          '[+] Exposure Analysis: Perimeter matches CIS hardened profile.',
          '[+] No legacy Telnet, FTP, or exposed database sockets detected.',
        ],
        type: 'success',
      };
    } else if (lower === 'headers-check') {
      newEntry = {
        command: cmd,
        output: [
          '[DEMO / SANDBOX] Simulated check — not a live scan of your domain.',
          'Target: lab.zenxsecurity.local (Authorized Sandbox)',
          'GET / HTTP/1.1 -> Sample defensive HTTP headers:',
          "  [✓] Content-Security-Policy: default-src 'self'; script-src 'nonce-xyz';",
          '  [✓] Strict-Transport-Security: max-age=63072000; includeSubDomains; preload',
          '  [✓] X-Frame-Options: DENY (Clickjacking protection active)',
          '  [✓] X-Content-Type-Options: nosniff',
          '  [✓] Referrer-Policy: strict-origin-when-cross-origin',
          '[DEMO] Example Hardened Posture: Grade A+ (Lab Illustration Only)',
        ],
        type: 'success',
      };
    } else if (lower === 'tls-check') {
      newEntry = {
        command: cmd,
        output: [
          '[DEMO / SANDBOX] Simulated TLS check — not a live scan of your domain.',
          '[+] Target: lab.zenxsecurity.local:443 (Authorized Sandbox)',
          '  Protocol Support : TLS 1.3 (TLS 1.0/1.1/1.2 disabled)',
          '  Key Exchange     : X25519 (Forward Secrecy Verified)',
          '  Cipher Suite     : TLS_AES_256_GCM_SHA384',
          '  OCSP Stapling    : Enabled',
          '[DEMO] Example Hardened Transport Grade: A+ (Lab Illustration Only)',
        ],
        type: 'success',
      };
    } else if (lower === 'owasp') {
      newEntry = {
        command: cmd,
        output: [
          'ZenX Web & API Assessment Coverage (OWASP ASVS Level 2):',
          '  [01] Broken Access Control (IDOR / BOLA / Privilege Escalation)',
          '  [02] Cryptographic Failures & Token Entropy',
          '  [03] Injection Vectors (SQLi, NoSQLi, SSRF, SSTI)',
          '  [04] Insecure Design & Business Logic Abuse',
          '  [05] Security Misconfiguration & Cloud IAM',
        ],
        type: 'info',
      };
    } else if (lower === 'status') {
      newEntry = {
        command: cmd,
        output: [
          'ZenX Security Systems Operational',
          '  Assessment Window: Mon-Fri 09:00 - 18:00 UTC (Scheduled)',
          '  Target Sandbox: Docker-isolated lab clusters',
          '  Zero Unsolicited Traffic Policy: ACTIVE',
          '  Authorization Verification Layer: ENFORCED',
        ],
        type: 'info',
      };
    } else if (lower === 'cve-lookup') {
      newEntry = {
        command: cmd,
        output: [
          'Vulnerability Reference: CVE-2024-IDOR-LAB',
          '  Title: Broken Object Level Authorization in REST API endpoints',
          '  Remediation: Validate tenant ownership on server-side query filters.',
          '  Defense: Implement Object-Relational Mapping (ORM) scoped user sessions.',
        ],
        type: 'warn',
      };
    } else if (lower === 'methodology') {
      newEntry = {
        command: cmd,
        output: [
          'ZenX 6-Phase Testing Methodology:',
          '  Phase 01: Discovery & Scope Agreement',
          '  Phase 02: Written Authorization & Legal RoE',
          '  Phase 03: Manual & Automated Vulnerability Assessment',
          '  Phase 04: Safe Exploitation & PoC Verification',
          '  Phase 05: Executive & Technical Risk Reporting',
          '  Phase 06: Remediation Support & Retest Validation',
        ],
        type: 'info',
      };
    } else if (lower === 'whoami') {
      newEntry = {
        command: cmd,
        output: [
          'user: guest_operator@zenx-sandbox',
          'permissions: READ_ONLY_SIMULATOR',
          'session: ephemeral_sandbox',
        ],
        type: 'info',
      };
    } else {
      newEntry = {
        command: cmd,
        output: [
          `bash: command not found: ${cmd}`,
          'Type "help" to see valid commands for this security terminal.',
        ],
        type: 'error',
      };
    }

    setHistory((prev) => [...prev, newEntry]);
    setInputVal('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(inputVal);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIndex = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(nextIndex);
      setInputVal(cmdHistory[nextIndex]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInputVal('');
      } else {
        const nextIndex = historyIndex - 1;
        setHistoryIndex(nextIndex);
        setInputVal(cmdHistory[nextIndex]);
      }
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const trimmed = inputVal.trim().toLowerCase();
      if (!trimmed) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(trimmed));
      if (match) setInputVal(match);
    }
  };

  return (
    <div className="rounded-xl bg-[#0C1012] border border-[#242B2E] shadow-panel overflow-hidden font-mono text-xs">
      {/* Terminal Title Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#14191C] border-b border-[#242B2E]">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-4 h-4 text-[#B7FF3C]" />
          <span className="text-[#F4F7F4] font-medium tracking-wide text-xs">
            zenx-research-lab@sandbox:~
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-[#929B9E] hidden sm:inline px-2 py-0.5 rounded bg-[#101418] border border-[#242B2E]">
            Interactive Sandbox
          </span>
          <button
            type="button"
            onClick={() => setHistory([INITIAL_BANNER])}
            className="text-[#929B9E] hover:text-[#F4F7F4] p-1 rounded hover:bg-[#1C2225] transition-colors"
            title="Clear Terminal"
            aria-label="Clear Terminal"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Terminal Screen Output */}
      <div
        ref={screenRef}
        onClick={() => inputRef.current?.focus()}
        className="p-4 h-80 overflow-y-auto space-y-3 bg-[#080A0C]/95 text-[#F4F7F4] cursor-text"
      >
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1">
            <div className="flex items-center gap-2 text-[#929B9E]">
              <span className="text-[#B7FF3C]">operator@zenx:~$</span>
              <span className="text-[#F4F7F4] font-semibold">{item.command}</span>
            </div>
            <div className="pl-4 space-y-0.5">
              {item.output.map((line, lidx) => (
                <div
                  key={lidx}
                  className={
                    item.type === 'error'
                      ? 'text-[#FF5F65]'
                      : item.type === 'warn'
                      ? 'text-[#F7D038]'
                      : item.type === 'success'
                      ? 'text-[#35D49A]'
                      : 'text-[#929B9E]'
                  }
                >
                  {line}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Command Input Form */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 px-4 py-2.5 bg-[#14191C] border-t border-[#242B2E]"
      >
        <span className="text-[#B7FF3C] font-bold shrink-0">operator@zenx:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputVal}
          onChange={(e) => setInputVal(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type 'help', 'scan-demo', 'tls-check'..."
          className="flex-1 bg-transparent text-[#F4F7F4] outline-none border-none placeholder:text-[#5A6468] text-xs font-mono"
          aria-label="Terminal command input"
        />
        <button
          type="submit"
          className="px-2.5 py-1 rounded-md bg-[#B7FF3C]/10 text-[#B7FF3C] hover:bg-[#B7FF3C]/20 border border-[#B7FF3C]/30 text-[11px] font-mono flex items-center gap-1 transition-colors"
        >
          <Play className="w-3 h-3" />
          Run
        </button>
      </form>

      {/* Terminal Footer with Quick Chips and Mandatory Disclaimer */}
      <div className="px-4 py-2.5 bg-[#101418] border-t border-[#242B2E]/60 flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#929B9E]">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[#5A6468]">Run:</span>
          {QUICK_COMMANDS.map((quick) => (
            <button
              key={quick}
              type="button"
              onClick={() => executeCommand(quick)}
              className="px-2 py-0.5 rounded bg-[#1C2225] hover:bg-[#242B2E] border border-[#242B2E] hover:border-[#B7FF3C]/40 text-[#B7FF3C] transition-colors"
            >
              {quick}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1 text-[#929B9E] italic">
          <AlertTriangle className="w-3 h-3 text-[#35D49A]" />
          Controlled educational environment only.
        </div>
      </div>
    </div>
  );
};
