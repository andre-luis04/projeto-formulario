import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { QuestionsModule } from "./modules/questions/questions.module";
import { OptionsModule } from "./modules/options/options.module";
import { FormsModule } from "./modules/forms/forms.module";
import { dbHost, dbName, dbPassword, dbPort, dbUser } from "../constants";
import { ConfigModule } from "@nestjs/config";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, 
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: dbHost,
      port: Number(dbPort),
      database: dbName,
      password: dbPassword,
      username: dbUser,
      entities: [__dirname + "/**/*.entity{.ts,.js}"],
      synchronize: true,
    }),
    QuestionsModule,
    OptionsModule,
    FormsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
