export function setupTerminal() {
    const input = document.getElementById('terminalInput');
    const output = document.getElementById('terminalOutput');
    
    if (!input || !output) return;

    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            const command = input.value.trim().toLowerCase();
            if (command === '') return;
            
            // Masukin prompt yang diketik user
            output.insertAdjacentHTML('beforeend', `<span class="text-miku font-bold">guest@takayuki:~$</span> ${command}\n`);
            
            // Proses command-nya
            processCommand(command, output);
            
            // Kosongin input & paksa scroll ke bawah (delay 10ms biar aman)
            input.value = '';
            setTimeout(() => {
                // Cara paling barbar biar dia fokus nendang layar ke paling bawah
                input.scrollIntoView({ behavior: "smooth", block: "end" });
            }, 10);
        }
    });
}

function processCommand(cmd, output) {
    let response = '';
    switch(cmd) {
        case 'help':
            response = `Available commands:\n  <span class="text-white">whoami</span>    - Display current user identity\n  <span class="text-white">neofetch</span>  - Show system information\n  <span class="text-white">clear</span>     - Clear terminal output\n  <span class="text-white">exit</span>      - Close terminal\n\n`;
            break;
        case 'clear':
            output.innerHTML = ''; // Ini beneran buat ngosongin layar
            return;
        case 'exit':
            window.toggleSudo();
            return;
        case 'whoami':
            response = `<span class="text-galaxy font-bold">Alias:</span> Sixth Serenade\n<span class="text-galaxy font-bold">Role:</span> Hybrid Developer & Threat Hunter\n<span class="text-galaxy font-bold">Status:</span> Connected.\n\n`;
            break;
        case 'neofetch':
            response = `
<div class="flex flex-col md:flex-row gap-4 my-2">
<div class="text-miku hidden md:block leading-tight">
          /:-------------:\\
       :-------------------::
     :-----------<span class="text-white">/shhOHbmp</span>---:\\
   /-----------<span class="text-white">omMMMNNNMMD</span>  ---:
  :-----------<span class="text-white">sMMMMNMNMND</span>    ---:
 :-----------<span class="text-white">:MMMdP-------</span>    ---\\
,------------<span class="text-white">:MMMd--------</span>    ---:
:------------<span class="text-white">:MMMd-------</span>    .---:
:-----------<span class="text-white">/MMMd------</span>    .---:
 \\-----------<span class="text-white">mMMNd----</span>   .---:
  \\----------<span class="text-white">sMMMMNd</span>   .---/
    :---------<span class="text-white">/oMM/</span>  .---:
      :-------<span class="text-white">...</span> .---:
        \\-----------/
</div>
<div>
<span class="text-white font-bold">guest</span>@<span class="text-galaxy font-bold">takayuki</span>
-----------------
<span class="text-miku font-bold">OS</span>: Kali Linux x86_64
<span class="text-miku font-bold">Host</span>: Custom Desktop PC
<span class="text-miku font-bold">CPU</span>: AMD Ryzen 7 9700X
<span class="text-miku font-bold">Monitors</span>: KTC 34" Curved + KTC 27" (Vertical)
<span class="text-miku font-bold">Desk</span>: Custom L-shaped with RGB + Mechanical Keyboard + Mechanical Mouse
<span class="text-miku font-bold">Location</span>: Tokyo, Japan
</div>
</div>\n`;
            break;
        default:
            response = `<span class="text-red-500">bash: ${cmd}: command not found</span>\n\n`;
    }
    
    // Taruh responnya ke layar
    output.insertAdjacentHTML('beforeend', response);
}