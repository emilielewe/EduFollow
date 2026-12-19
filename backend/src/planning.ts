import { Controller, Get, Injectable, Module, OnModuleDestroy } from '@nestjs/common';
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

@Injectable()
export class PlanningService implements OnModuleDestroy {
  private readonly db: DatabaseSync;

  constructor() {
    const file = process.env.DB_PATH || 'backend/data/edufollow.sqlite';
    if (file !== ':memory:') mkdirSync(dirname(file), { recursive: true });
    this.db = new DatabaseSync(file);
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS devoirs (
        id INTEGER PRIMARY KEY, titre TEXT NOT NULL, echeance TEXT NOT NULL
      );
      INSERT OR IGNORE INTO devoirs VALUES
        (1, 'Présenter le portfolio', '2027-01-15'),
        (2, 'Rendre le rapport de laboratoire', '2027-01-08');
    `);
  }

  list() {
    return this.db.prepare('SELECT id, titre, echeance FROM devoirs ORDER BY echeance, id').all();
  }

  onModuleDestroy() {
    this.db.close();
  }
}

@Controller('devoirs')
class PlanningController {
  constructor(private readonly planning: PlanningService) {}

  @Get()
  list() {
    return this.planning.list();
  }
}

@Module({ controllers: [PlanningController], providers: [PlanningService] })
export class PlanningModule {}
