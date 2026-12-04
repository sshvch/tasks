function isValid(s: string): boolean {
  const stack: string[] = [];

  for (const c of s) {
    if (c === "(" || c === "[" || c === "{") {
      stack.push(c);
      continue;
    }

    let open: string;
    if (c === ")") open = "(";
    else if (c === "]") open = "[";
    else if (c === "}") open = "{";
    else return false;

    if (stack.length === 0 || stack[stack.length - 1] !== open) {
      return false;
    }

    stack.pop();
  }

  return stack.length === 0;
}
