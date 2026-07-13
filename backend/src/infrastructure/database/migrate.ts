import { drizzle } from 'drizzle-orm/postgres-js'
import { sql } from 'drizzle-orm'
import postgres from 'postgres'
import { getEnv } from '@config/env'
import * as schema from './schema'

const env = getEnv()
const migrationClient = postgres(env.DATABASE_URL, { max: 1 })

export async function migrate(): Promise<void> {
  const db = drizzle(migrationClient, { schema })

  const result = await db.execute(
    sql`SELECT EXISTS (
      SELECT FROM information_schema.tables
      WHERE table_name = 'users'
    )`
  )

  const exists = result[0]?.exists ?? false

  if (!exists) {
    console.log('Running database migrations...')
    await db.execute(sql`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

      CREATE TABLE IF NOT EXISTS users (
        id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        name VARCHAR(255) NOT NULL,
        phone VARCHAR(20) NOT NULL,
        role VARCHAR(20) NOT NULL DEFAULT 'customer',
        is_email_verified BOOLEAN NOT NULL DEFAULT FALSE,
        is_phone_verified BOOLEAN NOT NULL DEFAULT FALSE,
        consent_given BOOLEAN NOT NULL DEFAULT FALSE,
        consent_date TIMESTAMP,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS orders (
        id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
        user_id UUID NOT NULL REFERENCES users(id),
        items JSONB NOT NULL,
        total INTEGER NOT NULL,
        status VARCHAR(30) NOT NULL DEFAULT 'pending',
        payment_method VARCHAR(50),
        shipping_address TEXT NOT NULL,
        shipping_carrier VARCHAR(30),
        shipping_cost INTEGER,
        tracking_code VARCHAR(100),
        payment_url TEXT,
        payment_expiry TIMESTAMP,
        paid_at TIMESTAMP,
        shipped_at TIMESTAMP,
        delivered_at TIMESTAMP,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS rasa_sessions (
        id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
        user_id UUID NOT NULL REFERENCES users(id),
        current_phase VARCHAR(20) NOT NULL DEFAULT 'SAPA',
        messages JSONB NOT NULL DEFAULT '[]',
        moodboard_urls JSONB NOT NULL DEFAULT '[]',
        story_keywords JSONB NOT NULL DEFAULT '[]',
        emotion_tags JSONB NOT NULL DEFAULT '[]',
        top_notes JSONB NOT NULL DEFAULT '[]',
        middle_notes JSONB NOT NULL DEFAULT '[]',
        base_notes JSONB NOT NULL DEFAULT '[]',
        generated_formula TEXT,
        perfume_name VARCHAR(255),
        is_complete BOOLEAN NOT NULL DEFAULT FALSE,
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE TABLE IF NOT EXISTS products (
        id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT NOT NULL,
        category VARCHAR(20) NOT NULL,
        base_price INTEGER NOT NULL,
        sizes JSONB NOT NULL,
        notes JSONB NOT NULL,
        olfactive_family VARCHAR(100) NOT NULL,
        is_active BOOLEAN NOT NULL DEFAULT TRUE,
        stock INTEGER NOT NULL DEFAULT 0,
        images JSONB NOT NULL DEFAULT '[]',
        created_at TIMESTAMP NOT NULL DEFAULT NOW(),
        updated_at TIMESTAMP NOT NULL DEFAULT NOW()
      );

      CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
      CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
      CREATE INDEX IF NOT EXISTS idx_rasa_sessions_user_id ON rasa_sessions(user_id);
      CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
    `)
    console.log('Migrations completed successfully')
  }

  await migrationClient.end()
}
