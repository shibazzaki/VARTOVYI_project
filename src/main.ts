import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
  }));

  // --- НАЛАШТУВАННЯ SWAGGER ---
  const config = new DocumentBuilder()
      .setTitle('Vartovyi API')
      .setDescription('Моніторинг систем та інцидентів')
      .setVersion('1.0')
      .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document); // Доступно за адресою /api
  // -----------------------------

  app.useStaticAssets(join(__dirname, '..', 'public')); // Папка для CSS/картинок
  app.setBaseViewsDir(join(__dirname, '..', 'views'));  // Папка для HTML шаблонів
  app.setViewEngine('hbs');

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();