import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
 app.enableCors({
    origin: '*',
    credentials: true, // required for cookies or JWT via credentials
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS', // allow all HTTP methods
    allowedHeaders: 'Content-Type, Authorization', // allow headers you use
  });
  await app.listen(process.env.PORT ?? 3001);
}
void bootstrap();
