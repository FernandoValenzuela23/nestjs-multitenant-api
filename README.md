<p align="center">
  NestJS Rest Api with Prisma client Extensions 
</p>


## Description

Multitenant Rest API created in NestJS.

Postgresql (Prisma ORM) extended to inject the tenant value to every query. Just add every model needed to PrismService.  

This is a SuperAdmin user app, so just the super administrator is allowed to create new tenants

## Project setup

```bash
$ npm install

$ npx prisma init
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

## ENV file structure

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/database"
JWT_SECRET="secret"
PORT=3000
```
