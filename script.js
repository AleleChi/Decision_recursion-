
// ================================================================
//  HELPERS
// ================================================================
function show(id, cls) {
  const el = document.getElementById(id);
  el.className = 'result show ' + (cls || '');
}
let isRaining = false;
function setRain(v) {
  isRaining = v;
  document.getElementById('tog-no').className  = 'tog' + (v ? '' : ' on');
  document.getElementById('tog-yes').className = 'tog' + (v ? ' on' : '');
}

// ================================================================
//  D-01 · LEAP YEAR CHECKER
//  Logic: divisible by 4 → leap, UNLESS divisible by 100
//         UNLESS ALSO divisible by 400.
//  Uses if-else chain to show each decision step.
// ================================================================
function leapYear(year) {
  const steps = [];

  if (year % 400 === 0) {
    steps.push(`${year} ÷ 400 = 0 remainder → divisible by 400`);
    steps.push(`Rule: divisible by 400 → LEAP YEAR`);
    return { leap: true, steps };
  }
  steps.push(`${year} ÷ 400 ≠ 0 → not divisible by 400`);

  if (year % 100 === 0) {
    steps.push(`${year} ÷ 100 = 0 remainder → divisible by 100`);
    steps.push(`Rule: divisible by 100 but not 400 → NOT a leap year`);
    return { leap: false, steps };
  }
  steps.push(`${year} ÷ 100 ≠ 0 → not divisible by 100`);

  if (year % 4 === 0) {
    steps.push(`${year} ÷ 4 = 0 remainder → divisible by 4`);
    steps.push(`Rule: divisible by 4, not by 100 → LEAP YEAR`);
    return { leap: true, steps };
  }

  steps.push(`${year} ÷ 4 ≠ 0 → not divisible by 4`);
  steps.push(`Rule: not divisible by 4 → NOT a leap year`);
  return { leap: false, steps };
}

function checkLeapYear() {
  const year = parseInt(document.getElementById('ly-year').value);
  if (!year || year < 1) return;
  const { leap, steps } = leapYear(year);
  document.getElementById('ly-answer').textContent = leap ? `${year} is a Leap Year` : `${year} is not a Leap Year`;
  document.getElementById('ly-reason').textContent = leap ? '366 days — February has 29 days' : '365 days — February has 28 days';
  document.getElementById('ly-trace').innerHTML =
    '<strong>Decision trace:</strong><br>' + steps.map(s => `→ ${s}`).join('<br>');
  show('ly-result', leap ? 'ok' : 'no');
}

// ================================================================
//  D-02 · TICKET PRICING
//  Uses switch-style range logic via if-else if chain.
// ================================================================
function ticketPrice(age) {
  if (age <= 12) {
    return { price: 10, category: 'Child', range: 'age ≤ 12', trace: `Age ${age} ≤ 12 → Child tier` };
  } else if (age <= 17) {
    return { price: 15, category: 'Teenager', range: 'age 13–17', trace: `Age ${age}: 12 < age ≤ 17 → Teenager tier` };
  } else {
    return { price: 20, category: 'Adult', range: 'age ≥ 18', trace: `Age ${age} > 17 → Adult tier` };
  }
}

function checkTicket() {
  const age = parseInt(document.getElementById('tp-age').value);
  if (isNaN(age) || age < 0) return;
  const { price, category, range, trace } = ticketPrice(age);
  document.getElementById('tp-price').textContent = `$${price}`;
  document.getElementById('tp-category').textContent = `${category} (${range})`;
  document.getElementById('tp-trace').innerHTML = `<strong>Decision trace:</strong><br>→ ${trace}<br>→ Price assigned: $${price}`;
  show('tp-result', 'info');
}

// ================================================================
//  D-03 · WEATHER CLOTHING ADVISER
//  Uses nested if-else: temperature band × raining flag.
// ================================================================
function weatherAdvice(temp, raining) {
  let outfit, detail;

  if (temp <= 0) {
    outfit = raining ? 'Heavy coat + waterproof boots' : 'Heavy coat + scarf + gloves';
    detail = raining ? 'Freezing and raining — full winter waterproofs.' : 'Below freezing — layer up completely.';
  } else if (temp <= 10) {
    outfit = raining ? 'Warm jacket + umbrella + boots' : 'Warm jacket + scarf';
    detail = raining ? 'Cold rain — insulated waterproof layer needed.' : 'Cold but dry — a thick jacket and scarf will do.';
  } else if (temp <= 20) {
    outfit = raining ? 'Light jacket + umbrella' : 'Light jacket or hoodie';
    detail = raining ? 'Mild with rain — light jacket and keep an umbrella.' : 'Comfortable — a hoodie or light jacket is enough.';
  } else if (temp <= 30) {
    outfit = raining ? 'T-shirt + umbrella or raincoat' : 'T-shirt + light trousers';
    detail = raining ? 'Warm but rainy — stay cool, carry an umbrella.' : 'Warm and pleasant — light summer clothes.';
  } else {
    outfit = raining ? 'Shorts + light raincoat' : 'Shorts + sunscreen';
    detail = raining ? 'Hot and humid — stay light, bring a rain shell.' : 'Very hot — light clothing and sun protection.';
  }

  return { outfit, detail };
}

function checkWeather() {
  const temp = parseFloat(document.getElementById('wc-temp').value);
  if (isNaN(temp)) return;
  const { outfit, detail } = weatherAdvice(temp, isRaining);
  document.getElementById('wc-outfit').textContent = outfit;
  document.getElementById('wc-detail').textContent = `${temp}°C · ${isRaining ? 'Raining' : 'No rain'} — ${detail}`;
  show('wc-result', 'info');
}

// ================================================================
//  R-01 · FIBONACCI (memoized recursion)
//  Base cases: F(0) = 0, F(1) = 1
//  Recursive:  F(n) = F(n-1) + F(n-2)
//  Memoization converts O(2ⁿ) to O(n) time.
// ================================================================
const fibMemo = {};
function fib(n) {
  if (n === 0) return 0;
  if (n === 1) return 1;
  if (fibMemo[n] !== undefined) return fibMemo[n];
  fibMemo[n] = fib(n - 1) + fib(n - 2);
  return fibMemo[n];
}

function computeFib() {
  const n = parseInt(document.getElementById('fib-n').value);
  if (isNaN(n) || n < 0 || n > 25) return;
  const result = fib(n);
  document.getElementById('fib-value').textContent = `F(${n}) = ${result}`;
  document.getElementById('fib-sub').textContent =
    n <= 1 ? `Base case — no recursion needed.`
           : `F(${n}) = F(${n-1}) + F(${n-2}) = ${fib(n-1)} + ${fib(n-2)}`;
  // Show full sequence
  const seq = Array.from({ length: n + 1 }, (_, i) => fib(i));
  document.getElementById('fib-seq').innerHTML =
    `<strong>Sequence 0 → ${n}:</strong><br>` + seq.join(' , ');
  show('fib-result', 'info');
}

// ================================================================
//  R-02 · PALINDROME CHECKER (recursive)
//  1. Sanitise: lowercase, remove non-alphanumeric
//  2. Base case: length 0 or 1 → true
//  3. Recursive: first char === last char AND isPalin(middle)
// ================================================================
function isPalindrome(s) {
  // sanitise once on first call
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  const trace = [];
  function check(str) {
    if (str.length <= 1) {
      trace.push(`"${str || ''}" — base case → true`);
      return true;
    }
    const first = str[0], last = str[str.length - 1];
    if (first !== last) {
      trace.push(`"${str}" — '${first}' ≠ '${last}' → false`);
      return false;
    }
    trace.push(`"${str}" — '${first}' = '${last}' → recurse on "${str.slice(1, -1)}"`);
    return check(str.slice(1, -1));
  }
  const result = check(clean);
  return { result, clean, trace };
}

function checkPalindrome() {
  const s = document.getElementById('pal-str').value;
  if (!s.trim()) return;
  const { result, clean, trace } = isPalindrome(s);
  document.getElementById('pal-verdict').textContent = result ? 'Palindrome' : 'Not a Palindrome';
  document.getElementById('pal-clean').textContent = `Sanitised: "${clean}"`;
  document.getElementById('pal-trace').innerHTML =
    '<strong>Recursive trace:</strong><br>' + trace.map(t => `→ ${t}`).join('<br>');
  show('pal-result', result ? 'ok' : 'no');
}

// ================================================================
//  R-03 · POWER FUNCTION (recursive)
//  Base case:    power(x, 0) = 1
//  Recursive:    power(x, n) = x * power(x, n-1)
//  Optimised via fast exponentiation:
//    even n: power(x, n) = power(x*x, n/2)  → O(log n)
// ================================================================
function power(base, exp, trace = []) {
  if (exp === 0) {
    trace.push(`power(${base}, 0) = 1  [base case]`);
    return 1;
  }
  if (exp % 2 === 0) {
    // fast path: x^n = (x²)^(n/2)
    trace.push(`power(${base}, ${exp}) = power(${base}², ${exp/2}) = power(${base*base}, ${exp/2})`);
    return power(base * base, exp / 2, trace);
  }
  // odd exponent: x^n = x * x^(n-1)
  trace.push(`power(${base}, ${exp}) = ${base} × power(${base}, ${exp - 1})`);
  return base * power(base, exp - 1, trace);
}

function computePower() {
  const base = parseFloat(document.getElementById('pow-base').value);
  const exp  = parseInt(document.getElementById('pow-exp').value);
  if (isNaN(base) || isNaN(exp) || exp < 0) return;
  const trace = [];
  const result = power(base, exp, trace);
  document.getElementById('pow-value').textContent = `${base}^${exp} = ${result}`;
  document.getElementById('pow-sub').textContent =
    exp === 0 ? 'Base case — anything to the power of 0 is 1.'
              : `Computed via fast (O(log n)) recursive exponentiation.`;
  document.getElementById('pow-trace').innerHTML =
    '<strong>Recursive trace:</strong><br>' + trace.map(t => `→ ${t}`).join('<br>');
  show('pow-result', 'info');
}

// ── keyboard shortcut: Enter triggers nearest button ────────────
document.querySelectorAll('input').forEach(inp => {
  inp.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      inp.closest('.card-body').querySelector('.btn').click();
    }
  });
});
