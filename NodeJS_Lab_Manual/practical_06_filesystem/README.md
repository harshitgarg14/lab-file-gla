# Practical 6 – Working with File System in Node.js

## Objective
Read and write data into files using the `fs` module.

## Scenario
Arjun builds a program that logs student activity into text files.

## Files
- `fileOperations.js` — demonstrates create, read, append, delete

## How to Run
```bash
node fileOperations.js
```

## Concepts Covered
| Operation | Method |
|-----------|--------|
| Create/Write | `fs.writeFileSync()` |
| Append | `fs.appendFileSync()` |
| Read | `fs.readFileSync()` |
| Delete | `fs.unlinkSync()` |
| Async Write | `fs.writeFile()` |
| Async Read | `fs.readFile()` |

## Expected Learning
Hands-on working with file system using both sync and async methods.
