function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') return value;
  if (seen.has(value)) return seen.get(value);

  let clone;
  if (Array.isArray(value)) clone = [];
  else if (value instanceof Date) clone = new Date(value);
  else if (value instanceof RegExp) clone = new RegExp(value.source, value.flags);
  else if (value instanceof Map) clone = new Map();
  else if (value instanceof Set) clone = new Set();
  else clone = Object.create(Object.getPrototypeOf(value));

  seen.set(value, clone);

  if (value instanceof Map) {
    for (const [key, val] of value) clone.set(deepClone(key, seen), deepClone(val, seen));
  } else if (value instanceof Set) {
    for (const val of value) clone.add(deepClone(val, seen));
  } else {
    for (const key of Reflect.ownKeys(value)) {
      if (Array.isArray(value) && key === 'length') continue;
      const desc = Object.getOwnPropertyDescriptor(value, key);
      if ('value' in desc) desc.value = deepClone(desc.value, seen);
      Object.defineProperty(clone, key, desc);
    }
    if (Array.isArray(value)) clone.length = value.length;
  }

  return clone;
}
