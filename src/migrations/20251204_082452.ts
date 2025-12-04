import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_leads_status" AS ENUM('new', 'contacted', 'qualified', 'converted', 'closed');
  CREATE TABLE "services_benefits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"benefit" varchar
  );
  
  CREATE TABLE "services_requirements" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"requirement" varchar
  );
  
  CREATE TABLE "services_process" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"step" numeric,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "services_faqs" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"question" varchar,
  	"answer" varchar
  );
  
  CREATE TABLE "services_keywords" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"keyword" varchar
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"category" varchar,
  	"short_description" varchar,
  	"full_description" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "services_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"services_id" integer
  );
  
  CREATE TABLE "locations_landmarks" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"landmark" varchar
  );
  
  CREATE TABLE "locations_highways" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"highway" varchar
  );
  
  CREATE TABLE "locations_exits" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"exit" varchar
  );
  
  CREATE TABLE "locations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"state_code" varchar NOT NULL,
  	"state_name" varchar,
  	"county" varchar,
  	"population" numeric,
  	"area_code" varchar,
  	"local_phone" varchar,
  	"latitude" numeric,
  	"longitude" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "locations_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locations_id" integer
  );
  
  CREATE TABLE "state_pages_consumer_protections" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"protection" varchar
  );
  
  CREATE TABLE "state_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"state_code" varchar NOT NULL,
  	"state_name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"is_legal" boolean DEFAULT true,
  	"max_apr" varchar,
  	"max_loan_amount" varchar,
  	"max_loan_term" varchar,
  	"min_loan_amount" varchar,
  	"licensing_authority" varchar,
  	"licensing_phone" varchar,
  	"regulations" jsonb,
  	"disclaimer" varchar,
  	"hero_headline" varchar,
  	"hero_subheadline" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "city_pages_why_choose_us" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"description" varchar
  );
  
  CREATE TABLE "city_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"city_name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"location_id" integer,
  	"state_page_id" integer,
  	"hero_headline" varchar,
  	"hero_subheadline" varchar,
  	"local_proof_section" jsonb,
  	"landmarks_content" varchar,
  	"highways_content" varchar,
  	"local_phone" varchar,
  	"services_intro" varchar,
  	"compliance_section" jsonb,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"schema_markup" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "city_pages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"locations_id" integer
  );
  
  CREATE TABLE "leads" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"email" varchar NOT NULL,
  	"phone" varchar NOT NULL,
  	"city" varchar,
  	"state" varchar,
  	"service" varchar,
  	"vehicle_year" varchar,
  	"vehicle_make" varchar,
  	"vehicle_model" varchar,
  	"loan_amount" varchar,
  	"message" varchar,
  	"source" varchar,
  	"status" "enum_leads_status" DEFAULT 'new',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "settings_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" varchar,
  	"url" varchar
  );
  
  CREATE TABLE "settings_trust_badges" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"image_id" integer
  );
  
  CREATE TABLE "settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar DEFAULT 'Title Loans Pro',
  	"tagline" varchar,
  	"primary_phone" varchar,
  	"email" varchar,
  	"address" varchar,
  	"business_hours" varchar,
  	"global_disclaimer" varchar,
  	"footer_text" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "services_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "locations_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "state_pages_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "city_pages_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "leads_id" integer;
  ALTER TABLE "services_benefits" ADD CONSTRAINT "services_benefits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_requirements" ADD CONSTRAINT "services_requirements_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_process" ADD CONSTRAINT "services_process_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_faqs" ADD CONSTRAINT "services_faqs_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_keywords" ADD CONSTRAINT "services_keywords_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_landmarks" ADD CONSTRAINT "locations_landmarks_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_highways" ADD CONSTRAINT "locations_highways_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_exits" ADD CONSTRAINT "locations_exits_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_rels" ADD CONSTRAINT "locations_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "locations_rels" ADD CONSTRAINT "locations_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "state_pages_consumer_protections" ADD CONSTRAINT "state_pages_consumer_protections_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."state_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_pages_why_choose_us" ADD CONSTRAINT "city_pages_why_choose_us_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."city_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_pages" ADD CONSTRAINT "city_pages_location_id_locations_id_fk" FOREIGN KEY ("location_id") REFERENCES "public"."locations"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_pages" ADD CONSTRAINT "city_pages_state_page_id_state_pages_id_fk" FOREIGN KEY ("state_page_id") REFERENCES "public"."state_pages"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "city_pages_rels" ADD CONSTRAINT "city_pages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."city_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "city_pages_rels" ADD CONSTRAINT "city_pages_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_social_links" ADD CONSTRAINT "settings_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "settings_trust_badges" ADD CONSTRAINT "settings_trust_badges_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "settings_trust_badges" ADD CONSTRAINT "settings_trust_badges_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "services_benefits_order_idx" ON "services_benefits" USING btree ("_order");
  CREATE INDEX "services_benefits_parent_id_idx" ON "services_benefits" USING btree ("_parent_id");
  CREATE INDEX "services_requirements_order_idx" ON "services_requirements" USING btree ("_order");
  CREATE INDEX "services_requirements_parent_id_idx" ON "services_requirements" USING btree ("_parent_id");
  CREATE INDEX "services_process_order_idx" ON "services_process" USING btree ("_order");
  CREATE INDEX "services_process_parent_id_idx" ON "services_process" USING btree ("_parent_id");
  CREATE INDEX "services_faqs_order_idx" ON "services_faqs" USING btree ("_order");
  CREATE INDEX "services_faqs_parent_id_idx" ON "services_faqs" USING btree ("_parent_id");
  CREATE INDEX "services_keywords_order_idx" ON "services_keywords" USING btree ("_order");
  CREATE INDEX "services_keywords_parent_id_idx" ON "services_keywords" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "services_slug_idx" ON "services" USING btree ("slug");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services_rels_order_idx" ON "services_rels" USING btree ("order");
  CREATE INDEX "services_rels_parent_idx" ON "services_rels" USING btree ("parent_id");
  CREATE INDEX "services_rels_path_idx" ON "services_rels" USING btree ("path");
  CREATE INDEX "services_rels_services_id_idx" ON "services_rels" USING btree ("services_id");
  CREATE INDEX "locations_landmarks_order_idx" ON "locations_landmarks" USING btree ("_order");
  CREATE INDEX "locations_landmarks_parent_id_idx" ON "locations_landmarks" USING btree ("_parent_id");
  CREATE INDEX "locations_highways_order_idx" ON "locations_highways" USING btree ("_order");
  CREATE INDEX "locations_highways_parent_id_idx" ON "locations_highways" USING btree ("_parent_id");
  CREATE INDEX "locations_exits_order_idx" ON "locations_exits" USING btree ("_order");
  CREATE INDEX "locations_exits_parent_id_idx" ON "locations_exits" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "locations_slug_idx" ON "locations" USING btree ("slug");
  CREATE INDEX "locations_updated_at_idx" ON "locations" USING btree ("updated_at");
  CREATE INDEX "locations_created_at_idx" ON "locations" USING btree ("created_at");
  CREATE INDEX "locations_rels_order_idx" ON "locations_rels" USING btree ("order");
  CREATE INDEX "locations_rels_parent_idx" ON "locations_rels" USING btree ("parent_id");
  CREATE INDEX "locations_rels_path_idx" ON "locations_rels" USING btree ("path");
  CREATE INDEX "locations_rels_locations_id_idx" ON "locations_rels" USING btree ("locations_id");
  CREATE INDEX "state_pages_consumer_protections_order_idx" ON "state_pages_consumer_protections" USING btree ("_order");
  CREATE INDEX "state_pages_consumer_protections_parent_id_idx" ON "state_pages_consumer_protections" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "state_pages_state_code_idx" ON "state_pages" USING btree ("state_code");
  CREATE INDEX "state_pages_updated_at_idx" ON "state_pages" USING btree ("updated_at");
  CREATE INDEX "state_pages_created_at_idx" ON "state_pages" USING btree ("created_at");
  CREATE INDEX "city_pages_why_choose_us_order_idx" ON "city_pages_why_choose_us" USING btree ("_order");
  CREATE INDEX "city_pages_why_choose_us_parent_id_idx" ON "city_pages_why_choose_us" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "city_pages_slug_idx" ON "city_pages" USING btree ("slug");
  CREATE INDEX "city_pages_location_idx" ON "city_pages" USING btree ("location_id");
  CREATE INDEX "city_pages_state_page_idx" ON "city_pages" USING btree ("state_page_id");
  CREATE INDEX "city_pages_updated_at_idx" ON "city_pages" USING btree ("updated_at");
  CREATE INDEX "city_pages_created_at_idx" ON "city_pages" USING btree ("created_at");
  CREATE INDEX "city_pages_rels_order_idx" ON "city_pages_rels" USING btree ("order");
  CREATE INDEX "city_pages_rels_parent_idx" ON "city_pages_rels" USING btree ("parent_id");
  CREATE INDEX "city_pages_rels_path_idx" ON "city_pages_rels" USING btree ("path");
  CREATE INDEX "city_pages_rels_locations_id_idx" ON "city_pages_rels" USING btree ("locations_id");
  CREATE INDEX "leads_updated_at_idx" ON "leads" USING btree ("updated_at");
  CREATE INDEX "leads_created_at_idx" ON "leads" USING btree ("created_at");
  CREATE INDEX "settings_social_links_order_idx" ON "settings_social_links" USING btree ("_order");
  CREATE INDEX "settings_social_links_parent_id_idx" ON "settings_social_links" USING btree ("_parent_id");
  CREATE INDEX "settings_trust_badges_order_idx" ON "settings_trust_badges" USING btree ("_order");
  CREATE INDEX "settings_trust_badges_parent_id_idx" ON "settings_trust_badges" USING btree ("_parent_id");
  CREATE INDEX "settings_trust_badges_image_idx" ON "settings_trust_badges" USING btree ("image_id");
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_locations_fk" FOREIGN KEY ("locations_id") REFERENCES "public"."locations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_state_pages_fk" FOREIGN KEY ("state_pages_id") REFERENCES "public"."state_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_city_pages_fk" FOREIGN KEY ("city_pages_id") REFERENCES "public"."city_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_leads_fk" FOREIGN KEY ("leads_id") REFERENCES "public"."leads"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_locations_id_idx" ON "payload_locked_documents_rels" USING btree ("locations_id");
  CREATE INDEX "payload_locked_documents_rels_state_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("state_pages_id");
  CREATE INDEX "payload_locked_documents_rels_city_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("city_pages_id");
  CREATE INDEX "payload_locked_documents_rels_leads_id_idx" ON "payload_locked_documents_rels" USING btree ("leads_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "services_benefits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_requirements" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_process" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_faqs" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_keywords" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "services_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_landmarks" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_highways" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_exits" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "locations_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "state_pages_consumer_protections" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "state_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "city_pages_why_choose_us" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "city_pages" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "city_pages_rels" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "leads" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_social_links" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings_trust_badges" DISABLE ROW LEVEL SECURITY;
  ALTER TABLE "settings" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "services_benefits" CASCADE;
  DROP TABLE "services_requirements" CASCADE;
  DROP TABLE "services_process" CASCADE;
  DROP TABLE "services_faqs" CASCADE;
  DROP TABLE "services_keywords" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_rels" CASCADE;
  DROP TABLE "locations_landmarks" CASCADE;
  DROP TABLE "locations_highways" CASCADE;
  DROP TABLE "locations_exits" CASCADE;
  DROP TABLE "locations" CASCADE;
  DROP TABLE "locations_rels" CASCADE;
  DROP TABLE "state_pages_consumer_protections" CASCADE;
  DROP TABLE "state_pages" CASCADE;
  DROP TABLE "city_pages_why_choose_us" CASCADE;
  DROP TABLE "city_pages" CASCADE;
  DROP TABLE "city_pages_rels" CASCADE;
  DROP TABLE "leads" CASCADE;
  DROP TABLE "settings_social_links" CASCADE;
  DROP TABLE "settings_trust_badges" CASCADE;
  DROP TABLE "settings" CASCADE;
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_services_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_locations_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_state_pages_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_city_pages_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_leads_fk";
  
  DROP INDEX "payload_locked_documents_rels_services_id_idx";
  DROP INDEX "payload_locked_documents_rels_locations_id_idx";
  DROP INDEX "payload_locked_documents_rels_state_pages_id_idx";
  DROP INDEX "payload_locked_documents_rels_city_pages_id_idx";
  DROP INDEX "payload_locked_documents_rels_leads_id_idx";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "services_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "locations_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "state_pages_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "city_pages_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "leads_id";
  DROP TYPE "public"."enum_leads_status";`)
}
