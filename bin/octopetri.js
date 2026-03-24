#!/usr/bin/env node

const command = process.argv[2];

switch (command) {
  case 'init': {
    const { init } = await import('../src/cli/init.js');
    await init(process.cwd());
    break;
  }
  case 'tick': {
    const { tick } = await import('../src/tick.js');
    await tick({ root: process.cwd() });
    break;
  }
  case 'status': {
    const { status } = await import('../src/cli/status.js');
    await status(process.cwd());
    break;
  }
  default:
    console.log(`octopetri — Darwinian experiment evolution

Usage:
  octopetri init      Scaffold .petri/ in the current project
  octopetri tick      Run one tick of the behaviour tree
  octopetri status    Show current petri loop state
`);
    if (command) {
      console.error(`Unknown command: ${command}`);
      process.exit(1);
    }
}
