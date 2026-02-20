import { Command } from 'commander';
import chalk from 'chalk';
import { loadConfig, setConfig, saveConfig } from './config.js';
import { suggestSearch } from './api.js';

const program = new Command();

program
  .name('microsoft-autosuggest')
  .description('CLI for Microsoft Cognitive Services AutoSuggest API')
  .version('1.0.0');

// Configure command
program
  .command('configure')
  .description('Configure API credentials and settings')
  .option('--api-key <key>', 'Microsoft Cognitive Services API key')
  .option('--base-url <url>', 'API base URL')
  .option('--market <market>', 'Market code (e.g., en-US, fr-FR)')
  .action((options) => {
    if (options.apiKey) setConfig('apiKey', options.apiKey);
    if (options.baseUrl) setConfig('baseUrl', options.baseUrl);
    if (options.market) setConfig('market', options.market);

    console.log(chalk.green('✓ Configuration saved'));
    console.log('\nCurrent configuration:');
    const config = loadConfig();
    console.log(JSON.stringify({
      baseUrl: config.baseUrl,
      market: config.market,
      apiKey: config.apiKey ? '***' + config.apiKey.slice(-4) : 'Not set'
    }, null, 2));
  });

// Suggest command
program
  .command('suggest <query>')
  .description('Get search suggestions for a query')
  .option('--market <market>', 'Market code (e.g., en-US)')
  .option('--safe-search <level>', 'Safe search level: Off, Moderate, Strict')
  .option('--json', 'Output raw JSON response')
  .action(async (query, options) => {
    try {
      const result = await suggestSearch(query, {
        market: options.market,
        safeSearch: options.safeSearch
      });

      if (options.json) {
        console.log(JSON.stringify(result, null, 2));
      } else {
        console.log(chalk.blue('Search Suggestions:'));
        if (result.suggestionGroups) {
          result.suggestionGroups.forEach(group => {
            group.searchSuggestions?.forEach(suggestion => {
              console.log(`  • ${suggestion.displayText}`);
            });
          });
        }
      }
    } catch (error) {
      console.error(chalk.red('✗ Error:'), error.message);
      process.exit(1);
    }
  });

// Config show command
program
  .command('config:show')
  .description('Show current configuration')
  .action(() => {
    const config = loadConfig();
    console.log(JSON.stringify({
      baseUrl: config.baseUrl,
      market: config.market,
      apiKey: config.apiKey ? '***' + config.apiKey.slice(-4) : 'Not set'
    }, null, 2));
  });

export default function() {
  program.parse();
}
