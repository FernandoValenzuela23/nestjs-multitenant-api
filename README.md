<p align="center">
  NestJS Rest Api
</p>


## Description

Multitenant Rest API created in NestJS.

Postgresql (Prisma ORM)

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod

# database init
npx prisma migrate dev --name add_superadmin
npx prisma generate

eventually
npx prisma migrate reset

```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# test coverage
$ npm run test:cov
```

## ENV file

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/database"
JWT_SECRET="secret"
PORT=3000
```
