# TSC_JS-init

A small TypeScript learning project containing introductory examples and a banking-account exercise. The main example models customers, current accounts and account operations.

## Features

- A `CompteCourant` class with a balance and an overdraft limit
- Credit and debit operations with basic amount validation
- Rejection of debits that exceed the configured overdraft limit
- An operation history recording dates, amounts and descriptions
- A `Personne` base class and a `Client` class that can hold multiple accounts
- A minimal “Hello World” TypeScript example

## Technology

- TypeScript
- Node.js (to execute the generated JavaScript)
- TypeScript compiler (`tsc`)

## Prerequisites

Install a current Node.js release and the TypeScript compiler. If TypeScript is not installed globally, it can be invoked with `npx` when available through your local tooling.

## Getting started

```bash
git clone https://github.com/Nathanan07/TSC_JS-init.git
cd TSC_JS-init
```

Compile the project:

```bash
npx tsc
```

The TypeScript configuration writes generated JavaScript to the `build/` directory. Run the banking exercise with:

```bash
node build/gestionBancair.js
```

To run the simple greeting example:

```bash
node build/hello.js
```

## Project structure

- `src/gestionBancair.ts` — banking classes and example operations
- `src/hello.ts` — introductory console example
- `tsconfig.json` — TypeScript compiler configuration
- `build/` — compiled JavaScript output

## Note

The banking classes are educational examples, not production financial software. They do not provide persistent storage, authentication or real banking integrations.

## Author

[Nathanan07](https://github.com/Nathanan07)
