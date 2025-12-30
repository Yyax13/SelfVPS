import sendMessage from "./discord/handlers/message_send/index.ts";
import startGateway from "./discord/handlers/gateway/index.ts";
import runCmd from "./infra/os/index.ts";
import { trimPrefix } from "./utils/strings.js";

import conf from "../config.json" with { type: "json" };

startGateway({
    token: conf.token,
    intents: (1 << 0) | (1 << 9) | (1 << 12),

    onOp2: () => {
        console.log("IDENTIFY enviado");
        
    },

    onMessageCreate: async (msg) => {
        if (msg.author.id == conf.author) {
            if (String(msg.content).startsWith(conf.prefix)) {
                switch (true) {
                    case String(String(trimPrefix(msg.content, conf.prefix)).trim()).trim().startsWith("cmd"):
                        let cmd = String(trimPrefix(String(trimPrefix(msg.content, conf.prefix)).trim(), "cmd")).trim()
                        if (!cmd) {
                            await sendMessage({ token: conf.token, channelId: msg.channel_id, content: "Eu acho que não posso executar o nada (ou será que posso, afinal, o que é o nada?), tente rodar o cmd com algum argumento (comando a ser executado)", maxRetries: 2, replyTo: msg.id });
                            
                        }
                        
                        const run = await runCmd({
                            cmd: cmd, logFunc: () => {
                                console.log(`[${msg.author.username} - ${msg.channel_id} in ${msg.guild_id}] Ran cmd ${cmd}`);
                            
                            }
                        });
                        
                        if (run.exceed) {
                            await sendMessage({ token: conf.token, channelId: msg.channel_id, content: "O seu débil, isso que você pediu é muito grande (3500+ chars, ou seja, 1 trilionésimo da minhe enorme peça), eu não vou rodar isso nem fudendo, mas pra você não ficar triste, vou enviar o começo e final dessa bomba >:(", maxRetries: 2, replyTo: msg.id });
                            
                        }
                        
                        let reply = `
Ai <@${conf.author}> da peça mastodontica!
Segue resultado do comando \`${cmd}\`:

${run.mdOutput}
                        `;
                        
                        await sendMessage({ token: conf.token, channelId: msg.channel_id, content: reply, maxRetries: 2, replyTo: msg.id });
                        return;
                    
                    case String(String(trimPrefix(msg.content, conf.prefix)).trim()).trim().startsWith("help"):
                        const helpMsg = `
Olá lindo e maravilhoso, gostoso, gatinho e com partes mais intimas largas até demais <@${conf.author}>!
Você pode usar os seguintes comandos:
\`\`\`
- help: Eu vou falar tudo que eu posso fazer com você rsrs...

\`\`\`
`;
                        await sendMessage({ token: conf.token, channelId: msg.channel_id, content: helpMsg, maxRetries: 2, replyTo: msg.id })
                        return;
                        
                    default:
                        await sendMessage({ token: conf.token, channelId: msg.channel_id, content: `Ei, o que você quer comigo? Use ${conf.prefix}help para ver o que consigo fazer com você rsrs...`, maxRetries: 2, replyTo: msg.id })
                        return;
                        
                }
                
            }
              
        }
    
    }
});