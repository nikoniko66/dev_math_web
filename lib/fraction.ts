function gcd(a: bigint, b: bigint): bigint {
  a = a < 0n ? -a : a;
  b = b < 0n ? -b : b;
  while (b !== 0n) {
    [a, b] = [b, a % b];
  }
  return a;
}

export class Fraction {
  readonly n: bigint;
  readonly d: bigint;

  constructor(n: bigint, d: bigint = 1n) {
    if (d === 0n) throw new Error("Division by zero");
    const sign = d < 0n ? -1n : 1n;
    const absN = n < 0n ? -n : n;
    const absD = d < 0n ? -d : d;
    const g = gcd(absN, absD);
    this.n = sign * n / g;
    this.d = absD / g;
  }

  static parse(s: string): Fraction {
    s = s.trim();
    if (s === "" || s === "-") return new Fraction(0n);

    // fraction: "2/3" or "-2/3"
    if (s.includes("/")) {
      const parts = s.split("/");
      if (parts.length !== 2) throw new Error(`Invalid fraction: ${s}`);
      return new Fraction(BigInt(parts[0].trim()), BigInt(parts[1].trim()));
    }

    // decimal: "1.5"
    if (s.includes(".")) {
      const parts = s.split(".");
      const decimals = parts[1].length;
      const denom = BigInt(10 ** decimals);
      const numer = BigInt(parts[0]) * denom + BigInt(parts[1]) * (parts[0].startsWith("-") ? -1n : 1n);
      return new Fraction(numer, denom);
    }

    // integer
    return new Fraction(BigInt(s));
  }

  add(o: Fraction): Fraction {
    return new Fraction(this.n * o.d + o.n * this.d, this.d * o.d);
  }

  sub(o: Fraction): Fraction {
    return new Fraction(this.n * o.d - o.n * this.d, this.d * o.d);
  }

  mul(o: Fraction): Fraction {
    return new Fraction(this.n * o.n, this.d * o.d);
  }

  neg(): Fraction {
    return new Fraction(-this.n, this.d);
  }

  isZero(): boolean {
    return this.n === 0n;
  }

  isNeg(): boolean {
    return this.n < 0n;
  }

  toLatex(): string {
    if (this.d === 1n) return this.n.toString();
    const sign = this.n < 0n ? "-" : "";
    const absN = this.n < 0n ? (-this.n).toString() : this.n.toString();
    return `${sign}\\dfrac{${absN}}{${this.d}}`;
  }

  toString(): string {
    if (this.d === 1n) return this.n.toString();
    return `${this.n}/${this.d}`;
  }
}

/** Wrap a Fraction in LaTeX, with explicit sign for use in sums */
export function signedLatex(f: Fraction, first: boolean): string {
  if (first) {
    return f.toLatex();
  }
  if (f.isNeg()) {
    return ` - ${new Fraction(-f.n, f.d).toLatex()}`;
  }
  return ` + ${f.toLatex()}`;
}
