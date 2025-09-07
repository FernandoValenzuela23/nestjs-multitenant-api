import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as bcrypt from 'bcrypt';
import { PrismaClient, Prisma } from '@prisma/client';

// For super admin creation
const prisma = new PrismaClient();

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Swagger configurations
  const config = new DocumentBuilder()
    .setTitle('API')
    .setDescription('Testing Tenant API')
    .setVersion('1.0')
    .addTag('API')
    .addBearerAuth(
          {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT',
            name: 'JWT',
            description: 'Enter JWT token',
            in: 'header',
          },
          'access-token' // This is a unique name for your security scheme
    )
    .build();
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);

  // Super admin creation (btw, this is an only one super admin user))
  const hash = await bcrypt.hash('admin123', 10);

  await prisma.user.upsert({
    where: { id: 'admin-uuid', email: 'admin@abc.com', tenantId: null, tenantId_email: undefined },    
    update: {},
    create: {
      id: 'admin-uuid',
      email: 'admin@abc.com',
      passwordHash: hash,
      role: 'SUPERADMIN',
      tenantId: null
    },
  });

  await app.listen(process.env.PORT ?? 3000);
  
  console.log(`My super Rest API is running on: ${await app.getUrl()}`);
}
bootstrap().finally(async () => {
  await prisma.$disconnect();
});
