import { Injectable } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class AppService {
  constructor(@InjectConnection() private readonly connection: Connection) {}

  getHello(): string {
    return 'Hello World!';
  }

  async resetDb() {
    const collections = this.connection.collections;

    for (const key in collections) {
      const collection = collections[key];
      try {
        await collection.deleteMany({});
        console.log(`Coleção ${key} limpa com sucesso.`);
      } catch (error) {
        console.error(`Erro ao limpar coleção ${key}:`, error);
      }
    }
  }
}
