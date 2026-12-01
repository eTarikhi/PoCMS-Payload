import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_articles_detail_media_items_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum_articles_gallery_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum_articles_primary_media_mode" AS ENUM('none', 'single');
  CREATE TYPE "public"."enum_articles_primary_media_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum_articles_detail_media_mode" AS ENUM('none', 'single', 'gallery');
  CREATE TYPE "public"."enum_articles_detail_media_gallery_layout" AS ENUM('carousel', 'grid');
  CREATE TYPE "public"."enum_articles_media_mode" AS ENUM('none', 'single', 'gallery');
  CREATE TYPE "public"."enum_articles_media_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum_articles_gallery_layout" AS ENUM('carousel', 'grid');
  CREATE TYPE "public"."enum_articles_meta_twitter_card" AS ENUM('summary_large_image', 'summary');
  CREATE TYPE "public"."enum_articles_category" AS ENUM('articles', 'others');
  CREATE TYPE "public"."enum_articles_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__articles_v_version_detail_media_items_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum__articles_v_version_gallery_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum__articles_v_version_primary_media_mode" AS ENUM('none', 'single');
  CREATE TYPE "public"."enum__articles_v_version_primary_media_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum__articles_v_version_detail_media_mode" AS ENUM('none', 'single', 'gallery');
  CREATE TYPE "public"."enum__articles_v_version_detail_media_gallery_layout" AS ENUM('carousel', 'grid');
  CREATE TYPE "public"."enum__articles_v_version_media_mode" AS ENUM('none', 'single', 'gallery');
  CREATE TYPE "public"."enum__articles_v_version_media_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum__articles_v_version_gallery_layout" AS ENUM('carousel', 'grid');
  CREATE TYPE "public"."enum__articles_v_version_meta_twitter_card" AS ENUM('summary_large_image', 'summary');
  CREATE TYPE "public"."enum__articles_v_version_category" AS ENUM('articles', 'others');
  CREATE TYPE "public"."enum__articles_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_projects_detail_media_items_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum_projects_gallery_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum_projects_categories" AS ENUM('front-end', 'back-end', 'cms-crm');
  CREATE TYPE "public"."enum_projects_primary_media_mode" AS ENUM('none', 'single');
  CREATE TYPE "public"."enum_projects_primary_media_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum_projects_detail_media_mode" AS ENUM('none', 'single', 'gallery');
  CREATE TYPE "public"."enum_projects_detail_media_gallery_layout" AS ENUM('carousel', 'grid');
  CREATE TYPE "public"."enum_projects_media_mode" AS ENUM('none', 'single', 'gallery');
  CREATE TYPE "public"."enum_projects_media_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum_projects_gallery_layout" AS ENUM('carousel', 'grid');
  CREATE TYPE "public"."enum_projects_meta_twitter_card" AS ENUM('summary_large_image', 'summary');
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_version_detail_media_items_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum__projects_v_version_gallery_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum__projects_v_version_categories" AS ENUM('front-end', 'back-end', 'cms-crm');
  CREATE TYPE "public"."enum__projects_v_version_primary_media_mode" AS ENUM('none', 'single');
  CREATE TYPE "public"."enum__projects_v_version_primary_media_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum__projects_v_version_detail_media_mode" AS ENUM('none', 'single', 'gallery');
  CREATE TYPE "public"."enum__projects_v_version_detail_media_gallery_layout" AS ENUM('carousel', 'grid');
  CREATE TYPE "public"."enum__projects_v_version_media_mode" AS ENUM('none', 'single', 'gallery');
  CREATE TYPE "public"."enum__projects_v_version_media_source" AS ENUM('upload', 'url');
  CREATE TYPE "public"."enum__projects_v_version_gallery_layout" AS ENUM('carousel', 'grid');
  CREATE TYPE "public"."enum__projects_v_version_meta_twitter_card" AS ENUM('summary_large_image', 'summary');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum_services_icon_font" AS ENUM('faCode', 'faCropAlt', 'faLaptopCode', 'faCodeBranch');
  CREATE TYPE "public"."enum_skills_group" AS ENUM('frontend', 'backend');
  CREATE TYPE "public"."enum_skills_color" AS ENUM('primary', 'secondary', 'success', 'info', 'warning', 'danger');
  CREATE TYPE "public"."enum_roles_levels_articles" AS ENUM('none', 'read', 'edit', 'full');
  CREATE TYPE "public"."enum_roles_levels_projects" AS ENUM('none', 'read', 'edit', 'full');
  CREATE TYPE "public"."enum_roles_levels_media" AS ENUM('none', 'read', 'edit', 'full');
  CREATE TYPE "public"."enum_roles_levels_forms" AS ENUM('none', 'read', 'edit', 'full');
  CREATE TYPE "public"."enum_roles_levels_form_submissions" AS ENUM('none', 'read', 'edit', 'full');
  CREATE TYPE "public"."enum_roles_levels_about" AS ENUM('none', 'read', 'edit', 'full');
  CREATE TYPE "public"."enum_roles_levels_experiences" AS ENUM('none', 'read', 'edit', 'full');
  CREATE TYPE "public"."enum_roles_levels_educations" AS ENUM('none', 'read', 'edit', 'full');
  CREATE TYPE "public"."enum_roles_levels_certificates" AS ENUM('none', 'read', 'edit', 'full');
  CREATE TYPE "public"."enum_roles_levels_services" AS ENUM('none', 'read', 'edit', 'full');
  CREATE TYPE "public"."enum_roles_levels_skills" AS ENUM('none', 'read', 'edit', 'full');
  CREATE TYPE "public"."enum_roles_levels_redirects" AS ENUM('none', 'read', 'edit', 'full');
  CREATE TYPE "public"."enum_roles_levels_header" AS ENUM('none', 'read', 'edit');
  CREATE TYPE "public"."enum_roles_levels_site_settings" AS ENUM('none', 'read', 'edit');
  CREATE TYPE "public"."enum_roles_levels_navigation" AS ENUM('none', 'read', 'edit');
  CREATE TYPE "public"."enum_roles_levels_footer" AS ENUM('none', 'read', 'edit');
  CREATE TYPE "public"."enum_roles_levels_custom_code" AS ENUM('none', 'read', 'edit');
  CREATE TYPE "public"."enum_audit_logs_action" AS ENUM('create', 'update', 'trash', 'restore', 'delete', 'login', 'backup', 'maintenance');
  CREATE TYPE "public"."enum_audit_logs_entity_kind" AS ENUM('collection', 'global', 'auth', 'database');
  CREATE TYPE "public"."enum_redirects_to_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_redirects_type" AS ENUM('301', '302');
  CREATE TYPE "public"."enum_forms_confirmation_type" AS ENUM('message', 'redirect');
  CREATE TYPE "public"."enum_forms_redirect_type" AS ENUM('reference', 'custom');
  CREATE TYPE "public"."enum_mail_threads_folder" AS ENUM('inbox', 'sent', 'archive', 'spam', 'trash');
  CREATE TYPE "public"."enum_mail_messages_direction" AS ENUM('inbound', 'outbound', 'form_submission');
  CREATE TYPE "public"."enum_mail_messages_status" AS ENUM('received', 'draft', 'queued', 'scheduled', 'sent', 'delivery_delayed', 'delivered', 'opened', 'clicked', 'bounced', 'complained', 'failed', 'suppressed');
  CREATE TYPE "public"."enum_mail_attachments_disposition" AS ENUM('attachment', 'inline');
  CREATE TYPE "public"."enum_mail_webhook_events_processing_state" AS ENUM('queued', 'processed', 'ignored', 'failed');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'refreshSiteCache', 'verifyContentHealth', 'consolidateLegacyMediaUrls', 'purgeExpiredSessions', 'purgeCompletedJobs', 'pruneDocumentVersions', 'applyDeliveryTelemetry', 'pruneWebhookLedger', 'archiveColdMailBodies', 'createDatabaseBackup', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_log_parent_task_slug" AS ENUM('inline', 'refreshSiteCache', 'verifyContentHealth', 'consolidateLegacyMediaUrls', 'purgeExpiredSessions', 'purgeCompletedJobs', 'pruneDocumentVersions', 'applyDeliveryTelemetry', 'pruneWebhookLedger', 'archiveColdMailBodies', 'createDatabaseBackup', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_workflow_slug" AS ENUM('ingestInboundEmail', 'sendOutboundEmail');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'refreshSiteCache', 'verifyContentHealth', 'consolidateLegacyMediaUrls', 'purgeExpiredSessions', 'purgeCompletedJobs', 'pruneDocumentVersions', 'applyDeliveryTelemetry', 'pruneWebhookLedger', 'archiveColdMailBodies', 'createDatabaseBackup', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_folders_folder_type" AS ENUM('media');
  CREATE TYPE "public"."enum_payload_query_presets_access_read_constraint" AS ENUM('everyone', 'onlyMe', 'specificUsers', 'specificRoles');
  CREATE TYPE "public"."enum_payload_query_presets_access_update_constraint" AS ENUM('everyone', 'onlyMe', 'specificUsers', 'specificRoles');
  CREATE TYPE "public"."enum_payload_query_presets_access_delete_constraint" AS ENUM('everyone', 'onlyMe', 'specificUsers', 'specificRoles');
  CREATE TYPE "public"."enum_payload_query_presets_related_collection" AS ENUM('media', 'audit-logs');
  CREATE TYPE "public"."enum_header_articles_header_background_preset" AS ENUM('aurora-grain', 'blueprint-spotlight', 'constellation-canvas', 'obsidian-minimal');
  CREATE TYPE "public"."enum_header_articles_header_accent_tone" AS ENUM('gold-copper', 'amber-slate', 'cyan-gold');
  CREATE TYPE "public"."enum_header_articles_header_default_layout" AS ENUM('magazine', 'list', 'grid');
  CREATE TYPE "public"."enum_header_projects_header_background_preset" AS ENUM('aurora-grain', 'blueprint-spotlight', 'constellation-canvas', 'obsidian-minimal');
  CREATE TYPE "public"."enum_header_projects_header_accent_tone" AS ENUM('gold-copper', 'amber-slate', 'cyan-gold');
  CREATE TYPE "public"."enum_header_projects_header_default_layout" AS ENUM('showcase', 'list', 'grid');
  CREATE TYPE "public"."enum_header_article_detail_header_background_preset" AS ENUM('chromatic-cover', 'aurora-grain', 'blueprint-spotlight', 'constellation-canvas', 'obsidian-minimal');
  CREATE TYPE "public"."enum_header_article_detail_header_accent_tone" AS ENUM('gold-copper', 'amber-slate', 'cyan-gold');
  CREATE TYPE "public"."enum_header_project_detail_header_background_preset" AS ENUM('chromatic-cover', 'aurora-grain', 'blueprint-spotlight', 'constellation-canvas', 'obsidian-minimal');
  CREATE TYPE "public"."enum_header_project_detail_header_accent_tone" AS ENUM('gold-copper', 'amber-slate', 'cyan-gold');
  CREATE TYPE "public"."enum_navigation_items_position" AS ENUM('left', 'right');
  CREATE TYPE "public"."enum_footer_social_links_platform" AS ENUM('facebook', 'twitter', 'instagram', 'linkedin', 'github', 'whatsapp');
  CREATE TYPE "public"."enum_footer_social_links_icon_name" AS ENUM('faFacebookF', 'faXTwitter', 'faInstagram', 'faLinkedin', 'faGithub', 'faWhatsapp', 'faWhatsappc', 'faGem', 'faHome', 'faEnvelope', 'faPhoneFlip');
  CREATE TYPE "public"."enum_footer_contact_info_type" AS ENUM('address', 'email', 'phone', 'whatsapp');
  CREATE TYPE "public"."enum_footer_contact_info_icon_name" AS ENUM('faFacebookF', 'faXTwitter', 'faInstagram', 'faLinkedin', 'faGithub', 'faWhatsapp', 'faWhatsappc', 'faGem', 'faHome', 'faEnvelope', 'faPhoneFlip');
  CREATE TYPE "public"."enum_footer_contact_info_class_name" AS ENUM('text-white', 'text-primary', 'text-secondary', 'text-success', 'text-info', 'text-warning', 'text-danger');
  CREATE TYPE "public"."enum_custom_code_meta_tags_attribute" AS ENUM('name', 'property', 'http-equiv');
  CREATE TYPE "public"."enum_custom_code_meta_tags_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum_custom_code_link_tags_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum_custom_code_link_tags_cross_origin" AS ENUM('', 'anonymous', 'use-credentials');
  CREATE TYPE "public"."enum_custom_code_head_code_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum_custom_code_custom_css_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum_custom_code_after_footer_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum_custom_code_body_start_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum_custom_code_body_end_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum_custom_code_body_end_strategy" AS ENUM('afterInteractive', 'lazyOnload');
  CREATE TYPE "public"."enum__custom_code_v_version_meta_tags_attribute" AS ENUM('name', 'property', 'http-equiv');
  CREATE TYPE "public"."enum__custom_code_v_version_meta_tags_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum__custom_code_v_version_link_tags_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum__custom_code_v_version_link_tags_cross_origin" AS ENUM('', 'anonymous', 'use-credentials');
  CREATE TYPE "public"."enum__custom_code_v_version_head_code_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum__custom_code_v_version_custom_css_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum__custom_code_v_version_after_footer_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum__custom_code_v_version_body_start_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum__custom_code_v_version_body_end_scope" AS ENUM('all', 'inner', 'home', 'articles', 'projects', 'contact');
  CREATE TYPE "public"."enum__custom_code_v_version_body_end_strategy" AS ENUM('afterInteractive', 'lazyOnload');
  CREATE TABLE "articles_detail_media_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_articles_detail_media_items_source" DEFAULT 'upload',
  	"media_id" integer,
  	"image_url" varchar,
  	"caption" varchar,
  	"alt" varchar,
  	"url_meta" jsonb
  );
  
  CREATE TABLE "articles_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_articles_gallery_source",
  	"media_id" integer,
  	"image_url" varchar,
  	"caption" varchar,
  	"alt" varchar,
  	"url_meta" jsonb
  );
  
  CREATE TABLE "articles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar,
  	"excerpt" varchar,
  	"primary_media_mode" "enum_articles_primary_media_mode" DEFAULT 'single',
  	"primary_media_source" "enum_articles_primary_media_source" DEFAULT 'upload',
  	"primary_media_media_id" integer,
  	"primary_media_image_url" varchar,
  	"primary_media_alt" varchar,
  	"primary_media_url_meta" jsonb,
  	"detail_media_mode" "enum_articles_detail_media_mode" DEFAULT 'single',
  	"detail_media_gallery_layout" "enum_articles_detail_media_gallery_layout" DEFAULT 'carousel',
  	"media_mode" "enum_articles_media_mode",
  	"media_source" "enum_articles_media_source",
  	"image_id" integer,
  	"image_url" varchar,
  	"image_alt" varchar,
  	"image_url_meta" jsonb,
  	"gallery_layout" "enum_articles_gallery_layout",
  	"content" jsonb,
  	"description" varchar,
  	"link" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_canonical_url" varchar,
  	"meta_keywords" varchar,
  	"meta_og_title" varchar,
  	"meta_twitter_card" "enum_articles_meta_twitter_card",
  	"meta_og_description" varchar,
  	"meta_no_index" boolean DEFAULT false,
  	"meta_no_follow" boolean DEFAULT false,
  	"slug" varchar,
  	"featured" boolean DEFAULT false,
  	"category" "enum_articles_category" DEFAULT 'articles',
  	"published_at" timestamp(3) with time zone,
  	"read_time" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_articles_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "_articles_v_version_detail_media_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__articles_v_version_detail_media_items_source" DEFAULT 'upload',
  	"media_id" integer,
  	"image_url" varchar,
  	"caption" varchar,
  	"alt" varchar,
  	"url_meta" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__articles_v_version_gallery_source",
  	"media_id" integer,
  	"image_url" varchar,
  	"caption" varchar,
  	"alt" varchar,
  	"url_meta" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_articles_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_primary_media_mode" "enum__articles_v_version_primary_media_mode" DEFAULT 'single',
  	"version_primary_media_source" "enum__articles_v_version_primary_media_source" DEFAULT 'upload',
  	"version_primary_media_media_id" integer,
  	"version_primary_media_image_url" varchar,
  	"version_primary_media_alt" varchar,
  	"version_primary_media_url_meta" jsonb,
  	"version_detail_media_mode" "enum__articles_v_version_detail_media_mode" DEFAULT 'single',
  	"version_detail_media_gallery_layout" "enum__articles_v_version_detail_media_gallery_layout" DEFAULT 'carousel',
  	"version_media_mode" "enum__articles_v_version_media_mode",
  	"version_media_source" "enum__articles_v_version_media_source",
  	"version_image_id" integer,
  	"version_image_url" varchar,
  	"version_image_alt" varchar,
  	"version_image_url_meta" jsonb,
  	"version_gallery_layout" "enum__articles_v_version_gallery_layout",
  	"version_content" jsonb,
  	"version_description" varchar,
  	"version_link" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_canonical_url" varchar,
  	"version_meta_keywords" varchar,
  	"version_meta_og_title" varchar,
  	"version_meta_twitter_card" "enum__articles_v_version_meta_twitter_card",
  	"version_meta_og_description" varchar,
  	"version_meta_no_index" boolean DEFAULT false,
  	"version_meta_no_follow" boolean DEFAULT false,
  	"version_slug" varchar,
  	"version_featured" boolean DEFAULT false,
  	"version_category" "enum__articles_v_version_category" DEFAULT 'articles',
  	"version_published_at" timestamp(3) with time zone,
  	"version_read_time" numeric,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__articles_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "projects_detail_media_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_projects_detail_media_items_source" DEFAULT 'upload',
  	"media_id" integer,
  	"image_url" varchar,
  	"caption" varchar,
  	"alt" varchar,
  	"url_meta" jsonb
  );
  
  CREATE TABLE "projects_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"source" "enum_projects_gallery_source",
  	"media_id" integer,
  	"image_url" varchar,
  	"caption" varchar,
  	"alt" varchar,
  	"url_meta" jsonb
  );
  
  CREATE TABLE "projects_categories" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_projects_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar,
  	"excerpt" varchar,
  	"role" varchar,
  	"client" varchar,
  	"year" varchar,
  	"primary_media_mode" "enum_projects_primary_media_mode" DEFAULT 'single',
  	"primary_media_source" "enum_projects_primary_media_source" DEFAULT 'upload',
  	"primary_media_media_id" integer,
  	"primary_media_image_url" varchar,
  	"primary_media_alt" varchar,
  	"primary_media_url_meta" jsonb,
  	"primary_media_thumbnail_url" varchar,
  	"detail_media_mode" "enum_projects_detail_media_mode" DEFAULT 'single',
  	"detail_media_gallery_layout" "enum_projects_detail_media_gallery_layout" DEFAULT 'carousel',
  	"media_mode" "enum_projects_media_mode",
  	"media_source" "enum_projects_media_source",
  	"image_id" integer,
  	"src" varchar,
  	"image_alt" varchar,
  	"src_meta" jsonb,
  	"gallery_layout" "enum_projects_gallery_layout",
  	"place_holder" varchar,
  	"content" jsonb,
  	"url" varchar,
  	"read_more_url" varchar,
  	"meta_title" varchar,
  	"meta_description" varchar,
  	"meta_image_id" integer,
  	"meta_canonical_url" varchar,
  	"meta_keywords" varchar,
  	"meta_og_title" varchar,
  	"meta_twitter_card" "enum_projects_meta_twitter_card",
  	"meta_og_description" varchar,
  	"meta_no_index" boolean DEFAULT false,
  	"meta_no_follow" boolean DEFAULT false,
  	"slug" varchar,
  	"read_time" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"_status" "enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "projects_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "projects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"skills_id" integer
  );
  
  CREATE TABLE "_projects_v_version_detail_media_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__projects_v_version_detail_media_items_source" DEFAULT 'upload',
  	"media_id" integer,
  	"image_url" varchar,
  	"caption" varchar,
  	"alt" varchar,
  	"url_meta" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_gallery" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"source" "enum__projects_v_version_gallery_source",
  	"media_id" integer,
  	"image_url" varchar,
  	"caption" varchar,
  	"alt" varchar,
  	"url_meta" jsonb,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_categories" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__projects_v_version_categories",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version__order" varchar,
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_role" varchar,
  	"version_client" varchar,
  	"version_year" varchar,
  	"version_primary_media_mode" "enum__projects_v_version_primary_media_mode" DEFAULT 'single',
  	"version_primary_media_source" "enum__projects_v_version_primary_media_source" DEFAULT 'upload',
  	"version_primary_media_media_id" integer,
  	"version_primary_media_image_url" varchar,
  	"version_primary_media_alt" varchar,
  	"version_primary_media_url_meta" jsonb,
  	"version_primary_media_thumbnail_url" varchar,
  	"version_detail_media_mode" "enum__projects_v_version_detail_media_mode" DEFAULT 'single',
  	"version_detail_media_gallery_layout" "enum__projects_v_version_detail_media_gallery_layout" DEFAULT 'carousel',
  	"version_media_mode" "enum__projects_v_version_media_mode",
  	"version_media_source" "enum__projects_v_version_media_source",
  	"version_image_id" integer,
  	"version_src" varchar,
  	"version_image_alt" varchar,
  	"version_src_meta" jsonb,
  	"version_gallery_layout" "enum__projects_v_version_gallery_layout",
  	"version_place_holder" varchar,
  	"version_content" jsonb,
  	"version_url" varchar,
  	"version_read_more_url" varchar,
  	"version_meta_title" varchar,
  	"version_meta_description" varchar,
  	"version_meta_image_id" integer,
  	"version_meta_canonical_url" varchar,
  	"version_meta_keywords" varchar,
  	"version_meta_og_title" varchar,
  	"version_meta_twitter_card" "enum__projects_v_version_meta_twitter_card",
  	"version_meta_og_description" varchar,
  	"version_meta_no_index" boolean DEFAULT false,
  	"version_meta_no_follow" boolean DEFAULT false,
  	"version_slug" varchar,
  	"version_read_time" numeric,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version_deleted_at" timestamp(3) with time zone,
  	"version__status" "enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_projects_v_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "_projects_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"skills_id" integer
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
  	"blur_data_u_r_l" varchar,
  	"prefix" varchar DEFAULT '',
  	"_objectkey" varchar,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_thumbnail_url" varchar,
  	"sizes_thumbnail_width" numeric,
  	"sizes_thumbnail_height" numeric,
  	"sizes_thumbnail_mime_type" varchar,
  	"sizes_thumbnail_filesize" numeric,
  	"sizes_thumbnail_filename" varchar,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_content_url" varchar,
  	"sizes_content_width" numeric,
  	"sizes_content_height" numeric,
  	"sizes_content_mime_type" varchar,
  	"sizes_content_filesize" numeric,
  	"sizes_content_filename" varchar,
  	"sizes_hero_url" varchar,
  	"sizes_hero_width" numeric,
  	"sizes_hero_height" numeric,
  	"sizes_hero_mime_type" varchar,
  	"sizes_hero_filesize" numeric,
  	"sizes_hero_filename" varchar,
  	"sizes_og_url" varchar,
  	"sizes_og_width" numeric,
  	"sizes_og_height" numeric,
  	"sizes_og_mime_type" varchar,
  	"sizes_og_filesize" numeric,
  	"sizes_og_filename" varchar
  );
  
  CREATE TABLE "about_images" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_url" varchar NOT NULL
  );
  
  CREATE TABLE "about" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"experience_years" numeric NOT NULL,
  	"experience_title" varchar NOT NULL,
  	"experience_description" varchar NOT NULL,
  	"work_permit_title" varchar NOT NULL,
  	"work_permit_description" varchar NOT NULL,
  	"interests_title" varchar NOT NULL,
  	"interests_description" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "about_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "about_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer
  );
  
  CREATE TABLE "experiences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar NOT NULL,
  	"company" varchar NOT NULL,
  	"date" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "educations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"title" varchar NOT NULL,
  	"institution" varchar NOT NULL,
  	"location" varchar,
  	"date" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "certificates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"issuer" varchar NOT NULL,
  	"issued_at" timestamp(3) with time zone NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"link" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"category" varchar NOT NULL,
  	"icon_font" "enum_services_icon_font",
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "services_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "skills" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"_order" varchar,
  	"label" varchar NOT NULL,
  	"group" "enum_skills_group" DEFAULT 'frontend' NOT NULL,
  	"value" numeric NOT NULL,
  	"color" "enum_skills_color" DEFAULT 'primary' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"deleted_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"reset_password_requested_at" timestamp(3) with time zone,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "users_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"roles_id" integer
  );
  
  CREATE TABLE "roles" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"is_default" boolean DEFAULT false,
  	"description" varchar,
  	"full_access" boolean DEFAULT false,
  	"system" boolean DEFAULT false,
  	"levels_articles" "enum_roles_levels_articles" DEFAULT 'none',
  	"levels_projects" "enum_roles_levels_projects" DEFAULT 'none',
  	"levels_media" "enum_roles_levels_media" DEFAULT 'none',
  	"levels_forms" "enum_roles_levels_forms" DEFAULT 'none',
  	"levels_form_submissions" "enum_roles_levels_form_submissions" DEFAULT 'none',
  	"levels_about" "enum_roles_levels_about" DEFAULT 'none',
  	"levels_experiences" "enum_roles_levels_experiences" DEFAULT 'none',
  	"levels_educations" "enum_roles_levels_educations" DEFAULT 'none',
  	"levels_certificates" "enum_roles_levels_certificates" DEFAULT 'none',
  	"levels_services" "enum_roles_levels_services" DEFAULT 'none',
  	"levels_skills" "enum_roles_levels_skills" DEFAULT 'none',
  	"levels_redirects" "enum_roles_levels_redirects" DEFAULT 'none',
  	"levels_header" "enum_roles_levels_header" DEFAULT 'none',
  	"levels_site_settings" "enum_roles_levels_site_settings" DEFAULT 'none',
  	"levels_navigation" "enum_roles_levels_navigation" DEFAULT 'none',
  	"levels_footer" "enum_roles_levels_footer" DEFAULT 'none',
  	"levels_custom_code" "enum_roles_levels_custom_code" DEFAULT 'none',
  	"capabilities_view_analytics" boolean DEFAULT false,
  	"capabilities_view_deployments" boolean DEFAULT false,
  	"capabilities_view_audit_log" boolean DEFAULT false,
  	"capabilities_manage_jobs" boolean DEFAULT false,
  	"capabilities_view_system" boolean DEFAULT false,
  	"capabilities_manage_database" boolean DEFAULT false,
  	"capabilities_manage_inbox" boolean DEFAULT false,
  	"capabilities_use_developer_tools" boolean DEFAULT false,
  	"capabilities_manage_custom_code" boolean DEFAULT false,
  	"capabilities_use_terminal" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "audit_logs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"action" "enum_audit_logs_action" NOT NULL,
  	"entity_kind" "enum_audit_logs_entity_kind" DEFAULT 'collection' NOT NULL,
  	"entity_type" varchar NOT NULL,
  	"summary" varchar NOT NULL,
  	"document_id" varchar,
  	"document_title" varchar,
  	"actor_id" integer,
  	"actor_name" varchar,
  	"actor_email" varchar,
  	"actor_label" varchar,
  	"ip" varchar,
  	"user_agent" varchar,
  	"meta" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"from" varchar NOT NULL,
  	"to_type" "enum_redirects_to_type" DEFAULT 'reference',
  	"to_url" varchar,
  	"type" "enum_redirects_type" DEFAULT '301' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "redirects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"articles_id" integer,
  	"projects_id" integer
  );
  
  CREATE TABLE "forms_emails" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"email_to" varchar,
  	"cc" varchar,
  	"bcc" varchar,
  	"reply_to" varchar,
  	"email_from" varchar,
  	"subject" varchar DEFAULT 'You''ve received a new message.' NOT NULL,
  	"message" jsonb
  );
  
  CREATE TABLE "forms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"fields" jsonb,
  	"submit_button_label" varchar,
  	"confirmation_type" "enum_forms_confirmation_type" DEFAULT 'message',
  	"confirmation_message" jsonb,
  	"redirect_type" "enum_forms_redirect_type" DEFAULT 'reference',
  	"redirect_url" varchar,
  	"slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "forms_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"articles_id" integer,
  	"projects_id" integer
  );
  
  CREATE TABLE "form_submissions_submission_data" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"field" varchar NOT NULL,
  	"value" varchar NOT NULL
  );
  
  CREATE TABLE "form_submissions" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"submitted_by_summary" varchar,
  	"form_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "mail_threads" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"thread_key" varchar NOT NULL,
  	"subject" varchar DEFAULT '(No subject)' NOT NULL,
  	"normalized_subject" varchar NOT NULL,
  	"folder" "enum_mail_threads_folder" DEFAULT 'inbox' NOT NULL,
  	"is_read" boolean DEFAULT false,
  	"is_starred" boolean DEFAULT false,
  	"has_attachments" boolean DEFAULT false,
  	"has_draft" boolean DEFAULT false,
  	"message_count" numeric DEFAULT 0 NOT NULL,
  	"unread_count" numeric DEFAULT 0 NOT NULL,
  	"snippet" varchar,
  	"counterparty_name" varchar,
  	"counterparty_email" varchar,
  	"participants" jsonb,
  	"source_form_submission_id" integer,
  	"last_message_at" timestamp(3) with time zone NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "mail_threads_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"mail_labels_id" integer
  );
  
  CREATE TABLE "mail_messages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"thread_id" integer NOT NULL,
  	"direction" "enum_mail_messages_direction" DEFAULT 'inbound' NOT NULL,
  	"status" "enum_mail_messages_status" DEFAULT 'received' NOT NULL,
  	"is_read" boolean DEFAULT false,
  	"resend_email_id" varchar,
  	"rfc_message_id" varchar,
  	"in_reply_to" varchar,
  	"references" jsonb,
  	"from_address" varchar NOT NULL,
  	"from_name" varchar,
  	"to_addresses" jsonb,
  	"cc_addresses" jsonb,
  	"bcc_addresses" jsonb,
  	"reply_to_addresses" jsonb,
  	"subject" varchar DEFAULT '(No subject)' NOT NULL,
  	"snippet" varchar,
  	"plain_text" varchar,
  	"visible_reply_text" varchar,
  	"has_remote_images" boolean DEFAULT false,
  	"blocked_remote_images" numeric DEFAULT 0,
  	"sent_at" timestamp(3) with time zone NOT NULL,
  	"delivered_at" timestamp(3) with time zone,
  	"bounced_at" timestamp(3) with time zone,
  	"last_event_at" timestamp(3) with time zone,
  	"open_count" numeric DEFAULT 0,
  	"click_count" numeric DEFAULT 0,
  	"error_message" varchar,
  	"auth_results" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "mail_messages_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"mail_attachments_id" integer
  );
  
  CREATE TABLE "mail_attachments" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"original_filename" varchar DEFAULT 'attachment.bin' NOT NULL,
  	"resend_attachment_id" varchar,
  	"disposition" "enum_mail_attachments_disposition" DEFAULT 'attachment' NOT NULL,
  	"content_id" varchar,
  	"sha256" varchar,
  	"declared_size" numeric,
  	"declared_mime_type" varchar,
  	"skipped_reason" varchar,
  	"prefix" varchar DEFAULT 'mail-attachments',
  	"_objectkey" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  CREATE TABLE "mail_labels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"color" varchar DEFAULT '#3B82F6' NOT NULL,
  	"description" varchar,
  	"is_system" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "mail_webhook_events" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"svix_id" varchar NOT NULL,
  	"event_type" varchar NOT NULL,
  	"resend_email_id" varchar,
  	"svix_timestamp" numeric,
  	"processing_state" "enum_mail_webhook_events_processing_state" DEFAULT 'queued' NOT NULL,
  	"attempts" numeric DEFAULT 0,
  	"processed_at" timestamp(3) with time zone,
  	"error_message" varchar,
  	"payload_snapshot" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb,
  	"parent_task_slug" "enum_payload_jobs_log_parent_task_slug",
  	"parent_task_i_d" varchar
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"workflow_slug" "enum_payload_jobs_workflow_slug",
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"concurrency_key" varchar,
  	"meta" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_folders_folder_type" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_payload_folders_folder_type",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "payload_folders" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"folder_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"articles_id" integer,
  	"projects_id" integer,
  	"media_id" integer,
  	"about_id" integer,
  	"experiences_id" integer,
  	"educations_id" integer,
  	"certificates_id" integer,
  	"services_id" integer,
  	"skills_id" integer,
  	"users_id" integer,
  	"roles_id" integer,
  	"audit_logs_id" integer,
  	"redirects_id" integer,
  	"forms_id" integer,
  	"form_submissions_id" integer,
  	"mail_threads_id" integer,
  	"mail_attachments_id" integer,
  	"mail_labels_id" integer,
  	"payload_folders_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_query_presets" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"is_shared" boolean DEFAULT false,
  	"access_read_constraint" "enum_payload_query_presets_access_read_constraint" DEFAULT 'onlyMe',
  	"access_update_constraint" "enum_payload_query_presets_access_update_constraint" DEFAULT 'onlyMe',
  	"access_delete_constraint" "enum_payload_query_presets_access_delete_constraint" DEFAULT 'onlyMe',
  	"where" jsonb,
  	"columns" jsonb,
  	"group_by" varchar,
  	"related_collection" "enum_payload_query_presets_related_collection" NOT NULL,
  	"is_temp" boolean,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_query_presets_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"roles_id" integer
  );
  
  CREATE TABLE "header" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"sure_name" varchar DEFAULT 'Amir v.Tarikhi' NOT NULL,
  	"profile_image_id" integer,
  	"image_url" varchar,
  	"request_c_v" varchar,
  	"articles_header_eyebrow" varchar DEFAULT 'Engineering Journal & Notes',
  	"articles_header_heading_override" varchar,
  	"articles_header_subtitle_override" varchar,
  	"articles_header_background_preset" "enum_header_articles_header_background_preset" DEFAULT 'aurora-grain',
  	"articles_header_accent_tone" "enum_header_articles_header_accent_tone" DEFAULT 'gold-copper',
  	"articles_header_default_layout" "enum_header_articles_header_default_layout" DEFAULT 'magazine',
  	"articles_header_show_search" boolean DEFAULT true,
  	"articles_header_show_filters" boolean DEFAULT true,
  	"articles_header_show_stats_bar" boolean DEFAULT true,
  	"articles_header_show_rss_link" boolean DEFAULT true,
  	"projects_header_eyebrow" varchar DEFAULT 'Selected Architecture & Builds',
  	"projects_header_heading_override" varchar,
  	"projects_header_subtitle_override" varchar,
  	"projects_header_background_preset" "enum_header_projects_header_background_preset" DEFAULT 'blueprint-spotlight',
  	"projects_header_accent_tone" "enum_header_projects_header_accent_tone" DEFAULT 'amber-slate',
  	"projects_header_default_layout" "enum_header_projects_header_default_layout" DEFAULT 'showcase',
  	"projects_header_show_search" boolean DEFAULT true,
  	"projects_header_show_category_filters" boolean DEFAULT true,
  	"projects_header_show_tech_filters" boolean DEFAULT true,
  	"projects_header_show_stats_bar" boolean DEFAULT true,
  	"article_detail_header_eyebrow" varchar DEFAULT 'Engineering Article',
  	"article_detail_header_background_preset" "enum_header_article_detail_header_background_preset" DEFAULT 'chromatic-cover',
  	"article_detail_header_accent_tone" "enum_header_article_detail_header_accent_tone" DEFAULT 'gold-copper',
  	"article_detail_header_show_breadcrumbs" boolean DEFAULT true,
  	"article_detail_header_show_share_actions" boolean DEFAULT true,
  	"article_detail_header_show_section_jump_dock" boolean DEFAULT true,
  	"article_detail_header_show_sticky_toc" boolean DEFAULT true,
  	"article_detail_header_show_related_articles" boolean DEFAULT true,
  	"project_detail_header_eyebrow" varchar DEFAULT 'Engineering Case Study',
  	"project_detail_header_background_preset" "enum_header_project_detail_header_background_preset" DEFAULT 'chromatic-cover',
  	"project_detail_header_accent_tone" "enum_header_project_detail_header_accent_tone" DEFAULT 'amber-slate',
  	"project_detail_header_show_breadcrumbs" boolean DEFAULT true,
  	"project_detail_header_show_spec_dock" boolean DEFAULT true,
  	"project_detail_header_show_tech_links" boolean DEFAULT true,
  	"project_detail_header_show_sticky_sidebar" boolean DEFAULT true,
  	"project_detail_header_show_related_projects" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "header_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "site_settings_alumni_of" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"url" varchar
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"site_name" varchar DEFAULT 'Amir v.Tarikhi Live Resume' NOT NULL,
  	"owner_name" varchar DEFAULT 'Amir v.Tarikhi' NOT NULL,
  	"locale" varchar DEFAULT 'en_US',
  	"theme_color" varchar DEFAULT '#da9100',
  	"site_title" varchar DEFAULT 'Amir v.Tarikhi Live Resume | Full-Stack Senior Web Developer' NOT NULL,
  	"meta_description" varchar DEFAULT 'Senior PHP, JavaScript & MySQL, Mid. React & Next.js, Jr. Node.js & Laravel, E-Commerce CMS, WordPress, WooCommerce & Shopify Developer ..' NOT NULL,
  	"keywords" varchar DEFAULT 'Senior Web Developer, Full-Stack Developer, PHP Developer, JavaScript Developer, Next.js Developer, React.js Developer, Shopify Developer, MySQL Developer, Full-Stack Senior PHP Developer, Automation Panel Developer, E-Commerce CMS Developer, SEO Manager and Consultant',
  	"og_title" varchar,
  	"og_description" varchar DEFAULT 'Full-Stack Senior PHP Developer, Automation Panel Developer, E-Commerce CMS Developer, SEO Manager and Consultant',
  	"og_image_id" integer,
  	"og_image_url" varchar DEFAULT '/images/profile.webp',
  	"allow_indexing" boolean DEFAULT true,
  	"twitter_site" varchar,
  	"twitter_creator" varchar,
  	"verification_google_site_verification" varchar,
  	"verification_bing_verification" varchar,
  	"verification_yandex_verification" varchar,
  	"articles_hub_seo_meta_title" varchar,
  	"articles_hub_seo_keywords" varchar,
  	"articles_hub_seo_meta_description" varchar,
  	"articles_hub_seo_og_image_id" integer,
  	"articles_hub_seo_no_index" boolean DEFAULT false,
  	"projects_hub_seo_meta_title" varchar,
  	"projects_hub_seo_keywords" varchar,
  	"projects_hub_seo_meta_description" varchar,
  	"projects_hub_seo_og_image_id" integer,
  	"projects_hub_seo_no_index" boolean DEFAULT false,
  	"job_title" varchar DEFAULT 'Senior Full-Stack Web Developer',
  	"works_for_name" varchar,
  	"works_for_url" varchar,
  	"address_street_address" varchar DEFAULT '34805, Beykoz, Istanbul, Turkey',
  	"address_address_locality" varchar DEFAULT 'Istanbul, Turkey',
  	"address_address_region" varchar DEFAULT 'Beykoz',
  	"address_postal_code" varchar DEFAULT '34805',
  	"hero_greeting" varchar DEFAULT 'I''m',
  	"hero_request_cv_label" varchar DEFAULT 'Request CV',
  	"services_section_heading" varchar DEFAULT 'My Services',
  	"skills_section_heading" varchar DEFAULT 'Skills & Experience',
  	"skills_section_skills_subheading" varchar DEFAULT 'My Skills',
  	"skills_section_intro" varchar DEFAULT 'Some of my top skills listed as below.',
  	"skills_section_experience_tab_label" varchar DEFAULT 'Experience',
  	"skills_section_education_tab_label" varchar DEFAULT 'Education',
  	"certificates_section_heading" varchar DEFAULT 'Recent Certificates',
  	"certificates_section_view_certificate_label" varchar DEFAULT 'View Certificate →',
  	"certificates_section_cta_label" varchar DEFAULT 'All Certificates >',
  	"certificates_section_cta_url" varchar DEFAULT 'https://www.linkedin.com/in/etarikhi/details/certifications/',
  	"projects_section_heading" varchar DEFAULT 'My Projects',
  	"projects_section_all_filter_label" varchar DEFAULT 'All Projects',
  	"projects_section_archive_description" varchar DEFAULT 'Selected projects, engineering case studies, and full-stack builds.',
  	"projects_section_search_placeholder" varchar DEFAULT 'Search projects by title, tech stack, or role…',
  	"projects_section_case_study_label" varchar DEFAULT 'Case study',
  	"projects_section_back_to_projects_label" varchar DEFAULT 'Back to projects',
  	"projects_section_live_project_label" varchar DEFAULT 'Visit live project',
  	"projects_section_not_found_title" varchar DEFAULT 'Project not found',
  	"projects_section_not_found_description" varchar DEFAULT 'This project does not exist, or it has no case-study page on this site.',
  	"articles_section_heading" varchar DEFAULT 'Latest Articles',
  	"articles_section_read_on_site_label" varchar DEFAULT 'Read on this site',
  	"articles_section_featured_badge_label" varchar DEFAULT 'Featured',
  	"articles_section_cta_label" varchar DEFAULT 'All Articles >',
  	"articles_section_cta_url" varchar DEFAULT '/articles',
  	"articles_section_archive_description" varchar DEFAULT 'Articles, engineering notes, and guides.',
  	"articles_section_search_placeholder" varchar DEFAULT 'Search articles by title or topic…',
  	"articles_section_back_to_articles_label" varchar DEFAULT 'Back to articles',
  	"articles_section_external_publication_label" varchar DEFAULT 'Originally published at',
  	"articles_section_not_found_title" varchar DEFAULT 'Article not found',
  	"articles_section_not_found_description" varchar DEFAULT 'This article does not exist, or it has no page on this site.',
  	"footer_labels_social_prompt" varchar DEFAULT 'Get connected with me on social networks:',
  	"footer_labels_profiles_heading" varchar DEFAULT 'My Profiles',
  	"footer_labels_contact_heading" varchar DEFAULT 'Contact',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "site_settings_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"skills_id" integer
  );
  
  CREATE TABLE "navigation_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"label" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"position" "enum_navigation_items_position" DEFAULT 'left' NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"open_in_new_tab" boolean DEFAULT false
  );
  
  CREATE TABLE "navigation" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"brand_text" varchar DEFAULT 'eTarikhi' NOT NULL,
  	"brand_href" varchar DEFAULT '/' NOT NULL,
  	"skip_to_content_label" varchar DEFAULT 'Skip to content',
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_social_links" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"platform" "enum_footer_social_links_platform" NOT NULL,
  	"url" varchar NOT NULL,
  	"icon_name" "enum_footer_social_links_icon_name" NOT NULL,
  	"aria_label" varchar NOT NULL
  );
  
  CREATE TABLE "footer_profiles" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"url" varchar NOT NULL
  );
  
  CREATE TABLE "footer_contact_info" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"type" "enum_footer_contact_info_type" NOT NULL,
  	"icon_name" "enum_footer_contact_info_icon_name" NOT NULL,
  	"content" varchar NOT NULL,
  	"is_link" boolean,
  	"url" varchar,
  	"class_name" "enum_footer_contact_info_class_name" DEFAULT 'text-white'
  );
  
  CREATE TABLE "footer" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"roles_full_name" varchar NOT NULL,
  	"hiring_cta_label" varchar,
  	"hiring_cta_url" varchar,
  	"copy_right_year" numeric NOT NULL,
  	"copy_right_website" varchar,
  	"copy_right_url" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "footer_texts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"text" varchar
  );
  
  CREATE TABLE "custom_code_meta_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"attribute" "enum_custom_code_meta_tags_attribute" DEFAULT 'name',
  	"key" varchar NOT NULL,
  	"scope" "enum_custom_code_meta_tags_scope" DEFAULT 'all',
  	"content" varchar NOT NULL
  );
  
  CREATE TABLE "custom_code_link_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"rel" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"scope" "enum_custom_code_link_tags_scope" DEFAULT 'all',
  	"as" varchar,
  	"type" varchar,
  	"cross_origin" "enum_custom_code_link_tags_cross_origin" DEFAULT ''
  );
  
  CREATE TABLE "custom_code" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"skip_in_preview" boolean DEFAULT true,
  	"head_code_enabled" boolean DEFAULT true,
  	"head_code_scope" "enum_custom_code_head_code_scope" DEFAULT 'all',
  	"head_code_html" varchar,
  	"custom_css_enabled" boolean DEFAULT true,
  	"custom_css_scope" "enum_custom_code_custom_css_scope" DEFAULT 'all',
  	"custom_css_css" varchar,
  	"after_footer_enabled" boolean DEFAULT true,
  	"after_footer_scope" "enum_custom_code_after_footer_scope" DEFAULT 'all',
  	"after_footer_html" varchar,
  	"after_footer_js" varchar,
  	"body_start_enabled" boolean DEFAULT true,
  	"body_start_scope" "enum_custom_code_body_start_scope" DEFAULT 'all',
  	"body_start_html" varchar,
  	"body_end_enabled" boolean DEFAULT true,
  	"body_end_scope" "enum_custom_code_body_end_scope" DEFAULT 'all',
  	"body_end_strategy" "enum_custom_code_body_end_strategy" DEFAULT 'afterInteractive',
  	"body_end_html" varchar,
  	"body_end_js" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_custom_code_v_version_meta_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"attribute" "enum__custom_code_v_version_meta_tags_attribute" DEFAULT 'name',
  	"key" varchar NOT NULL,
  	"scope" "enum__custom_code_v_version_meta_tags_scope" DEFAULT 'all',
  	"content" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_custom_code_v_version_link_tags" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"rel" varchar NOT NULL,
  	"href" varchar NOT NULL,
  	"scope" "enum__custom_code_v_version_link_tags_scope" DEFAULT 'all',
  	"as" varchar,
  	"type" varchar,
  	"cross_origin" "enum__custom_code_v_version_link_tags_cross_origin" DEFAULT '',
  	"_uuid" varchar
  );
  
  CREATE TABLE "_custom_code_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_enabled" boolean DEFAULT true,
  	"version_skip_in_preview" boolean DEFAULT true,
  	"version_head_code_enabled" boolean DEFAULT true,
  	"version_head_code_scope" "enum__custom_code_v_version_head_code_scope" DEFAULT 'all',
  	"version_head_code_html" varchar,
  	"version_custom_css_enabled" boolean DEFAULT true,
  	"version_custom_css_scope" "enum__custom_code_v_version_custom_css_scope" DEFAULT 'all',
  	"version_custom_css_css" varchar,
  	"version_after_footer_enabled" boolean DEFAULT true,
  	"version_after_footer_scope" "enum__custom_code_v_version_after_footer_scope" DEFAULT 'all',
  	"version_after_footer_html" varchar,
  	"version_after_footer_js" varchar,
  	"version_body_start_enabled" boolean DEFAULT true,
  	"version_body_start_scope" "enum__custom_code_v_version_body_start_scope" DEFAULT 'all',
  	"version_body_start_html" varchar,
  	"version_body_end_enabled" boolean DEFAULT true,
  	"version_body_end_scope" "enum__custom_code_v_version_body_end_scope" DEFAULT 'all',
  	"version_body_end_strategy" "enum__custom_code_v_version_body_end_strategy" DEFAULT 'afterInteractive',
  	"version_body_end_html" varchar,
  	"version_body_end_js" varchar,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_jobs_stats" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"stats" jsonb,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "mail_message_bodies" (
  	"message_id" integer PRIMARY KEY NOT NULL,
  	"sanitized_html" text,
  	"quoted_history_text" text,
  	"headers_snapshot" jsonb,
  	"blob_key" varchar,
  	"archived_at" timestamp(3) with time zone,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "articles_detail_media_items" ADD CONSTRAINT "articles_detail_media_items_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_detail_media_items" ADD CONSTRAINT "articles_detail_media_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles_gallery" ADD CONSTRAINT "articles_gallery_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles_gallery" ADD CONSTRAINT "articles_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_primary_media_media_id_media_id_fk" FOREIGN KEY ("primary_media_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "articles" ADD CONSTRAINT "articles_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_version_detail_media_items" ADD CONSTRAINT "_articles_v_version_detail_media_items_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_version_detail_media_items" ADD CONSTRAINT "_articles_v_version_detail_media_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v_version_gallery" ADD CONSTRAINT "_articles_v_version_gallery_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v_version_gallery" ADD CONSTRAINT "_articles_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_articles_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_parent_id_articles_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."articles"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_primary_media_media_id_media_id_fk" FOREIGN KEY ("version_primary_media_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_articles_v" ADD CONSTRAINT "_articles_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_detail_media_items" ADD CONSTRAINT "projects_detail_media_items_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_detail_media_items" ADD CONSTRAINT "projects_detail_media_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_gallery" ADD CONSTRAINT "projects_gallery_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_gallery" ADD CONSTRAINT "projects_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_categories" ADD CONSTRAINT "projects_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_primary_media_media_id_media_id_fk" FOREIGN KEY ("primary_media_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_meta_image_id_media_id_fk" FOREIGN KEY ("meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_texts" ADD CONSTRAINT "projects_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_detail_media_items" ADD CONSTRAINT "_projects_v_version_detail_media_items_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_detail_media_items" ADD CONSTRAINT "_projects_v_version_detail_media_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_gallery" ADD CONSTRAINT "_projects_v_version_gallery_media_id_media_id_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_version_gallery" ADD CONSTRAINT "_projects_v_version_gallery_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_categories" ADD CONSTRAINT "_projects_v_version_categories_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_primary_media_media_id_media_id_fk" FOREIGN KEY ("version_primary_media_media_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_image_id_media_id_fk" FOREIGN KEY ("version_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_meta_image_id_media_id_fk" FOREIGN KEY ("version_meta_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_texts" ADD CONSTRAINT "_projects_v_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media" ADD CONSTRAINT "media_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_images" ADD CONSTRAINT "about_images_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_texts" ADD CONSTRAINT "about_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_rels" ADD CONSTRAINT "about_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_rels" ADD CONSTRAINT "about_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "certificates" ADD CONSTRAINT "certificates_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_texts" ADD CONSTRAINT "services_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "users_rels" ADD CONSTRAINT "users_rels_roles_fk" FOREIGN KEY ("roles_id") REFERENCES "public"."roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "audit_logs" ADD CONSTRAINT "audit_logs_actor_id_users_id_fk" FOREIGN KEY ("actor_id") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "redirects_rels" ADD CONSTRAINT "redirects_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_emails" ADD CONSTRAINT "forms_emails_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_rels" ADD CONSTRAINT "forms_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_rels" ADD CONSTRAINT "forms_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "forms_rels" ADD CONSTRAINT "forms_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions_submission_data" ADD CONSTRAINT "form_submissions_submission_data_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "form_submissions" ADD CONSTRAINT "form_submissions_form_id_forms_id_fk" FOREIGN KEY ("form_id") REFERENCES "public"."forms"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "mail_threads" ADD CONSTRAINT "mail_threads_source_form_submission_id_form_submissions_id_fk" FOREIGN KEY ("source_form_submission_id") REFERENCES "public"."form_submissions"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "mail_threads_rels" ADD CONSTRAINT "mail_threads_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."mail_threads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mail_threads_rels" ADD CONSTRAINT "mail_threads_rels_mail_labels_fk" FOREIGN KEY ("mail_labels_id") REFERENCES "public"."mail_labels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mail_messages" ADD CONSTRAINT "mail_messages_thread_id_mail_threads_id_fk" FOREIGN KEY ("thread_id") REFERENCES "public"."mail_threads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mail_messages_rels" ADD CONSTRAINT "mail_messages_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."mail_messages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mail_messages_rels" ADD CONSTRAINT "mail_messages_rels_mail_attachments_fk" FOREIGN KEY ("mail_attachments_id") REFERENCES "public"."mail_attachments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders_folder_type" ADD CONSTRAINT "payload_folders_folder_type_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_folders" ADD CONSTRAINT "payload_folders_folder_id_payload_folders_id_fk" FOREIGN KEY ("folder_id") REFERENCES "public"."payload_folders"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_articles_fk" FOREIGN KEY ("articles_id") REFERENCES "public"."articles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_about_fk" FOREIGN KEY ("about_id") REFERENCES "public"."about"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_experiences_fk" FOREIGN KEY ("experiences_id") REFERENCES "public"."experiences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_educations_fk" FOREIGN KEY ("educations_id") REFERENCES "public"."educations"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_certificates_fk" FOREIGN KEY ("certificates_id") REFERENCES "public"."certificates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_roles_fk" FOREIGN KEY ("roles_id") REFERENCES "public"."roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_audit_logs_fk" FOREIGN KEY ("audit_logs_id") REFERENCES "public"."audit_logs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_redirects_fk" FOREIGN KEY ("redirects_id") REFERENCES "public"."redirects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_forms_fk" FOREIGN KEY ("forms_id") REFERENCES "public"."forms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_form_submissions_fk" FOREIGN KEY ("form_submissions_id") REFERENCES "public"."form_submissions"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_mail_threads_fk" FOREIGN KEY ("mail_threads_id") REFERENCES "public"."mail_threads"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_mail_attachments_fk" FOREIGN KEY ("mail_attachments_id") REFERENCES "public"."mail_attachments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_mail_labels_fk" FOREIGN KEY ("mail_labels_id") REFERENCES "public"."mail_labels"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_payload_folders_fk" FOREIGN KEY ("payload_folders_id") REFERENCES "public"."payload_folders"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_query_presets_rels" ADD CONSTRAINT "payload_query_presets_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_query_presets"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_query_presets_rels" ADD CONSTRAINT "payload_query_presets_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_query_presets_rels" ADD CONSTRAINT "payload_query_presets_rels_roles_fk" FOREIGN KEY ("roles_id") REFERENCES "public"."roles"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "header" ADD CONSTRAINT "header_profile_image_id_media_id_fk" FOREIGN KEY ("profile_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "header_texts" ADD CONSTRAINT "header_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."header"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_alumni_of" ADD CONSTRAINT "site_settings_alumni_of_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_og_image_id_media_id_fk" FOREIGN KEY ("og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_articles_hub_seo_og_image_id_media_id_fk" FOREIGN KEY ("articles_hub_seo_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_projects_hub_seo_og_image_id_media_id_fk" FOREIGN KEY ("projects_hub_seo_og_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_texts" ADD CONSTRAINT "site_settings_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_rels" ADD CONSTRAINT "site_settings_rels_skills_fk" FOREIGN KEY ("skills_id") REFERENCES "public"."skills"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_items" ADD CONSTRAINT "navigation_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_social_links" ADD CONSTRAINT "footer_social_links_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_profiles" ADD CONSTRAINT "footer_profiles_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_contact_info" ADD CONSTRAINT "footer_contact_info_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "footer_texts" ADD CONSTRAINT "footer_texts_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."footer"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "custom_code_meta_tags" ADD CONSTRAINT "custom_code_meta_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."custom_code"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "custom_code_link_tags" ADD CONSTRAINT "custom_code_link_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."custom_code"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_custom_code_v_version_meta_tags" ADD CONSTRAINT "_custom_code_v_version_meta_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_custom_code_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_custom_code_v_version_link_tags" ADD CONSTRAINT "_custom_code_v_version_link_tags_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_custom_code_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "mail_message_bodies" ADD CONSTRAINT "mail_message_bodies_message_id_fk" FOREIGN KEY ("message_id") REFERENCES "public"."mail_messages"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "articles_detail_media_items_order_idx" ON "articles_detail_media_items" USING btree ("_order");
  CREATE INDEX "articles_detail_media_items_parent_id_idx" ON "articles_detail_media_items" USING btree ("_parent_id");
  CREATE INDEX "articles_detail_media_items_media_idx" ON "articles_detail_media_items" USING btree ("media_id");
  CREATE INDEX "articles_gallery_order_idx" ON "articles_gallery" USING btree ("_order");
  CREATE INDEX "articles_gallery_parent_id_idx" ON "articles_gallery" USING btree ("_parent_id");
  CREATE INDEX "articles_gallery_media_idx" ON "articles_gallery" USING btree ("media_id");
  CREATE INDEX "articles_primary_media_primary_media_media_idx" ON "articles" USING btree ("primary_media_media_id");
  CREATE INDEX "articles_image_idx" ON "articles" USING btree ("image_id");
  CREATE INDEX "articles_meta_meta_image_idx" ON "articles" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "articles_slug_idx" ON "articles" USING btree ("slug");
  CREATE INDEX "articles_category_idx" ON "articles" USING btree ("category");
  CREATE INDEX "articles_published_at_idx" ON "articles" USING btree ("published_at");
  CREATE INDEX "articles_updated_at_idx" ON "articles" USING btree ("updated_at");
  CREATE INDEX "articles_created_at_idx" ON "articles" USING btree ("created_at");
  CREATE INDEX "articles_deleted_at_idx" ON "articles" USING btree ("deleted_at");
  CREATE INDEX "articles__status_idx" ON "articles" USING btree ("_status");
  CREATE INDEX "_articles_v_version_detail_media_items_order_idx" ON "_articles_v_version_detail_media_items" USING btree ("_order");
  CREATE INDEX "_articles_v_version_detail_media_items_parent_id_idx" ON "_articles_v_version_detail_media_items" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_version_detail_media_items_media_idx" ON "_articles_v_version_detail_media_items" USING btree ("media_id");
  CREATE INDEX "_articles_v_version_gallery_order_idx" ON "_articles_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_articles_v_version_gallery_parent_id_idx" ON "_articles_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_articles_v_version_gallery_media_idx" ON "_articles_v_version_gallery" USING btree ("media_id");
  CREATE INDEX "_articles_v_version_primary_media_version_primary_media__idx" ON "_articles_v" USING btree ("version_primary_media_media_id");
  CREATE INDEX "_articles_v_version_version_image_idx" ON "_articles_v" USING btree ("version_image_id");
  CREATE INDEX "_articles_v_version_meta_version_meta_image_idx" ON "_articles_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_articles_v_version_version_slug_idx" ON "_articles_v" USING btree ("version_slug");
  CREATE INDEX "_articles_v_version_version_category_idx" ON "_articles_v" USING btree ("version_category");
  CREATE INDEX "_articles_v_version_version_published_at_idx" ON "_articles_v" USING btree ("version_published_at");
  CREATE INDEX "_articles_v_version_version_updated_at_idx" ON "_articles_v" USING btree ("version_updated_at");
  CREATE INDEX "_articles_v_version_version_created_at_idx" ON "_articles_v" USING btree ("version_created_at");
  CREATE INDEX "_articles_v_version_version_deleted_at_idx" ON "_articles_v" USING btree ("version_deleted_at");
  CREATE INDEX "_articles_v_version_version__status_idx" ON "_articles_v" USING btree ("version__status");
  CREATE INDEX "_articles_v_created_at_idx" ON "_articles_v" USING btree ("created_at");
  CREATE INDEX "_articles_v_updated_at_idx" ON "_articles_v" USING btree ("updated_at");
  CREATE INDEX "_articles_v_latest_idx" ON "_articles_v" USING btree ("latest");
  CREATE INDEX "_articles_v_parent_updated_idx" ON "_articles_v" USING btree ("parent_id","updated_at");
  CREATE INDEX "projects_detail_media_items_order_idx" ON "projects_detail_media_items" USING btree ("_order");
  CREATE INDEX "projects_detail_media_items_parent_id_idx" ON "projects_detail_media_items" USING btree ("_parent_id");
  CREATE INDEX "projects_detail_media_items_media_idx" ON "projects_detail_media_items" USING btree ("media_id");
  CREATE INDEX "projects_gallery_order_idx" ON "projects_gallery" USING btree ("_order");
  CREATE INDEX "projects_gallery_parent_id_idx" ON "projects_gallery" USING btree ("_parent_id");
  CREATE INDEX "projects_gallery_media_idx" ON "projects_gallery" USING btree ("media_id");
  CREATE INDEX "projects_categories_order_idx" ON "projects_categories" USING btree ("order");
  CREATE INDEX "projects_categories_parent_idx" ON "projects_categories" USING btree ("parent_id");
  CREATE INDEX "projects__order_idx" ON "projects" USING btree ("_order");
  CREATE INDEX "projects_primary_media_primary_media_media_idx" ON "projects" USING btree ("primary_media_media_id");
  CREATE INDEX "projects_image_idx" ON "projects" USING btree ("image_id");
  CREATE INDEX "projects_meta_meta_image_idx" ON "projects" USING btree ("meta_image_id");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects_deleted_at_idx" ON "projects" USING btree ("deleted_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE INDEX "projects_texts_parent_path_order_idx" ON "projects_texts" USING btree ("parent_id","path","order");
  CREATE INDEX "projects_rels_order_idx" ON "projects_rels" USING btree ("order");
  CREATE INDEX "projects_rels_parent_idx" ON "projects_rels" USING btree ("parent_id");
  CREATE INDEX "projects_rels_path_idx" ON "projects_rels" USING btree ("path");
  CREATE INDEX "projects_rels_skills_id_idx" ON "projects_rels" USING btree ("skills_id");
  CREATE INDEX "_projects_v_version_detail_media_items_order_idx" ON "_projects_v_version_detail_media_items" USING btree ("_order");
  CREATE INDEX "_projects_v_version_detail_media_items_parent_id_idx" ON "_projects_v_version_detail_media_items" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_detail_media_items_media_idx" ON "_projects_v_version_detail_media_items" USING btree ("media_id");
  CREATE INDEX "_projects_v_version_gallery_order_idx" ON "_projects_v_version_gallery" USING btree ("_order");
  CREATE INDEX "_projects_v_version_gallery_parent_id_idx" ON "_projects_v_version_gallery" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_gallery_media_idx" ON "_projects_v_version_gallery" USING btree ("media_id");
  CREATE INDEX "_projects_v_version_categories_order_idx" ON "_projects_v_version_categories" USING btree ("order");
  CREATE INDEX "_projects_v_version_categories_parent_idx" ON "_projects_v_version_categories" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version__order_idx" ON "_projects_v" USING btree ("version__order");
  CREATE INDEX "_projects_v_version_primary_media_version_primary_media__idx" ON "_projects_v" USING btree ("version_primary_media_media_id");
  CREATE INDEX "_projects_v_version_version_image_idx" ON "_projects_v" USING btree ("version_image_id");
  CREATE INDEX "_projects_v_version_meta_version_meta_image_idx" ON "_projects_v" USING btree ("version_meta_image_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version_deleted_at_idx" ON "_projects_v" USING btree ("version_deleted_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE INDEX "_projects_v_parent_updated_idx" ON "_projects_v" USING btree ("parent_id","updated_at");
  CREATE INDEX "_projects_v_texts_parent_path_order_idx" ON "_projects_v_texts" USING btree ("parent_id","path","order");
  CREATE INDEX "_projects_v_rels_order_idx" ON "_projects_v_rels" USING btree ("order");
  CREATE INDEX "_projects_v_rels_parent_idx" ON "_projects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_projects_v_rels_path_idx" ON "_projects_v_rels" USING btree ("path");
  CREATE INDEX "_projects_v_rels_skills_id_idx" ON "_projects_v_rels" USING btree ("skills_id");
  CREATE INDEX "media_folder_idx" ON "media" USING btree ("folder_id");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE INDEX "media_deleted_at_idx" ON "media" USING btree ("deleted_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_thumbnail_sizes_thumbnail_filename_idx" ON "media" USING btree ("sizes_thumbnail_filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_content_sizes_content_filename_idx" ON "media" USING btree ("sizes_content_filename");
  CREATE INDEX "media_sizes_hero_sizes_hero_filename_idx" ON "media" USING btree ("sizes_hero_filename");
  CREATE INDEX "media_sizes_og_sizes_og_filename_idx" ON "media" USING btree ("sizes_og_filename");
  CREATE INDEX "about_images_order_idx" ON "about_images" USING btree ("_order");
  CREATE INDEX "about_images_parent_id_idx" ON "about_images" USING btree ("_parent_id");
  CREATE INDEX "about_updated_at_idx" ON "about" USING btree ("updated_at");
  CREATE INDEX "about_created_at_idx" ON "about" USING btree ("created_at");
  CREATE INDEX "about_texts_parent_path_order_idx" ON "about_texts" USING btree ("parent_id","path","order");
  CREATE INDEX "about_rels_order_idx" ON "about_rels" USING btree ("order");
  CREATE INDEX "about_rels_parent_idx" ON "about_rels" USING btree ("parent_id");
  CREATE INDEX "about_rels_path_idx" ON "about_rels" USING btree ("path");
  CREATE INDEX "about_rels_media_id_idx" ON "about_rels" USING btree ("media_id");
  CREATE INDEX "experiences__order_idx" ON "experiences" USING btree ("_order");
  CREATE INDEX "experiences_updated_at_idx" ON "experiences" USING btree ("updated_at");
  CREATE INDEX "experiences_created_at_idx" ON "experiences" USING btree ("created_at");
  CREATE INDEX "experiences_deleted_at_idx" ON "experiences" USING btree ("deleted_at");
  CREATE INDEX "educations__order_idx" ON "educations" USING btree ("_order");
  CREATE INDEX "educations_updated_at_idx" ON "educations" USING btree ("updated_at");
  CREATE INDEX "educations_created_at_idx" ON "educations" USING btree ("created_at");
  CREATE INDEX "educations_deleted_at_idx" ON "educations" USING btree ("deleted_at");
  CREATE INDEX "certificates_issued_at_idx" ON "certificates" USING btree ("issued_at");
  CREATE INDEX "certificates_image_idx" ON "certificates" USING btree ("image_id");
  CREATE INDEX "certificates_updated_at_idx" ON "certificates" USING btree ("updated_at");
  CREATE INDEX "certificates_created_at_idx" ON "certificates" USING btree ("created_at");
  CREATE INDEX "certificates_deleted_at_idx" ON "certificates" USING btree ("deleted_at");
  CREATE INDEX "services__order_idx" ON "services" USING btree ("_order");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE INDEX "services_deleted_at_idx" ON "services" USING btree ("deleted_at");
  CREATE INDEX "services_texts_parent_path_order_idx" ON "services_texts" USING btree ("parent_id","path","order");
  CREATE INDEX "skills__order_idx" ON "skills" USING btree ("_order");
  CREATE INDEX "skills_group_idx" ON "skills" USING btree ("group");
  CREATE INDEX "skills_updated_at_idx" ON "skills" USING btree ("updated_at");
  CREATE INDEX "skills_created_at_idx" ON "skills" USING btree ("created_at");
  CREATE INDEX "skills_deleted_at_idx" ON "skills" USING btree ("deleted_at");
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "users_rels_order_idx" ON "users_rels" USING btree ("order");
  CREATE INDEX "users_rels_parent_idx" ON "users_rels" USING btree ("parent_id");
  CREATE INDEX "users_rels_path_idx" ON "users_rels" USING btree ("path");
  CREATE INDEX "users_rels_roles_id_idx" ON "users_rels" USING btree ("roles_id");
  CREATE UNIQUE INDEX "roles_name_idx" ON "roles" USING btree ("name");
  CREATE INDEX "roles_updated_at_idx" ON "roles" USING btree ("updated_at");
  CREATE INDEX "roles_created_at_idx" ON "roles" USING btree ("created_at");
  CREATE INDEX "audit_logs_action_idx" ON "audit_logs" USING btree ("action");
  CREATE INDEX "audit_logs_entity_type_idx" ON "audit_logs" USING btree ("entity_type");
  CREATE INDEX "audit_logs_document_id_idx" ON "audit_logs" USING btree ("document_id");
  CREATE INDEX "audit_logs_actor_idx" ON "audit_logs" USING btree ("actor_id");
  CREATE INDEX "audit_logs_updated_at_idx" ON "audit_logs" USING btree ("updated_at");
  CREATE INDEX "audit_logs_created_at_idx" ON "audit_logs" USING btree ("created_at");
  CREATE UNIQUE INDEX "redirects_from_idx" ON "redirects" USING btree ("from");
  CREATE INDEX "redirects_updated_at_idx" ON "redirects" USING btree ("updated_at");
  CREATE INDEX "redirects_created_at_idx" ON "redirects" USING btree ("created_at");
  CREATE INDEX "redirects_rels_order_idx" ON "redirects_rels" USING btree ("order");
  CREATE INDEX "redirects_rels_parent_idx" ON "redirects_rels" USING btree ("parent_id");
  CREATE INDEX "redirects_rels_path_idx" ON "redirects_rels" USING btree ("path");
  CREATE INDEX "redirects_rels_articles_id_idx" ON "redirects_rels" USING btree ("articles_id");
  CREATE INDEX "redirects_rels_projects_id_idx" ON "redirects_rels" USING btree ("projects_id");
  CREATE INDEX "forms_emails_order_idx" ON "forms_emails" USING btree ("_order");
  CREATE INDEX "forms_emails_parent_id_idx" ON "forms_emails" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "forms_slug_idx" ON "forms" USING btree ("slug");
  CREATE INDEX "forms_updated_at_idx" ON "forms" USING btree ("updated_at");
  CREATE INDEX "forms_created_at_idx" ON "forms" USING btree ("created_at");
  CREATE INDEX "forms_rels_order_idx" ON "forms_rels" USING btree ("order");
  CREATE INDEX "forms_rels_parent_idx" ON "forms_rels" USING btree ("parent_id");
  CREATE INDEX "forms_rels_path_idx" ON "forms_rels" USING btree ("path");
  CREATE INDEX "forms_rels_articles_id_idx" ON "forms_rels" USING btree ("articles_id");
  CREATE INDEX "forms_rels_projects_id_idx" ON "forms_rels" USING btree ("projects_id");
  CREATE INDEX "form_submissions_submission_data_order_idx" ON "form_submissions_submission_data" USING btree ("_order");
  CREATE INDEX "form_submissions_submission_data_parent_id_idx" ON "form_submissions_submission_data" USING btree ("_parent_id");
  CREATE INDEX "form_submissions_submitted_by_summary_idx" ON "form_submissions" USING btree ("submitted_by_summary");
  CREATE INDEX "form_submissions_form_idx" ON "form_submissions" USING btree ("form_id");
  CREATE INDEX "form_submissions_updated_at_idx" ON "form_submissions" USING btree ("updated_at");
  CREATE INDEX "form_submissions_created_at_idx" ON "form_submissions" USING btree ("created_at");
  CREATE UNIQUE INDEX "mail_threads_thread_key_idx" ON "mail_threads" USING btree ("thread_key");
  CREATE INDEX "mail_threads_normalized_subject_idx" ON "mail_threads" USING btree ("normalized_subject");
  CREATE INDEX "mail_threads_counterparty_name_idx" ON "mail_threads" USING btree ("counterparty_name");
  CREATE INDEX "mail_threads_counterparty_email_idx" ON "mail_threads" USING btree ("counterparty_email");
  CREATE INDEX "mail_threads_source_form_submission_idx" ON "mail_threads" USING btree ("source_form_submission_id");
  CREATE INDEX "mail_threads_last_message_at_idx" ON "mail_threads" USING btree ("last_message_at");
  CREATE INDEX "mail_threads_updated_at_idx" ON "mail_threads" USING btree ("updated_at");
  CREATE INDEX "mail_threads_created_at_idx" ON "mail_threads" USING btree ("created_at");
  CREATE INDEX "mail_threads_counts_cover_idx" ON "mail_threads" USING btree ("folder","is_read","is_starred");
  CREATE INDEX "mail_threads_folder_last_msg_idx" ON "mail_threads" USING btree ("folder","last_message_at");
  CREATE INDEX "mail_threads_rels_order_idx" ON "mail_threads_rels" USING btree ("order");
  CREATE INDEX "mail_threads_rels_parent_idx" ON "mail_threads_rels" USING btree ("parent_id");
  CREATE INDEX "mail_threads_rels_path_idx" ON "mail_threads_rels" USING btree ("path");
  CREATE INDEX "mail_threads_rels_mail_labels_id_idx" ON "mail_threads_rels" USING btree ("mail_labels_id");
  CREATE UNIQUE INDEX "mail_messages_resend_email_id_idx" ON "mail_messages" USING btree ("resend_email_id");
  CREATE INDEX "mail_messages_rfc_message_id_idx" ON "mail_messages" USING btree ("rfc_message_id");
  CREATE INDEX "mail_messages_in_reply_to_idx" ON "mail_messages" USING btree ("in_reply_to");
  CREATE INDEX "mail_messages_from_address_idx" ON "mail_messages" USING btree ("from_address");
  CREATE INDEX "mail_messages_sent_at_idx" ON "mail_messages" USING btree ("sent_at");
  CREATE INDEX "mail_messages_updated_at_idx" ON "mail_messages" USING btree ("updated_at");
  CREATE INDEX "mail_messages_created_at_idx" ON "mail_messages" USING btree ("created_at");
  CREATE INDEX "mail_messages_thread_sent_idx" ON "mail_messages" USING btree ("thread_id","sent_at");
  CREATE INDEX "mail_messages_rels_order_idx" ON "mail_messages_rels" USING btree ("order");
  CREATE INDEX "mail_messages_rels_parent_idx" ON "mail_messages_rels" USING btree ("parent_id");
  CREATE INDEX "mail_messages_rels_path_idx" ON "mail_messages_rels" USING btree ("path");
  CREATE INDEX "mail_messages_rels_mail_attachments_id_idx" ON "mail_messages_rels" USING btree ("mail_attachments_id");
  CREATE INDEX "mail_attachments_resend_attachment_id_idx" ON "mail_attachments" USING btree ("resend_attachment_id");
  CREATE INDEX "mail_attachments_content_id_idx" ON "mail_attachments" USING btree ("content_id");
  CREATE INDEX "mail_attachments_sha256_idx" ON "mail_attachments" USING btree ("sha256");
  CREATE INDEX "mail_attachments_updated_at_idx" ON "mail_attachments" USING btree ("updated_at");
  CREATE INDEX "mail_attachments_created_at_idx" ON "mail_attachments" USING btree ("created_at");
  CREATE UNIQUE INDEX "mail_attachments_filename_idx" ON "mail_attachments" USING btree ("filename");
  CREATE UNIQUE INDEX "mail_labels_slug_idx" ON "mail_labels" USING btree ("slug");
  CREATE INDEX "mail_labels_updated_at_idx" ON "mail_labels" USING btree ("updated_at");
  CREATE INDEX "mail_labels_created_at_idx" ON "mail_labels" USING btree ("created_at");
  CREATE UNIQUE INDEX "mail_webhook_events_svix_id_idx" ON "mail_webhook_events" USING btree ("svix_id");
  CREATE INDEX "mail_webhook_events_event_type_idx" ON "mail_webhook_events" USING btree ("event_type");
  CREATE INDEX "mail_webhook_events_resend_email_id_idx" ON "mail_webhook_events" USING btree ("resend_email_id");
  CREATE INDEX "mail_webhook_events_processing_state_idx" ON "mail_webhook_events" USING btree ("processing_state");
  CREATE INDEX "mail_webhook_events_updated_at_idx" ON "mail_webhook_events" USING btree ("updated_at");
  CREATE INDEX "mail_webhook_events_created_at_idx" ON "mail_webhook_events" USING btree ("created_at");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_workflow_slug_idx" ON "payload_jobs" USING btree ("workflow_slug");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_concurrency_key_idx" ON "payload_jobs" USING btree ("concurrency_key");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_jobs_queue_wait_created_idx" ON "payload_jobs" USING btree ("queue","wait_until","created_at");
  CREATE INDEX "payload_folders_folder_type_order_idx" ON "payload_folders_folder_type" USING btree ("order");
  CREATE INDEX "payload_folders_folder_type_parent_idx" ON "payload_folders_folder_type" USING btree ("parent_id");
  CREATE INDEX "payload_folders_name_idx" ON "payload_folders" USING btree ("name");
  CREATE INDEX "payload_folders_folder_idx" ON "payload_folders" USING btree ("folder_id");
  CREATE INDEX "payload_folders_updated_at_idx" ON "payload_folders" USING btree ("updated_at");
  CREATE INDEX "payload_folders_created_at_idx" ON "payload_folders" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_articles_id_idx" ON "payload_locked_documents_rels" USING btree ("articles_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_about_id_idx" ON "payload_locked_documents_rels" USING btree ("about_id");
  CREATE INDEX "payload_locked_documents_rels_experiences_id_idx" ON "payload_locked_documents_rels" USING btree ("experiences_id");
  CREATE INDEX "payload_locked_documents_rels_educations_id_idx" ON "payload_locked_documents_rels" USING btree ("educations_id");
  CREATE INDEX "payload_locked_documents_rels_certificates_id_idx" ON "payload_locked_documents_rels" USING btree ("certificates_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_skills_id_idx" ON "payload_locked_documents_rels" USING btree ("skills_id");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_roles_id_idx" ON "payload_locked_documents_rels" USING btree ("roles_id");
  CREATE INDEX "payload_locked_documents_rels_audit_logs_id_idx" ON "payload_locked_documents_rels" USING btree ("audit_logs_id");
  CREATE INDEX "payload_locked_documents_rels_redirects_id_idx" ON "payload_locked_documents_rels" USING btree ("redirects_id");
  CREATE INDEX "payload_locked_documents_rels_forms_id_idx" ON "payload_locked_documents_rels" USING btree ("forms_id");
  CREATE INDEX "payload_locked_documents_rels_form_submissions_id_idx" ON "payload_locked_documents_rels" USING btree ("form_submissions_id");
  CREATE INDEX "payload_locked_documents_rels_mail_threads_id_idx" ON "payload_locked_documents_rels" USING btree ("mail_threads_id");
  CREATE INDEX "payload_locked_documents_rels_mail_attachments_id_idx" ON "payload_locked_documents_rels" USING btree ("mail_attachments_id");
  CREATE INDEX "payload_locked_documents_rels_mail_labels_id_idx" ON "payload_locked_documents_rels" USING btree ("mail_labels_id");
  CREATE INDEX "payload_locked_documents_rels_payload_folders_id_idx" ON "payload_locked_documents_rels" USING btree ("payload_folders_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "payload_query_presets_updated_at_idx" ON "payload_query_presets" USING btree ("updated_at");
  CREATE INDEX "payload_query_presets_created_at_idx" ON "payload_query_presets" USING btree ("created_at");
  CREATE INDEX "payload_query_presets_rels_order_idx" ON "payload_query_presets_rels" USING btree ("order");
  CREATE INDEX "payload_query_presets_rels_parent_idx" ON "payload_query_presets_rels" USING btree ("parent_id");
  CREATE INDEX "payload_query_presets_rels_path_idx" ON "payload_query_presets_rels" USING btree ("path");
  CREATE INDEX "payload_query_presets_rels_users_id_idx" ON "payload_query_presets_rels" USING btree ("users_id");
  CREATE INDEX "payload_query_presets_rels_roles_id_idx" ON "payload_query_presets_rels" USING btree ("roles_id");
  CREATE INDEX "header_profile_image_idx" ON "header" USING btree ("profile_image_id");
  CREATE INDEX "header_texts_parent_path_order_idx" ON "header_texts" USING btree ("parent_id","path","order");
  CREATE INDEX "site_settings_alumni_of_order_idx" ON "site_settings_alumni_of" USING btree ("_order");
  CREATE INDEX "site_settings_alumni_of_parent_id_idx" ON "site_settings_alumni_of" USING btree ("_parent_id");
  CREATE INDEX "site_settings_og_image_idx" ON "site_settings" USING btree ("og_image_id");
  CREATE INDEX "site_settings_articles_hub_seo_articles_hub_seo_og_image_idx" ON "site_settings" USING btree ("articles_hub_seo_og_image_id");
  CREATE INDEX "site_settings_projects_hub_seo_projects_hub_seo_og_image_idx" ON "site_settings" USING btree ("projects_hub_seo_og_image_id");
  CREATE INDEX "site_settings_texts_parent_path_order_idx" ON "site_settings_texts" USING btree ("parent_id","path","order");
  CREATE INDEX "site_settings_rels_order_idx" ON "site_settings_rels" USING btree ("order");
  CREATE INDEX "site_settings_rels_parent_idx" ON "site_settings_rels" USING btree ("parent_id");
  CREATE INDEX "site_settings_rels_path_idx" ON "site_settings_rels" USING btree ("path");
  CREATE INDEX "site_settings_rels_skills_id_idx" ON "site_settings_rels" USING btree ("skills_id");
  CREATE INDEX "navigation_items_order_idx" ON "navigation_items" USING btree ("_order");
  CREATE INDEX "navigation_items_parent_id_idx" ON "navigation_items" USING btree ("_parent_id");
  CREATE INDEX "footer_social_links_order_idx" ON "footer_social_links" USING btree ("_order");
  CREATE INDEX "footer_social_links_parent_id_idx" ON "footer_social_links" USING btree ("_parent_id");
  CREATE INDEX "footer_profiles_order_idx" ON "footer_profiles" USING btree ("_order");
  CREATE INDEX "footer_profiles_parent_id_idx" ON "footer_profiles" USING btree ("_parent_id");
  CREATE INDEX "footer_contact_info_order_idx" ON "footer_contact_info" USING btree ("_order");
  CREATE INDEX "footer_contact_info_parent_id_idx" ON "footer_contact_info" USING btree ("_parent_id");
  CREATE INDEX "footer_texts_parent_path_order_idx" ON "footer_texts" USING btree ("parent_id","path","order");
  CREATE INDEX "custom_code_meta_tags_order_idx" ON "custom_code_meta_tags" USING btree ("_order");
  CREATE INDEX "custom_code_meta_tags_parent_id_idx" ON "custom_code_meta_tags" USING btree ("_parent_id");
  CREATE INDEX "custom_code_link_tags_order_idx" ON "custom_code_link_tags" USING btree ("_order");
  CREATE INDEX "custom_code_link_tags_parent_id_idx" ON "custom_code_link_tags" USING btree ("_parent_id");
  CREATE INDEX "_custom_code_v_version_meta_tags_order_idx" ON "_custom_code_v_version_meta_tags" USING btree ("_order");
  CREATE INDEX "_custom_code_v_version_meta_tags_parent_id_idx" ON "_custom_code_v_version_meta_tags" USING btree ("_parent_id");
  CREATE INDEX "_custom_code_v_version_link_tags_order_idx" ON "_custom_code_v_version_link_tags" USING btree ("_order");
  CREATE INDEX "_custom_code_v_version_link_tags_parent_id_idx" ON "_custom_code_v_version_link_tags" USING btree ("_parent_id");
  CREATE INDEX "_custom_code_v_created_at_idx" ON "_custom_code_v" USING btree ("created_at");
  CREATE INDEX "_custom_code_v_updated_at_idx" ON "_custom_code_v" USING btree ("updated_at");
  CREATE INDEX "mail_message_bodies_blob_key_idx" ON "mail_message_bodies" USING btree ("blob_key");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "articles_detail_media_items" CASCADE;
  DROP TABLE "articles_gallery" CASCADE;
  DROP TABLE "articles" CASCADE;
  DROP TABLE "_articles_v_version_detail_media_items" CASCADE;
  DROP TABLE "_articles_v_version_gallery" CASCADE;
  DROP TABLE "_articles_v" CASCADE;
  DROP TABLE "projects_detail_media_items" CASCADE;
  DROP TABLE "projects_gallery" CASCADE;
  DROP TABLE "projects_categories" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "projects_texts" CASCADE;
  DROP TABLE "projects_rels" CASCADE;
  DROP TABLE "_projects_v_version_detail_media_items" CASCADE;
  DROP TABLE "_projects_v_version_gallery" CASCADE;
  DROP TABLE "_projects_v_version_categories" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "_projects_v_texts" CASCADE;
  DROP TABLE "_projects_v_rels" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "about_images" CASCADE;
  DROP TABLE "about" CASCADE;
  DROP TABLE "about_texts" CASCADE;
  DROP TABLE "about_rels" CASCADE;
  DROP TABLE "experiences" CASCADE;
  DROP TABLE "educations" CASCADE;
  DROP TABLE "certificates" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_texts" CASCADE;
  DROP TABLE "skills" CASCADE;
  DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "users_rels" CASCADE;
  DROP TABLE "roles" CASCADE;
  DROP TABLE "audit_logs" CASCADE;
  DROP TABLE "redirects" CASCADE;
  DROP TABLE "redirects_rels" CASCADE;
  DROP TABLE "forms_emails" CASCADE;
  DROP TABLE "forms" CASCADE;
  DROP TABLE "forms_rels" CASCADE;
  DROP TABLE "form_submissions_submission_data" CASCADE;
  DROP TABLE "form_submissions" CASCADE;
  DROP TABLE "mail_threads" CASCADE;
  DROP TABLE "mail_threads_rels" CASCADE;
  DROP TABLE "mail_messages" CASCADE;
  DROP TABLE "mail_messages_rels" CASCADE;
  DROP TABLE "mail_attachments" CASCADE;
  DROP TABLE "mail_labels" CASCADE;
  DROP TABLE "mail_webhook_events" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_folders_folder_type" CASCADE;
  DROP TABLE "payload_folders" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "payload_query_presets" CASCADE;
  DROP TABLE "payload_query_presets_rels" CASCADE;
  DROP TABLE "header" CASCADE;
  DROP TABLE "header_texts" CASCADE;
  DROP TABLE "site_settings_alumni_of" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_texts" CASCADE;
  DROP TABLE "site_settings_rels" CASCADE;
  DROP TABLE "navigation_items" CASCADE;
  DROP TABLE "navigation" CASCADE;
  DROP TABLE "footer_social_links" CASCADE;
  DROP TABLE "footer_profiles" CASCADE;
  DROP TABLE "footer_contact_info" CASCADE;
  DROP TABLE "footer" CASCADE;
  DROP TABLE "footer_texts" CASCADE;
  DROP TABLE "custom_code_meta_tags" CASCADE;
  DROP TABLE "custom_code_link_tags" CASCADE;
  DROP TABLE "custom_code" CASCADE;
  DROP TABLE "_custom_code_v_version_meta_tags" CASCADE;
  DROP TABLE "_custom_code_v_version_link_tags" CASCADE;
  DROP TABLE "_custom_code_v" CASCADE;
  DROP TABLE "payload_jobs_stats" CASCADE;
  DROP TABLE "mail_message_bodies" CASCADE;
  DROP TYPE "public"."enum_articles_detail_media_items_source";
  DROP TYPE "public"."enum_articles_gallery_source";
  DROP TYPE "public"."enum_articles_primary_media_mode";
  DROP TYPE "public"."enum_articles_primary_media_source";
  DROP TYPE "public"."enum_articles_detail_media_mode";
  DROP TYPE "public"."enum_articles_detail_media_gallery_layout";
  DROP TYPE "public"."enum_articles_media_mode";
  DROP TYPE "public"."enum_articles_media_source";
  DROP TYPE "public"."enum_articles_gallery_layout";
  DROP TYPE "public"."enum_articles_meta_twitter_card";
  DROP TYPE "public"."enum_articles_category";
  DROP TYPE "public"."enum_articles_status";
  DROP TYPE "public"."enum__articles_v_version_detail_media_items_source";
  DROP TYPE "public"."enum__articles_v_version_gallery_source";
  DROP TYPE "public"."enum__articles_v_version_primary_media_mode";
  DROP TYPE "public"."enum__articles_v_version_primary_media_source";
  DROP TYPE "public"."enum__articles_v_version_detail_media_mode";
  DROP TYPE "public"."enum__articles_v_version_detail_media_gallery_layout";
  DROP TYPE "public"."enum__articles_v_version_media_mode";
  DROP TYPE "public"."enum__articles_v_version_media_source";
  DROP TYPE "public"."enum__articles_v_version_gallery_layout";
  DROP TYPE "public"."enum__articles_v_version_meta_twitter_card";
  DROP TYPE "public"."enum__articles_v_version_category";
  DROP TYPE "public"."enum__articles_v_version_status";
  DROP TYPE "public"."enum_projects_detail_media_items_source";
  DROP TYPE "public"."enum_projects_gallery_source";
  DROP TYPE "public"."enum_projects_categories";
  DROP TYPE "public"."enum_projects_primary_media_mode";
  DROP TYPE "public"."enum_projects_primary_media_source";
  DROP TYPE "public"."enum_projects_detail_media_mode";
  DROP TYPE "public"."enum_projects_detail_media_gallery_layout";
  DROP TYPE "public"."enum_projects_media_mode";
  DROP TYPE "public"."enum_projects_media_source";
  DROP TYPE "public"."enum_projects_gallery_layout";
  DROP TYPE "public"."enum_projects_meta_twitter_card";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum__projects_v_version_detail_media_items_source";
  DROP TYPE "public"."enum__projects_v_version_gallery_source";
  DROP TYPE "public"."enum__projects_v_version_categories";
  DROP TYPE "public"."enum__projects_v_version_primary_media_mode";
  DROP TYPE "public"."enum__projects_v_version_primary_media_source";
  DROP TYPE "public"."enum__projects_v_version_detail_media_mode";
  DROP TYPE "public"."enum__projects_v_version_detail_media_gallery_layout";
  DROP TYPE "public"."enum__projects_v_version_media_mode";
  DROP TYPE "public"."enum__projects_v_version_media_source";
  DROP TYPE "public"."enum__projects_v_version_gallery_layout";
  DROP TYPE "public"."enum__projects_v_version_meta_twitter_card";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum_services_icon_font";
  DROP TYPE "public"."enum_skills_group";
  DROP TYPE "public"."enum_skills_color";
  DROP TYPE "public"."enum_roles_levels_articles";
  DROP TYPE "public"."enum_roles_levels_projects";
  DROP TYPE "public"."enum_roles_levels_media";
  DROP TYPE "public"."enum_roles_levels_forms";
  DROP TYPE "public"."enum_roles_levels_form_submissions";
  DROP TYPE "public"."enum_roles_levels_about";
  DROP TYPE "public"."enum_roles_levels_experiences";
  DROP TYPE "public"."enum_roles_levels_educations";
  DROP TYPE "public"."enum_roles_levels_certificates";
  DROP TYPE "public"."enum_roles_levels_services";
  DROP TYPE "public"."enum_roles_levels_skills";
  DROP TYPE "public"."enum_roles_levels_redirects";
  DROP TYPE "public"."enum_roles_levels_header";
  DROP TYPE "public"."enum_roles_levels_site_settings";
  DROP TYPE "public"."enum_roles_levels_navigation";
  DROP TYPE "public"."enum_roles_levels_footer";
  DROP TYPE "public"."enum_roles_levels_custom_code";
  DROP TYPE "public"."enum_audit_logs_action";
  DROP TYPE "public"."enum_audit_logs_entity_kind";
  DROP TYPE "public"."enum_redirects_to_type";
  DROP TYPE "public"."enum_redirects_type";
  DROP TYPE "public"."enum_forms_confirmation_type";
  DROP TYPE "public"."enum_forms_redirect_type";
  DROP TYPE "public"."enum_mail_threads_folder";
  DROP TYPE "public"."enum_mail_messages_direction";
  DROP TYPE "public"."enum_mail_messages_status";
  DROP TYPE "public"."enum_mail_attachments_disposition";
  DROP TYPE "public"."enum_mail_webhook_events_processing_state";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_log_parent_task_slug";
  DROP TYPE "public"."enum_payload_jobs_workflow_slug";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_payload_folders_folder_type";
  DROP TYPE "public"."enum_payload_query_presets_access_read_constraint";
  DROP TYPE "public"."enum_payload_query_presets_access_update_constraint";
  DROP TYPE "public"."enum_payload_query_presets_access_delete_constraint";
  DROP TYPE "public"."enum_payload_query_presets_related_collection";
  DROP TYPE "public"."enum_header_articles_header_background_preset";
  DROP TYPE "public"."enum_header_articles_header_accent_tone";
  DROP TYPE "public"."enum_header_articles_header_default_layout";
  DROP TYPE "public"."enum_header_projects_header_background_preset";
  DROP TYPE "public"."enum_header_projects_header_accent_tone";
  DROP TYPE "public"."enum_header_projects_header_default_layout";
  DROP TYPE "public"."enum_header_article_detail_header_background_preset";
  DROP TYPE "public"."enum_header_article_detail_header_accent_tone";
  DROP TYPE "public"."enum_header_project_detail_header_background_preset";
  DROP TYPE "public"."enum_header_project_detail_header_accent_tone";
  DROP TYPE "public"."enum_navigation_items_position";
  DROP TYPE "public"."enum_footer_social_links_platform";
  DROP TYPE "public"."enum_footer_social_links_icon_name";
  DROP TYPE "public"."enum_footer_contact_info_type";
  DROP TYPE "public"."enum_footer_contact_info_icon_name";
  DROP TYPE "public"."enum_footer_contact_info_class_name";
  DROP TYPE "public"."enum_custom_code_meta_tags_attribute";
  DROP TYPE "public"."enum_custom_code_meta_tags_scope";
  DROP TYPE "public"."enum_custom_code_link_tags_scope";
  DROP TYPE "public"."enum_custom_code_link_tags_cross_origin";
  DROP TYPE "public"."enum_custom_code_head_code_scope";
  DROP TYPE "public"."enum_custom_code_custom_css_scope";
  DROP TYPE "public"."enum_custom_code_after_footer_scope";
  DROP TYPE "public"."enum_custom_code_body_start_scope";
  DROP TYPE "public"."enum_custom_code_body_end_scope";
  DROP TYPE "public"."enum_custom_code_body_end_strategy";
  DROP TYPE "public"."enum__custom_code_v_version_meta_tags_attribute";
  DROP TYPE "public"."enum__custom_code_v_version_meta_tags_scope";
  DROP TYPE "public"."enum__custom_code_v_version_link_tags_scope";
  DROP TYPE "public"."enum__custom_code_v_version_link_tags_cross_origin";
  DROP TYPE "public"."enum__custom_code_v_version_head_code_scope";
  DROP TYPE "public"."enum__custom_code_v_version_custom_css_scope";
  DROP TYPE "public"."enum__custom_code_v_version_after_footer_scope";
  DROP TYPE "public"."enum__custom_code_v_version_body_start_scope";
  DROP TYPE "public"."enum__custom_code_v_version_body_end_scope";
  DROP TYPE "public"."enum__custom_code_v_version_body_end_strategy";`)
}
