import { Storage } from '@ionic/storage-angular';

/** Sustituto en memoria de Ionic Storage para las pruebas. */
export class FakeStorage {
  private data: Record<string, unknown> = {};
  async create() { return this; }
  async get(key: string) { return this.data[key] ?? null; }
  async set(key: string, value: unknown) { this.data[key] = value; return value; }
}

export const provideFakeStorage = () => ({ provide: Storage, useClass: FakeStorage });
