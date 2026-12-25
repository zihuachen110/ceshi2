export function hello(name: string) {
  return Hello, !;
}

export function greet(name: string, times = 1) {
  return Array.from({ length: times }, () => hello(name)).join('\n');
}
