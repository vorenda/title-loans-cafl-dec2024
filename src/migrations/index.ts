import * as migration_20251107_183854_initial from './20251107_183854_initial';
import * as migration_20251204_082452 from './20251204_082452';

export const migrations = [
  {
    up: migration_20251107_183854_initial.up,
    down: migration_20251107_183854_initial.down,
    name: '20251107_183854_initial',
  },
  {
    up: migration_20251204_082452.up,
    down: migration_20251204_082452.down,
    name: '20251204_082452'
  },
];
