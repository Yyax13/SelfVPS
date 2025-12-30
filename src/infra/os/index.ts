import { exec } from "child_process";
import { RunCmdInput, RunCmdOutput } from "./types.ts";

/*
If output exeeds limit, return sliced values & output and exceed is true
*/
export default async function runCmd({ cmd, logFunc = () => { return; } }: RunCmdInput): Promise<RunCmdOutput> {
    let out: string = "";
    let stdo: string = "";
    let stde: string = "";
    let ex: boolean = false;
    
    exec(cmd, async (error, stdout, stderr) => {
        if (error) {
            stderr += "\n\nERROR: " + error;
            
        };
        
        if (stdout.length > 3500 || stderr.length > 3500) {
            stdout = stdout.slice(0,350) + " [...] " + stdout.slice(stdout.length - 350, stdout.length)
            stderr = stderr.slice(0,350) + " [...] " + stderr.slice(stderr.length - 350, stderr.length)
            ex = true
            
        }
        
        let reply = `
# STDOUT:

\`\`\`
${stdout}
\`\`\`

`;
        
        if (stderr) {
            reply += `
# STDERR:

\`\`\`
${stderr}
\`\`\`
`
        };
        
        logFunc(cmd);
        
        out = reply;
        console.log(out);
        stdo = stdout;
        stde = stderr;
    
    });
    
    console.log(out);
    const returning = {
        mdOutput: out,
        stderr: stde,
        stdout: stdo,
        exceed: ex
        
    }
    
    console.log(JSON.stringify(returning, null, 4))
    return returning 
    
}