import { compress, decompress, multiplyText, print } from "./utils";

print(multiplyText("-", 100));
print("|", multiplyText(" ", 35), "Run-length encoding (RLE)");
print(multiplyText("-", 100));
print();

print(compress("WWWWWWWWWWWWBWWWWWWWWWWWWBBBWWWWWWWWWWWWWWWWWWWWWWWWB"));
print(compress("Bookkeeper"));
print(compress("a"));
print(compress("AaBbCc"));
print(decompress("A10B1C20"));
print(decompress("Z100"));
print(decompress(compress("A")));

print(multiplyText("-", 100));
