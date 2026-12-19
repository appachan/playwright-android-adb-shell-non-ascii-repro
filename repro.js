const { _android: android } = require('playwright');

(async () => {
  const [device] = await android.devices();
  for (const cmd of ['echo hello', 'echo こんにちは', 'echo café', 'echo 😀'])
    console.log(JSON.stringify(cmd), '->', JSON.stringify((await device.shell(cmd)).toString()));
  await device.close();
})();
