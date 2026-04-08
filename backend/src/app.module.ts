import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { UsersModule } from '@src/modules/users/users.module';
import { AuthModule } from '@src/modules/auth/auth.module';
import { WorkoutModule } from '@src/modules/workout/workout.module';
import { NutritionModule } from '@src/modules/nutrition/nutrition.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: async (configService: ConfigService) => ({
        uri: configService.get<string>('MONGODB_URI'),
      }),
      inject: [ConfigService],
    }),
    AuthModule,
    UsersModule,
    WorkoutModule,
    NutritionModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
