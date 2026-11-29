function luminance(hex) {
  if (!/^#?[\da-f]{3}$|^#?[\da-f]{6}$/i.test(hex ?? '')) {
    throw new Error('Enter two opaque RGB hex colors such as #123 or #112233.');
  }

  let digits = hex.replace(/^#/, '');
  if (digits.length === 3) digits = [...digits].map((digit) => digit.repeat(2)).join('');

  const channels = digits.match(/../g).map((channel) => {
    const srgb = parseInt(channel, 16) / 255;
    return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
  });
  const [red, green, blue] = channels;
  return red * 0.2126 + green * 0.7152 + blue * 0.0722;
}

try {
  const [foreground, background, minimum = '4.5', ...extra] = process.argv.slice(2);
  const threshold = Number(minimum);
  if (extra.length || minimum.trim() === '' || !Number.isFinite(threshold) || threshold < 1 || threshold > 21) {
    throw new Error('Provide a minimum contrast ratio between 1 and 21.');
  }

  const a = luminance(foreground);
  const b = luminance(background);
  const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
  const passes = ratio >= threshold;
  console.log(`${foreground} on ${background}: ${ratio.toFixed(3)}:1 (${passes ? 'passes' : 'below'} ${threshold}:1)`);
  process.exitCode = passes ? 0 : 1;
} catch (error) {
  console.error(`${error.message}\nUsage: node contrast.mjs <foreground> <background> [minimum]`);
  process.exitCode = 2;
}
