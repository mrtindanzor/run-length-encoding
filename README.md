# Run-length encoding (RLE)

A TypeScript implementation of **Run-length Encoding (RLE)**, a simple form of lossless data compression. Consecutive repeated characters are replaced with a single character followed by the count.

## Usage

```bash
pnpm start
# or
pnpm dev    # requires bun
```

## API

```ts
compress(text: string): string
```

Compresses a string using RLE.

```ts
decompress(text: string): string
```

Decompresses an RLE-encoded string back to its original form.

### Examples

```ts
compress("WWWWWWWWWWWWBWWWWWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWWB")
// => "W12B1W12B3W24B1"

compress("Bookkeeper")
// => "B1o2k1k1e1p1e1r1"

decompress("A10B1C20")
// => "AAAAAAAAAABCCCCCCCCCCCCCCCCCCCC"

decompress("Z100")
// => "ZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZZ"
```

## Project

```
src/
├── errors.ts   # ValidationError class
├── index.ts    # Entry point / demo
└── utils.ts    # compress, decompress, and helpers
```
