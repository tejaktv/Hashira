const json = {
  keys: { n: 10, k: 7 },
  "1": { base: "7", value: "420020006424065463" },
  "2": { base: "7", value: "10511630252064643035" },
  "3": { base: "2", value: "101010101001100101011100000001000111010010111101100100010" },
  "4": { base: "8", value: "31261003022226126015" },
  "5": { base: "7", value: "2564201006101516132035" },
  "6": { base: "15", value: "a3c97ed550c69484" },
  "7": { base: "13", value: "134b08c8739552a734" },
  "8": { base: "10", value: "23600283241050447333" },
  "9": { base: "9", value: "375870320616068547135" },
  "10": { base: "6", value: "30140555423010311322515333" }
};

const map = { a: 10, b: 11, c: 12, d: 13, e: 14 };

// Convert string number in any base to BigInt
function find_y(base, val) {
  base = BigInt(parseInt(base));
  let res = 0n;
  let pow = 1n;
  for (let i = val.length - 1; i >= 0; i--) {
    const ch = val[i];
    let digit;
    if (/\d/.test(ch)) {
      digit = BigInt(ch);
    } else {
      digit = BigInt(map[ch]);
    }
    res += digit * pow;
    pow *= base;
  }
  return res;
}

// Lagrange interpolation at x=0 using BigInt and rational arithmetic
function lagrange_interpolation_at_zero(points) {
  let resultNumer = 0n;
  let resultDenom = 1n;

  for (let i = 0; i < points.length; i++) {
    const [xi, yi] = points[i];
    let numer = 1n;
    let denom = 1n;

    for (let j = 0; j < points.length; j++) {
      if (i !== j) {
        const [xj] = points[j];
        numer *= -BigInt(xj);
        denom *= BigInt(xi - xj);
      }
    }

    // Add yi * numer / denom to result
    resultNumer = resultNumer * denom + yi * numer * resultDenom;
    resultDenom *= denom;
  }

  // Final division (BigInt division, safe)
  return resultNumer / resultDenom;
}

// Prepare points
const n = json.keys.n;
const k = json.keys.k;

const points = [];
let count = 0;

for (const key in json) {
  if (key === "keys") continue;
  if (count >= k) break;
  const x = parseInt(key);
  const y = find_y(json[key].base, json[key].value);
  points.push([x, y]);
  count++;
}

// Compute secret
const result = lagrange_interpolation_at_zero(points);
console.log(result.toString());
