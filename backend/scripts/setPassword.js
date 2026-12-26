// Run "npm run set-password" in the backend folder.
// It asks for a username and password and prints the settings to copy.
// The password itself is never saved or shown.
const crypto = require('crypto');
const readline = require('readline');
const bcrypt = require('bcryptjs');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const write = rl._writeToOutput.bind(rl);
let hidden = false;
rl._writeToOutput = (text) => { if (!hidden) write(text); };
const ask = (question, hide) => new Promise((resolve) => {
  rl.question(question, (answer) => {
    if (hide) { hidden = false; process.stdout.write('\n'); }
    resolve(answer);
  });
  hidden = Boolean(hide);
});

(async () => {
  const username = (await ask('Admin username: ')).trim();
  if (!username) throw new Error('The username cannot be empty.');
  const password = await ask('New password (at least 12 characters, not shown while typing): ', true);
  if (password.length < 12) throw new Error('Use at least 12 characters.');
  if (Buffer.byteLength(password) > 72) throw new Error('Use a shorter password (72 characters at most).');
  if ((await ask('Type the password again: ', true)) !== password) throw new Error('The two passwords do not match.');

  console.log('\nAdd these three settings in Render (Environment) and in backend/.env:\n');
  console.log('ADMIN_USERNAME=' + username);
  console.log('ADMIN_PASSWORD_HASH=' + (await bcrypt.hash(password, 12)));
  console.log('ADMIN_TOKEN_SECRET=' + crypto.randomBytes(48).toString('hex'));
  console.log('\nKeep them private: do not put them in GitHub, the website or the utility.');
  rl.close();
})().catch((error) => {
  console.error('\n' + error.message);
  rl.close();
  process.exitCode = 1;
});
