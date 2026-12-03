# Fact Sheet: The Harvest-Now Clock (NSA Post-Quantum Advisory & AI Cryptanalysis Shock)

## 1. Selected Archetype & Structural Framing

- **Selected Archetype**: **Archetype D: Present Shock × Historical Mirror** (*Evening Briefing: Cybersecurity Economics, AI Cryptanalysis, Infrastructure Modernization*)
- **Source Intel Signals (Dec 2–3, 2026)**:
  - Hacker News #1 (1,775 pts / 905 comments): *NSA advises immediate transition to post-quantum cryptography*
  - Hacker News #3 (661 pts / 200 comments): Filippo Valsorda, *What to Make of the NSA Advisory*
  - Hacker News #6 (552 pts / 137 comments): *Post Quantum WireGuard, WireGuard v2, ongoing AI discoveries*
  - CNBC Tech (Dec 2, 2026): *NSA urges faster encryption upgrades as AI discovery raises security risks*
- **Surface vs. Ledger Paradox**: For a decade, corporate boards treated post-quantum cryptography (PQC) like a slow-motion 2035 compliance deadline, waiting for distant fault-tolerant quantum computers. On December 2, 2026, the National Security Agency abruptly shattered that timetable, advising "immediate" acceleration to PQC not because a public quantum computer arrived overnight, but because frontier AI labs ("Frontier SI companies") responsibly disclosed discoveries weakening deployed cryptographic systems alongside "harvest now, decrypt later" collection by adversaries. The real shock is operational: upgrading software APIs takes months, while replacing firmware signatures and hardware roots of trust baked into routers, satellites, and industrial gear takes years and billions in capex.

---

## 2. Hard Primary Anchors (Verified)

1. **NSA Official Press Release & Advisory (December 2, 2026)**:
   - On December 2, 2026, the [National Security Agency (NSA)](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4662430/nsa-advises-immediate-transition-to-post-quantum-cryptography-to-protect-nation/) issued a press release and advisory titled *"Immediate Actions to Push Toward Post-Quantum,"* advising National Security Systems (NSS) owners, operators, and vendors to immediately accelerate transition to Post-Quantum Cryptography (PQC) and prioritize Commercial National Security Algorithm Suite 2.0 (CNSA 2.0). The release explicitly cited *"Frontier SI companies"* responsibly disclosing *"recent discoveries that impact the security of some cryptographic systems currently in use,"* alongside quantum computing and *"harvest now, decrypt later"* collection, while singling out firmware signatures and hardware roots of trust as costly hardware-replacement traps.
2. **Cryptographic Engineer Assessment (Filippo Valsorda, Dec 2, 2026)**:
   - Prominent cryptography engineer [Filippo Valsorda (Dec 2, 2026)](https://words.filippo.io/nsa-advisory/) analyzed the NSA press release alongside the joint ONCD/NSA/CISA statement, reading between the lines that **256-bit elliptic curves (P-256 and Curve25519/X25519/Ed25519)** are likely weakened or broken relative to prior assumptions, **RSA and P-384** may serve only as short-term stopgaps, and **ML-DSA (ML-DSA-87)** plus **ML-KEM (ML-KEM-1024)** under CNSA 2.0 remain unaffected and must be deployed far faster than previously scheduled.
3. **Federal Framing & Industry Repercussions (Dec 2, 2026)**:
   - [Breaking Defense (Dec 2, 2026)](https://breakingdefense.com/2026/12/nsa-urges-immediate-shift-to-post-quantum-encryption-for-national-security-systems/) reported that the NSA used "Frontier SI" (the administration's term for frontier AI) while federal partners simultaneously sought to reassure the public that AI does not pose an "immediate threat" to all encryption in use, creating a delicate messaging tension between preventing panic and forcing immediate procurement upgrades.

---

## 3. Steelman Counter-Argument Pressure Test

- **Sharpest Skeptical Critique (CISO / Applied Cryptographer)**:
  - "Do not confuse a classified-horizon National Security Systems warning with the internet breaking tomorrow morning. Federal agencies explicitly stated AI is not an immediate threat to everyday banking TLS, no public proof has broken P-256 or RSA-2048 yet, and rushing half-tested PQC rollouts introduces catastrophic implementation bugs and latency bloat across legacy networks."
- **Calm Neutralization**:
  - Concede that HTTPS banking will not collapse overnight and that hasty cryptographic swaps carry real engineering risk.
  - Then clarify why the economic clock still jumped forward years in a single afternoon: hardware purchased in 2026 stays deployed for 10 to 15 years, and adversaries harvesting encrypted corporate M&A files or defense traffic today only need decryption to arrive before that data loses value.
