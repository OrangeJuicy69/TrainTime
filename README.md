# TrainTime
>This project is a Train Tracking script

Developed by [OrangeJuicy69](https://github.com/OrangeJuicy69)
>every AI section is marked inside the code via commants
## Introduction to the script
This is a terminal based Train Tracking made with TypeScript.

With this Script you can Track Train connections. For Example Bern to Thun, and you can see the departure time, arrival time, departure platform and the train.

> [!NOTE]
> This Project is still under develoment. Errors and bugs are expected.

> [!TIP]
> Read the installation instructions carefully to avoid errors.

> [!WARNING]
> When you using it please link **OrangeJuicy69**.

## Project structure

```text
├── out
│   └── index.js            //compiled index file
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── README.md
├── src
│   └── index.ts            //main file in TypeScript
├── traindata.json          //well be used to store data 
└── tsconfig.json       
```

## Setup

Install the dependencies with pnpm:

```sh
pnpm install
```

## Run

Compile the TypeScript files from `src/` into JavaScript files in `out/`, then
start the compiled application:

```sh
pnpm run build:start
```

For development, run the TypeScript source directly and restart on changes:

```sh
pnpm run dev
```

To check types without generating JavaScript:

```sh
pnpm run typecheck
```
## Things a want to add

- [ ] Better Output Interface
- [ ] Custom Train connection 
- [ ] Add infos (configs)
- [ ] Search functions


## Links

- [OrangeJuicy69 auf GitHub](https://github.com/OrangeJuicy69)
- [Projekt-Repository](https://github.com/OrangeJuicy69/TrainTime)
- [pnpm: Installation](https://pnpm.io/installation) and [pnpm: FAQ](https://pnpm.io/faq)




