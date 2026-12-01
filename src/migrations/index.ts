import * as migration_20261201_163911_schema_update from './20261201_163911_schema_update';

export const migrations = [
  {
    up: migration_20261201_163911_schema_update.up,
    down: migration_20261201_163911_schema_update.down,
    name: '20261201_163911_schema_update'
  },
];
