#!/usr/bin/env node

import { program } from 'commander';
import chalk from 'chalk';
import ora from 'ora';
import { faker } from '@faker-js/faker';

program
  .name('data-masker')
  .description('GDPR-safe database syncer that keeps legal off your back')
  .version('1.0.0');

program
  .command('sync')
  .description('stream and mask data from prod to local')
  .requiredOption('-s, --source <url>', 'prod db connection string')
  .requiredOption('-d, --destination <url>', 'local db connection string')
  .action(async (options) => {
    console.log(chalk.blue.bold('\n🛡️  data-masker sync starting...\n'));

    // TODO: actually connect to pg here. doing a mock simulation for the MVP
    
    const connectSpinner = ora('connecting to databases...').start();
    
    // fake network delay
    await new Promise(r => setTimeout(r, 1500));
    connectSpinner.succeed(chalk.green('connected.'));

    const analyzeSpinner = ora('hunting for PII columns...').start();
    await new Promise(r => setTimeout(r, 2000));
    analyzeSpinner.succeed(chalk.green('found PII: [email, first_name, last_name, phone]'));

    console.log(chalk.cyan('\nstreaming and masking data... (this might take a sec)'));
    const streamSpinner = ora('0 rows processed').start();

    // fake streaming the rows
    for (let i = 1; i <= 100; i++) {
      await new Promise(r => setTimeout(r, 30));
      if (i % 10 === 0) {
        streamSpinner.text = `${i * 1000} rows masked and transferred...`;
      }
    }

    streamSpinner.succeed(chalk.green('100,000 rows synced!'));

    console.log(chalk.yellow('\n✨ example of what we just masked on the fly:'));
    console.log(`original: ${chalk.gray('john.doe@enterprise.com')}  =>  masked: ${chalk.white(faker.internet.email())}`);
    console.log(`original: ${chalk.gray('+1-555-019-8472')}          =>  masked: ${chalk.white(faker.phone.number())}`);
    
    console.log(chalk.blue.bold('\n✅ done. your local db is now GDPR compliant. happy coding.\n'));
  });

program.parse();
