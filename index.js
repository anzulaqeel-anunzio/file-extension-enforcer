// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

/*
 * Developed for Anunzio International by Anzul Aqeel
 * Contact +971545822608 or +971585515742
 */

const core = require('@actions/core');
const github = require('@actions/github');
const minimatch = require('minimatch');
const path = require('path');

async function run() {
    try {
        const token = core.getInput('token');
        const extensionsInput = core.getInput('extensions');
        const mode = core.getInput('mode').toLowerCase();
        const pathPattern = core.getInput('path_pattern');

        const extensions = extensionsInput.split(',').map(e => e.trim().toLowerCase()).filter(e => e.length > 0);
        const octokit = github.getOctokit(token);
        const { owner, repo, number } = github.context.issue;

        if (!number) {
            console.log('Not a PR. Skipping.');
            return;
        }

        console.log(`Mode: ${mode}`);
        console.log(`Extensions: ${extensions.join(', ')}`);
        console.log(`Path Pattern: ${pathPattern}`);

        const { data: files } = await octokit.rest.pulls.listFiles({
            owner,
            repo,
            pull_number: number,
            per_page: 100 // Pagination might be needed for huge PRs
        });

        let failed = false;

        for (const file of files) {
            if (!minimatch(file.filename, pathPattern)) {
                continue; // Skip files not matching pattern
            }

            const ext = path.extname(file.filename).toLowerCase();

            let valid = true;
            if (mode === 'blacklist') {
                if (extensions.includes(ext)) {
                    valid = false;
                    console.error(`  [FAIL] ${file.filename} has forbidden extension ${ext}`);
                }
            } else if (mode === 'whitelist') {
                if (!extensions.includes(ext)) {
                    valid = false;
                    console.error(`  [FAIL] ${file.filename} has invalid extension ${ext}`);
                }
            }

            if (!valid) failed = true;
        }

        if (failed) {
            core.setFailed(`File extension check failed.`);
        } else {
            console.log('All files passed extension check.');
        }

    } catch (error) {
        core.setFailed(error.message);
    }
}

run();

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel
