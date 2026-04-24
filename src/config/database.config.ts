import { TypeOrmModule } from '@nestjs/typeorm';

export const DatabaseConfig = TypeOrmModule.forRoot({
  type: 'postgres',
  url: process.env.DATABASE_URL, // connection string
  autoLoadEntities: true,
  synchronize: true,
});