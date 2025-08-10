import { config } from "dotenv";
import path, { join } from "path";
import { DataSource } from "typeorm";

config({ path: join(process.cwd(), ".env") });
const { DB_HOST, DB_USERNAME, DB_PORT, DB_PASSWORD, DB_NAME } = process.env;
let dataSource = new DataSource({
  type: "postgres",
  port: +DB_PORT,
  host: DB_HOST,
  username: DB_USERNAME,
  password: DB_PASSWORD,
  database: DB_NAME,
  synchronize: false,
  entities: ["dist/**/**/**/*.entity{.ts,.js}", "dist/**/**/*.entity{.ts,.js}"],
  migrations: ["dist/migrations/*{.ts,.js}"],
  migrationsTableName: "virgool_migration_db",
});

export default dataSource;
