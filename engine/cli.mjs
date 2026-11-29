import { check, generate, workflowPlan } from './project.mjs';

try {
  const [command, mode] = process.argv.slice(2);
  switch (command) {
    case 'check': {
      const result = check();
      console.log(`${result.name} ${result.version} · ${result.references} references · ${result.workflows} workflows`);
      break;
    }
    case 'generate':
      console.log(`Generated ${generate()} workflow and agent files`);
      break;
    case 'plan': {
      const plan = workflowPlan(mode);
      console.log(`${plan.description}\n\n${plan.steps}\n\n${plan.references.join(', ')}`);
      break;
    }
    default:
      throw new Error('Usage: node engine/cli.mjs <check|generate|plan> [design|build|refine|review|performance]');
  }
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
