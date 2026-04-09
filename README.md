# 🛡️ PhishGuard - Next-Gen Email Threat Analyzer

PhishGuard is a high-performance command-line tool designed to rapidly analyze suspicious emails and identify indicators of phishing attacks. Developed as a pure Python security tool, it operates locally with zero external dependencies, making it 100% safe, perfectly secure for offline analysis, and extremely fast.

## 🚀 Features

- **Blazing Fast Heuristic Analysis:** Uses a rule-based engine to scan for psychological manipulation tactics (urgency, forced actions).
- **Intelligent URL Extraction:** Locates all links hidden within text or email files (`.txt`, `.eml`).
- **Signature Threat Scoring:** Scores extracted URLs against known malicious patterns (IP-based URLs, suspicious TLDs like `.xyz`, and URL shorteners used for masking).
- **Detailed Threat Report:** Automatically calculates a threat score from 0-100 and outputs a highly readable, color-coded terminal report.
- **100% Secure Architecture:** Completely passive analysis. The tool does not execute files, contact external tracking servers, or pose any risk to the host OS.

## 📦 Setup & Requirements

PhishGuard is written in standard Python 3. It requires **no external libraries** or dependencies to be installed.

1. Ensure Python 3.x is installed on your system.
2. Clone this repository to your local machine.

## 💻 Usage

To scan a suspicious email, pass the path of the email text file to the script via your terminal:

```bash
python phishguard.py "test_emails/fake_phishing.txt"
```

### Example Safe Output

```
[*] Loading email file: test_emails\safe_email.txt
[+] File loaded successfully. Analyzing content...

--- Step 1: Psychological Manipulation Check ---
[🗸] No overt manipulation keywords detected.

--- Step 2: Malicious Link Extractor ---
[i] Extracted 1 link(s):
    -> https://wiki.yourcompany.com/projects/app-design
[🗸] URLs appear structurally safe.

================================================
              FINAL THREAT REPORT               
================================================
Threat Score: 0/100 (SAFE)
```

### Example Malicious Output

```
[*] Loading email file: test_emails\fake_phishing.txt
[+] File loaded successfully. Analyzing content...

--- Step 1: Psychological Manipulation Check ---
[!] Found 3 suspicious keywords designed to create urgency/fear.
    - 'urgent'
    - 'verify your account'
    - 'suspended'

--- Step 2: Malicious Link Extractor ---
[i] Extracted 1 link(s):
    -> http://bit.ly/secure-paypal-login-832
[!] Malicious indicators found in URLs!
    URL: http://bit.ly/secure-paypal-login-832
         - URL Shortener found hiding real destination (bit.ly)
         - Connection is not secure (HTTP)

================================================
              FINAL THREAT REPORT               
================================================
Threat Score: 100/100 (HIGH RISK - PHISHING DETECTED)

Key Indicators:
  - Psychological Urgency (45 points)
  - Dangerous URL structures (40 points)
```

## 🏗️ Project Architecture

*   `phishguard.py`: The core engine containing the analyzer classes and regex structures.
*   `test_emails/`: Directory containing curated examples of both safe internal communications and blatant credential-harvesting phishing attempts for testing purposes.

## 🎓 Educational Purpose

This project is built and maintained as part of a formal Cybersecurity Internship program to demonstrate applied knowledge of social engineering defense, Python tool development, and heuristic malware analysis. It is completely safe for deployment.
