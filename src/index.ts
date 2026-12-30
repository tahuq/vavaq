// sosal: crc32 count
export const VERSION = "0.3.0";

export function run(argv: string[]): number {
  if (argv.length === 0) {
    console.error("usage: sosal FILE");
    return 2;
  }
  return 0;
}
