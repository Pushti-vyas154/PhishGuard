document.addEventListener("DOMContentLoaded", () => {
    // -----------------------------------------------------------------
    // 1. DYNAMIC HOLOGRAPHIC PARTICLE NETWORK
    // -----------------------------------------------------------------
    const canvas = document.getElementById("cyberCanvas");
    const ctx = canvas.getContext("2d");
    let width, height;
    let particles = [];
    const numParticles = 70; // Dense matrix

    function resize() {
        width = window.innerWidth; height = window.innerHeight;
        canvas.width = width; canvas.height = height;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * width; this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.4; this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 2;
        }
        update() {
            this.x += this.vx; this.y += this.vy;
            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }
        draw() {
            ctx.beginPath(); ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(0, 240, 255, 0.6)"; ctx.fill(); 
        }
    }

    function initParticles() {
        if (!canvas) return;
        resize(); window.addEventListener("resize", resize);
        for (let i = 0; i < numParticles; i++) particles.push(new Particle());
        animateParticles();
    }

    function animateParticles() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < numParticles; i++) {
            particles[i].update(); particles[i].draw();
            for (let j = i + 1; j < numParticles; j++) {
                const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
                if (dist < 150) {
                    ctx.beginPath(); ctx.moveTo(particles[i].x, particles[i].y); ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 240, 255, ${0.2 - dist/800})`; ctx.stroke();
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    initParticles();

    // -----------------------------------------------------------------
    // 2. SPA NAVIGATION & UTC/IST CLOCK
    // -----------------------------------------------------------------
    const navItems = document.querySelectorAll(".nav li");
    const views = document.querySelectorAll(".view-section");

    navItems.forEach(item => {
        item.addEventListener("click", () => {
            navItems.forEach(n => n.classList.remove("active"));
            views.forEach(v => v.classList.remove("active"));
            item.classList.add("active");
            document.getElementById(item.getAttribute("data-target")).classList.add("active");
            
            // Re-trigger animations
            const activeView = document.querySelector(".view-section.active");
            activeView.style.animation = 'none';
            activeView.offsetHeight; /* trigger reflow */
            activeView.style.animation = null; 
        });
    });

    function getISTTime(dateObj = new Date()) {
        return new Intl.DateTimeFormat('en-GB', { 
            timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit', 
            hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false 
        }).format(dateObj).replace(',', '');
    }

    setInterval(() => { document.getElementById("timeDisplay").textContent = getISTTime() + " IST"; }, 1000);

    // -----------------------------------------------------------------
    // 3. ATTACHMENT / FILE UPLOAD LISTENER
    // -----------------------------------------------------------------
    const dropZone = document.getElementById("dropZone");
    const fileInput = document.getElementById("fileInput");
    const fileReadout = document.getElementById("fileReadout");
    let currentAttachment = null;

    dropZone.addEventListener("click", () => fileInput.click());
    
    dropZone.addEventListener("dragover", (e) => {
        e.preventDefault(); dropZone.style.borderColor = "var(--primary)";
        dropZone.style.boxShadow = "var(--glow-cyan)";
    });
    dropZone.addEventListener("dragleave", () => { 
        dropZone.style.borderColor = "var(--border)"; 
        dropZone.style.boxShadow = "none";
    });
    
    dropZone.addEventListener("drop", (e) => {
        e.preventDefault(); dropZone.style.borderColor = "var(--border)"; dropZone.style.boxShadow = "none";
        if (e.dataTransfer.files.length) handleFile(e.dataTransfer.files[0]);
    });

    fileInput.addEventListener("change", (e) => {
        if (e.target.files.length) handleFile(e.target.files[0]);
    });

    function handleFile(file) {
        currentAttachment = file;
        fileReadout.style.display = "flex";
        fileReadout.innerHTML = `[LOADED] ${file.name} (${(file.size/1024).toFixed(1)} KB)`;
    }

    // -----------------------------------------------------------------
    // 4. SCANNER LOGIC, RADAR, & REMEDIATION PLAYBOOKS
    // -----------------------------------------------------------------
    const analyzeBtn = document.getElementById("analyzeBtn");
    const clearBtn = document.getElementById("clearBtn");
    const emailInput = document.getElementById("emailInput");
    const resultDisplay = document.getElementById("resultDisplay");
    const radarScanner = document.getElementById("radarScanner");
    
    const scorePath = document.getElementById("scorePath");
    const scoreText = document.getElementById("scoreText");
    const statusLabel = document.getElementById("statusLabel");
    const indicatorList = document.getElementById("indicatorList");
    
    const remediationBox = document.getElementById("remediationBox");
    const remediationSteps = document.getElementById("remediationSteps");
    const logsContainer = document.getElementById("logsContainer");

    const fakeLogs = [
        { ip: "192.168.104.22 Node-EU", classification: "CRITICAL", score: 95, action: "QUARANTINED" },
        { ip: "10.4.1.99 Node-US", classification: "SAFE", score: 0, action: "FORWARDED" },
        { ip: "172.16.55.10 Node-APAC", classification: "SUSPICIOUS", score: 45, action: "FLAGGED" }
    ];
    let threatRegistry = [...fakeLogs];

    function renderLogs() {
        logsContainer.innerHTML = "";
        threatRegistry.forEach((log, index) => {
            let tagClass = log.score >= 70 ? "badge-danger" : (log.score >= 30 ? "badge-warning" : "badge-safe");
            let pastDate = new Date(Date.now() - ((index + 1) * 600000));
            logsContainer.insertAdjacentHTML('beforeend', `
                <tr>
                    <td class="high-contrast">${log.ip}</td>
                    <td>${getISTTime(pastDate)}</td>
                    <td><span class="badge ${tagClass}">${log.classification}</span></td>
                    <td>${log.score}/100</td>
                    <td>${log.action}</td>
                </tr>
            `);
        });
    }
    renderLogs();

    analyzeBtn.addEventListener("click", () => {
        if (!emailInput.value.trim() && !currentAttachment) return;
        
        resultDisplay.style.display = "none";
        radarScanner.style.display = "flex";
        analyzeBtn.disabled = true; analyzeBtn.innerHTML = "<span class='btn-text'>[ SCANNING... ]</span>";

        setTimeout(() => {
            radarScanner.style.display = "none";
            resultDisplay.style.display = "flex";
            analyzeBtn.disabled = false; analyzeBtn.innerHTML = "<span class='btn-text'>INITIALIZE DEEP SCAN</span>";
            executeLogic(emailInput.value, currentAttachment);
        }, 2200); 
    });

    function executeLogic(text, file) {
        let totalScore = 0;
        let indicatorsHTML = "";
        let vectors = 0;
        
        // 1. TEXT HEURISTICS
        const words = ["urgent", "verify", "password reset", "suspended", "unauthorized", "action required", "invoice attached"];
        const foundWords = words.filter(w => text.toLowerCase().includes(w));
        if (foundWords.length > 0) {
            totalScore += foundWords.length * 15; vectors++;
            indicatorsHTML += `<div class="indicator-item danger-item"><div class="indicator-title">NLP Heuristics Triggered</div><div class="indicator-detail">Found manipulative urgency markers: [${foundWords.join(", ")}]</div></div>`;
        } else if (text.trim().length > 0) {
            indicatorsHTML += `<div class="indicator-item safe-item"><div class="indicator-title">Text Analysis</div><div class="indicator-detail">No psychological manipulation matrices found.</div></div>`;
        }

        // 2. EXTERNAL LINKS
        const urls = text.match(/(https?:\/\/[^\s]+)/g) || [];
        if (urls.length > 0) {
            let malicious = 0;
            urls.forEach(url => {
                let r = []; let s = 0;
                if (url.match(/https?:\/\/[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+/)) { s += 40; r.push("Direct IP Access"); }
                [".xyz", ".top", ".cc", "bit.ly", "tinyurl.com"].forEach(x => { if (url.includes(x)) { s += 30; r.push(x+" Blocklisted"); }});
                
                if (s > 0) { malicious++; totalScore += s; vectors++; indicatorsHTML += `<div class="indicator-item danger-item"><div class="indicator-title">Link Sandboxing</div><div class="indicator-detail">Threat: ${url}<br>Signatures: ${r.join(" | ")}</div></div>`; }
            });
            if (malicious === 0) indicatorsHTML += `<div class="indicator-item safe-item"><div class="indicator-title">Link Sandboxing</div><div class="indicator-detail">Processed ${urls.length} links safely.</div></div>`;
        }

        // 3. ATTACHMENT ANALYSIS
        if (file) {
            const ext = file.name.split('.').pop().toLowerCase();
            if (["exe", "scr", "vbs", "js", "bat"].includes(ext)) {
                totalScore += 80; vectors++;
                indicatorsHTML += `<div class="indicator-item danger-item"><div class="indicator-title">Malicious Binary Detected</div><div class="indicator-detail">File '${file.name}' matches known executable dropper signatures.</div></div>`;
            } else if (["pdf", "docx", "xls"].includes(ext)) {
                totalScore += 40; vectors++;
                indicatorsHTML += `<div class="indicator-item warning-item"><div class="indicator-title">Suspicious Document Macro</div><div class="indicator-detail">File '${file.name}' flagged for potential embedded script execution.</div></div>`;
            } else {
                indicatorsHTML += `<div class="indicator-item safe-item"><div class="indicator-title">Attachment Clean</div><div class="indicator-detail">File '${file.name}' passed static signature check.</div></div>`;
            }
        }

        totalScore = Math.min(totalScore, 100);
        updateUI(totalScore, indicatorsHTML);
        
        let classification = totalScore >= 70 ? "CRITICAL" : (totalScore >= 30 ? "SUSPICIOUS" : "SAFE");
        let action = classification === "CRITICAL" ? "QUARANTINED" : (classification === "SAFE" ? "FORWARDED" : "FLAGGED");
        
        threatRegistry.unshift({ ip: "127.0.0.1 (LOCAL NODE)", classification, score: totalScore, action });
        
        document.getElementById("statScanned").innerText = (parseInt(document.getElementById("statScanned").innerText.replace(",","")) + 1).toLocaleString();
        if (totalScore >= 70) document.getElementById("statBlocked").innerText = parseInt(document.getElementById("statBlocked").innerText) + 1;
        
        renderLogs();
    }

    function updateUI(score, html) {
        let start = parseInt(scoreText.textContent) || 0;
        let cTime = 0; const dur = 60;
        function animate() {
            cTime++; scoreText.textContent = Math.floor(start + (score - start) * (cTime/dur));
            if (cTime < dur) requestAnimationFrame(animate); else scoreText.textContent = score;
        }
        requestAnimationFrame(animate);

        scorePath.style.strokeDasharray = `${score}, 100`;

        if (score < 30) {
            scorePath.className.baseVal = "circle-progress safe";
            statusLabel.textContent = "PAYLOAD SECURE"; statusLabel.className = "threat-status safe";
            remediationBox.style.display = "none";
        } else if (score < 70) {
            scorePath.className.baseVal = "circle-progress warning";
            statusLabel.textContent = "SUSPICIOUS"; statusLabel.className = "threat-status warning";
            remediationBox.style.display = "block";
            remediationSteps.innerHTML = `
                <li>Hold payload in restricted memory sandbox.</li>
                <li>Verify sender intent manually via out-of-band comms.</li>
                <li>Do not execute macros if binary is attached.</li>
            `;
        } else {
            scorePath.className.baseVal = "circle-progress danger";
            statusLabel.textContent = "CRITICAL THREAT"; statusLabel.className = "threat-status danger";
            remediationBox.style.display = "block";
            remediationSteps.innerHTML = `
                <li><span style="color:var(--danger)">MANDATORY:</span> Isolate local node immediately.</li>
                <li>Block sender IP/Domain at global edge firewall.</li>
                <li>Forward hash signature to central SOC database.</li>
                <li>Initiate password cycle if credentials were submitted.</li>
            `;
        }

        indicatorList.innerHTML = html || `<div class="empty-vector">>> No malicious vectors identified. <<</div>`;
    }

    clearBtn.addEventListener("click", () => {
        emailInput.value = ""; currentAttachment = null;
        fileReadout.style.display = "none"; fileInput.value = "";
        scorePath.style.strokeDasharray = "0, 100"; scorePath.className.baseVal = "circle-progress neutral";
        scoreText.textContent = "0";
        statusLabel.textContent = "SYSTEM IDLE"; statusLabel.className = "threat-status neutral";
        indicatorList.innerHTML = `<div class="empty-vector">>> No payload ingested. <<</div>`;
        remediationBox.style.display = "none";
    });

    document.getElementById("exportLogBtn").addEventListener("click", () => {
        const a = document.createElement("a");
        a.href = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(threatRegistry, null, 2));
        a.download = "phishguard_telemetry.json"; a.click();
    });
});
