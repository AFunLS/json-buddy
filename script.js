const input = document.getElementById('input');
const output = document.getElementById('output');
const message = document.getElementById('message');
const statusBadge = document.getElementById('statusBadge');
const indentSize = document.getElementById('indentSize');

const sampleJson = {
  tool: 'JSON Buddy',
  features: ['format', 'minify', 'validate', 'copy'],
  privacyFriendly: true,
  details: {
    version: 1,
    browserOnly: true,
    updatedAt: '2026-03-14T00:00:00Z'
  }
};

const setStatus = (type, text, detail = '') => {
  statusBadge.textContent = text;
  statusBadge.className = `status ${type}`;
  message.textContent = detail;
};

const parseInput = () => {
  const raw = input.value.trim();
  if (!raw) {
    throw new Error('Paste JSON into the input box first.');
  }
  return JSON.parse(raw);
};

const writeOutput = (value, statusText, detail) => {
  output.value = value;
  setStatus('success', statusText, detail);
};

document.getElementById('sampleBtn').addEventListener('click', () => {
  input.value = JSON.stringify(sampleJson, null, 2);
  output.value = '';
  setStatus('neutral', 'Sample loaded', 'Loaded example JSON into the input box.');
});

document.getElementById('clearBtn').addEventListener('click', () => {
  input.value = '';
  output.value = '';
  setStatus('neutral', 'Cleared', 'Input and output were cleared.');
});

document.getElementById('formatBtn').addEventListener('click', () => {
  try {
    const parsed = parseInput();
    const spaces = Number(indentSize.value) || 2;
    writeOutput(
      JSON.stringify(parsed, null, spaces),
      'Formatted',
      `Valid JSON formatted with ${spaces}-space indentation.`
    );
  } catch (error) {
    output.value = '';
    setStatus('error', 'Invalid JSON', error.message);
  }
});

document.getElementById('minifyBtn').addEventListener('click', () => {
  try {
    const parsed = parseInput();
    writeOutput(JSON.stringify(parsed), 'Minified', 'Valid JSON minified successfully.');
  } catch (error) {
    output.value = '';
    setStatus('error', 'Invalid JSON', error.message);
  }
});

document.getElementById('validateBtn').addEventListener('click', () => {
  try {
    parseInput();
    output.value = input.value.trim();
    setStatus('success', 'Valid JSON', 'The input parses correctly.');
  } catch (error) {
    output.value = '';
    setStatus('error', 'Invalid JSON', error.message);
  }
});

document.getElementById('copyBtn').addEventListener('click', async () => {
  if (!output.value) {
    setStatus('error', 'Nothing to copy', 'Generate output first, then copy it.');
    return;
  }

  try {
    await navigator.clipboard.writeText(output.value);
    setStatus('success', 'Copied', 'Output copied to your clipboard.');
  } catch (error) {
    setStatus('error', 'Copy failed', 'Clipboard access was blocked by the browser.');
  }
});

input.addEventListener('input', () => {
  setStatus('neutral', 'Ready', 'Choose an action to format, minify, or validate your JSON.');
});

setStatus('neutral', 'Ready', 'Paste JSON into the input box to get started.');
