// Telegram Simulator Logic
const chatMessages = document.getElementById('chat-messages');
const simInput = document.getElementById('sim-input');

function appendMessage(sender, text, isAscii = false, extraHtml = '') {
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;
    
    if (isAscii) {
        msgDiv.innerHTML = `<span class="msg-text">${text}</span>${extraHtml}`;
    } else {
        msgDiv.innerHTML = `<span class="msg-text">${text}</span>`;
    }
    
    chatMessages.appendChild(msgDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return msgDiv;
}

function showTypingIndicator() {
    const indicatorDiv = document.createElement('div');
    indicatorDiv.className = 'message bot typing';
    indicatorDiv.innerHTML = `
        <div class="typing-indicator">
            <span></span>
            <span></span>
            <span></span>
        </div>
    `;
    chatMessages.appendChild(indicatorDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    return indicatorDiv;
}

function triggerSimMsg(text) {
    simInput.value = text;
    sendSimInput();
}

function sendSimInput() {
    const text = simInput.value.trim();
    if (!text) return;
    
    // User message
    appendMessage('user', text);
    simInput.value = '';
    
    // Typing indicator
    const typingIndicator = showTypingIndicator();
    
    setTimeout(() => {
        // Remove typing indicator
        typingIndicator.remove();
        
        // Handle command responses
        const lowerText = text.toLowerCase();
        
        if (lowerText === '/greet') {
            const dateStr = new Date().toISOString().split('T')[0];
            const timeStr = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
            const greetMsg = `Greetings, winmastt!, Server and client status: <br>
🟢 Server [Online] | 🟢 GamingPC [Online]<br>
🌦️ Weather: 18°C, Partly Cloudy in Kyiv.<br>
📅 Today is ${dateStr} | ⏰ Time: ${timeStr}`;
            
            const asciiCloud = `
<pre class="ascii-cloud">
      _.-'''''''-._     windOS Assist Info
    .'  .---.      '.   ------------------
   /   (     )       \\  Server CPU: AMD Ryzen 5
   |  (  .---'       |  Client CPU: Intel i7-12700K
   \\   (________)    /  Client GPU: NVIDIA RTX 4070
    '.             .'   Uptime: 1 day, 4 hours
      '-._______.-'     Uptime Server: 5 days
</pre>
            `;
            appendMessage('bot', greetMsg, true, asciiCloud);
            
        } else if (lowerText === '/screenshot') {
            appendMessage('bot', `📸 Requested screenshot from GamingPC... Uploading screen snapshot.`);
            // Show typing indicator again for upload delay
            const uploadingIndicator = showTypingIndicator();
            setTimeout(() => {
                uploadingIndicator.remove();
                // Render a mock screenshot using inline CSS styling
                const mockScreenHtml = `
                    <div style="margin-top: 10px; border-radius: 8px; overflow: hidden; border: 1px solid rgba(255,255,255,0.1); background-color: #1e1e1e; font-family: monospace; padding: 12px; font-size: 0.8rem; color: #a3e635; box-shadow: 0 4px 15px rgba(0,0,0,0.5);">
                        <div style="display: flex; justify-content: space-between; border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 6px; margin-bottom: 6px; color: #9ca3af;">
                            <span>🖥️ GamingPC Desktop Capture</span>
                            <span>1920x1080</span>
                        </div>
                        <div style="color: #60a5fa;">[Active Window] Visual Studio Code - windOS-Assist</div>
                        <div style="color: #6b7280; margin-top: 4px;">&gt; python setup.py</div>
                        <div style="color: #34d399;">[SUCCESS] Agentic setup process initialized...</div>
                        <div style="color: #eab308; margin-top: 4px;">Voltage logs: 1.21V | Fan duty: 40%</div>
                    </div>
                `;
                appendMessage('bot', `✅ Screenshot captured successfully from GamingPC:`, true, mockScreenHtml);
            }, 1200);
            
        } else if (lowerText === '/sysinfo') {
            const stats = `📊 <b>GamingPC Metrics:</b><br>
🖥️ CPU: 24% load | Temp: 58°C<br>
🎮 GPU: 12% load | Temp: 52°C<br>
💾 RAM: 14.2 GB / 32 GB (44%)<br>
⚡ Power Monitor: ~140W (Voltage: 1.21V)<br>
🟢 Status: Healthy (Operational)`;
            appendMessage('bot', stats);
            
        } else if (lowerText.includes('gpu health') || lowerText.includes('gpu')) {
            const gpuHealth = `🤖 <b>AI GPU Diagnostics:</b><br>
I analyzed GamingPC GPU (NVIDIA GeForce RTX 4070):<br>
• Current voltage is <b>1.05V</b> (within normal bounds).<br>
• Temperature is <b>52°C</b>.<br>
• Fan Speed duty cycle is 35% (Quiet).<br>
• VRAM usage: 3.4GB / 12GB.<br>
• Recommendation: Hardware health is 100%. No intervention required.`;
            appendMessage('bot', gpuHealth);
            
        } else if (lowerText.includes('wake') || lowerText.includes('wol') || lowerText.includes('turn on')) {
            appendMessage('bot', `📡 Broadcasting Wake-on-LAN magic packet to GamingPC...`);
            const wolIndicator = showTypingIndicator();
            setTimeout(() => {
                wolIndicator.remove();
                appendMessage('bot', `🟢 Magic packet sent. GamingPC has responded to ping and is now Online!`);
            }, 1500);
            
        } else {
            // General AI conversation fallback
            const replies = [
                `🤖 I am ready. You can ask me to run tasks on your machine, check GPU health, or broadcast WoL packets. Let me know what you need!`,
                `🤖 Got it! I will supervise that task. If it requires bash execution, I can run it safely on your Linux server or windows client.`,
                `🤖 Current system status: all daemons operational. Type /sysinfo to see full metrics or ask me specific questions about hardware load.`
            ];
            const randomReply = replies[Math.floor(Math.random() * replies.length)];
            appendMessage('bot', randomReply);
        }
    }, 1000);
}


// Terminal Emulator Logic
const termOutput = document.getElementById('term-output');
const termInput = document.getElementById('term-input');

function appendTermLine(text, className = '') {
    const p = document.createElement('p');
    p.className = `term-line ${className}`;
    p.textContent = text;
    // Insert before the prompt line
    const promptLine = termOutput.querySelector('.prompt-line');
    termOutput.insertBefore(p, promptLine);
    termOutput.scrollTop = termOutput.scrollHeight;
}

function handleTermCommand() {
    const cmd = termInput.value.trim();
    if (!cmd) return;
    
    // Show entered command in terminal
    const promptLine = termOutput.querySelector('.prompt-line');
    const userLine = document.createElement('div');
    userLine.className = 'prompt-line';
    userLine.innerHTML = `
        <span class="prompt-prefix">winmastt@windos-client:~$</span>
        <span style="color: #34d399;">${cmd}</span>
    `;
    termOutput.insertBefore(userLine, promptLine);
    termInput.value = '';
    
    // Command Parser
    const lowerCmd = cmd.toLowerCase();
    
    if (lowerCmd === 'help') {
        appendTermLine('Available commands:', 'info');
        appendTermLine('  help       - Display this help message');
        appendTermLine('  greet      - Display system greeting, status, and weather info');
        appendTermLine('  sysinfo    - Query CPU, GPU, memory, and voltage specifications');
        appendTermLine('  screenshot - Capture and save client desktop snapshot');
        appendTermLine('  ping       - Ping local WebSocket tunnel server');
        appendTermLine('  clear      - Clear the terminal screen');
        
    } else if (lowerCmd === 'greet') {
        const dateStr = new Date().toISOString().split('T')[0];
        const timeStr = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
        appendTermLine(`Greetings, winmastt!`, 'welcome');
        appendTermLine(`Server and client status: 🟢 Server [Online] | 🟢 GamingPC [Online]`);
        appendTermLine(`Weather in Kyiv: 18°C, Partly Cloudy (Low GPS Sensitivity Mode active)`);
        appendTermLine(`Today is ${dateStr} | Time: ${timeStr} 24h`);
        
    } else if (lowerCmd === 'sysinfo') {
        appendTermLine('--- CLIENT SYSTEM DIAGNOSTICS ---', 'info');
        appendTermLine('Processor: Intel Core i7-12700K (12 Cores / 20 Threads) @ 3.60GHz');
        appendTermLine('GPU: NVIDIA GeForce RTX 4070 (12GB GDDR6X)');
        appendTermLine('Memory: 32.0 GB DDR5 RAM');
        appendTermLine('OS Name: Microsoft Windows 11 Pro 64-bit');
        appendTermLine('Voltage: 1.21V | Power Draw: 140W | Temperature: 58°C');
        
    } else if (lowerCmd === 'screenshot') {
        appendTermLine('[INFO] Initializing screen capture handler on desktop...');
        appendTermLine('[SUCCESS] Screen snapshot saved to: C:\\windos_assist_capture.png', 'welcome');
        
    } else if (lowerCmd === 'ping') {
        appendTermLine('PING windos-server-bridge (185.220.101.4) 56(84) bytes of data.');
        appendTermLine('64 bytes from 185.220.101.4: icmp_seq=1 ttl=64 time=4.32 ms');
        appendTermLine('64 bytes from 185.220.101.4: icmp_seq=2 ttl=64 time=4.11 ms');
        appendTermLine('--- windos-server-bridge ping statistics ---');
        appendTermLine('2 packets transmitted, 2 received, 0% packet loss, time 1002ms');
        
    } else if (lowerCmd === 'clear') {
        // Clear all except prompt line
        const lines = termOutput.querySelectorAll('.term-line, .prompt-line:not(:last-child)');
        lines.forEach(l => l.remove());
        appendTermLine('Welcome to windOS Assist interactive web shell.', 'welcome');
        appendTermLine("Type 'help' to see list of valid commands.");
        
    } else {
        appendTermLine(`bash: command not found: ${cmd}`, 'error');
    }
    
    termOutput.scrollTop = termOutput.scrollHeight;
}

// Keep terminal input focused when clicking body of terminal
document.querySelector('.terminal-container').addEventListener('click', () => {
    termInput.focus();
});
