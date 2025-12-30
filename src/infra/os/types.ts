export type RunCmdInput = {
    cmd: string;
    logFunc: (cmd: string) => void;
    
}

export type RunCmdOutput = {
    stdout: string;
    stderr: string;
    mdOutput: string;
    exceed: boolean;
    
}

