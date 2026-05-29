import pc = require('picocolors');

export const NexLogger = {
  info: (msg: string) => {
    console.log(`${pc.blue('ℹ')} ${pc.dim(msg)}`);
  },
  
  success: (msg: string) => {
    console.log(`${pc.green('✔')} ${pc.bold(pc.green(msg))}`);
  },

  error: (msg: string) => {
    console.log(`${pc.red('✖')} ${pc.bold(pc.bgRed(' ERROR '))} ${pc.red(msg)}`);
  },

  hotReload: (profile: string) => {
    console.log(`${pc.cyan('🔄')} [${pc.cyan('Hot-Reload')}] Mounted profile: ${pc.bold(`/api/${profile}`)}`);
  },

  http: (method: string, url: string, statusCode: number) => {
    const timestamp = new Date().toLocaleTimeString();
    
    let methodTag = method;
    if (method === 'GET') methodTag = pc.bold(pc.green(' GET '));
    else if (method === 'POST') methodTag = pc.bold(pc.yellow(' POST '));
    else if (method === 'PUT' || method === 'PATCH') methodTag = pc.bold(pc.blue(' PUT '));
    else if (method === 'DELETE') methodTag = pc.bold(pc.red(' DEL '));

    let statusStr = statusCode.toString();
    if (statusCode >= 200 && statusCode < 300) statusStr = pc.green(statusStr);
    else if (statusCode >= 400) statusStr = pc.red(statusStr);

    console.log(
      `${pc.dim(`[${timestamp}]`)} ${methodTag} ${pc.white(url)} ➔ Status: ${statusStr}`
    );
  },

  banner: (port: string | number) => {
    console.clear();
    console.log(pc.magenta("\n  _  _            ___              _ "));
    console.log(pc.magenta(" | \\| | ___ __ __| __|__ _ _ _  __| |"));
    console.log(pc.magenta(" | .` |/ -_)\\ \\ /| _|/ _` | '_|/ _` |"));
    console.log(pc.magenta(" |_|\\_|\\___|/_\\_\\|_| \\__,_|_|  \\__,_|"));
    console.log(pc.dim(" ─────────────────────────────────────────"));
    console.log(` 🚀 Engine Status: ${pc.bold(pc.green('ONLINE'))}`);
    console.log(` 🌐 Gateway Port : ${pc.bold(pc.cyan(port))}`);
    console.log(` 📂 Drop-zone     : ${pc.dim('./db/')}`);
    console.log(pc.dim(" ─────────────────────────────────────────\n"));
  }
};