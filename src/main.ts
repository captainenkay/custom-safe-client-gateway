// import { AppModule } from '@/app.module';
// import { DefaultAppProvider } from '@/app.provider';
// import { IConfigurationService } from '@/config/configuration.service.interface';

// async function bootstrap(): Promise<void> {
//   const app = await new DefaultAppProvider().provide(AppModule.register());

//   const configurationService: IConfigurationService =
//     app.get<IConfigurationService>(IConfigurationService);
//   const applicationPort: string =
//     configurationService.getOrThrow('application.port');

//   await app.listen(applicationPort);
// }

// void bootstrap();

import { AppModule } from '@/app.module';
import { DefaultAppProvider } from '@/app.provider';
import { IConfigurationService } from '@/config/configuration.service.interface';
import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

import * as dotenv from 'dotenv';
dotenv.config();

async function bootstrap(): Promise<void> {
  const app = await new DefaultAppProvider().provide(AppModule.register());

  const configurationService: IConfigurationService =
    app.get<IConfigurationService>(IConfigurationService);
  const applicationPort: string =
    configurationService.getOrThrow('application.port');

  const corsOptions: CorsOptions = {
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  };
  app.enableCors(corsOptions);

  await app.listen(applicationPort);
  console.log(`Application is running on: ${await app.getUrl()}`);
}

void bootstrap();
