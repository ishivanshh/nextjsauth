# NEXT JS - FULL STACK FRAMWORK
 - framwork : strict rules

## we are creating nextjs authentication which includes

1. signup , login , profile page
2. mailsending : mailtrap
3. database : mongoDB
4. excelindraw : design

### Points related to nextjs

file structure
``` 
{
app -> api(backend) -> users -> login -> route.ts 
    -> login -> page.tsx(all frontend files will be page.tsx) only folder will be different.

dbconfig -> database
models 
helpers
.env 
proxy.ts -> middleare
}
```

> npx create-next-app@latest

> npm i axios bcryptjs jsonwebtoken nextmailer react-hot-toost mongoose

mailtrap / nodemailer