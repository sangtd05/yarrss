package mysql

import (
	"database/sql"
	"fmt"
	"log"
)

var migrations = []func(*sql.DB) error{
	m01_initial,
}

var maxVersion = int64(len(migrations))

func migrate(db *sql.DB) error {
	if _, err := db.Exec(
		`create table if not exists schema_version (
			version bigint not null primary key
		) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_unicode_ci`,
	); err != nil {
		return fmt.Errorf("create schema_version table: %w", err)
	}

	var version int64
	err := db.QueryRow(
		`select coalesce(max(version), 0) from schema_version`,
	).Scan(&version)
	if err != nil {
		return fmt.Errorf("read schema version: %w", err)
	}

	if version >= maxVersion {
		return nil
	}

	log.Printf("db version is %d. migrating to %d", version, maxVersion)

	for v := version + 1; v <= maxVersion; v++ {
		log.Printf("[migration:%d] starting", v)

		if err := migrations[v-1](db); err != nil {
			return fmt.Errorf("migration %d: %w", v, err)
		}

		if _, err := db.Exec(
			`insert ignore into schema_version (version) values (?)`, v,
		); err != nil {
			return fmt.Errorf("migration %d record version: %w", v, err)
		}

		log.Printf("[migration:%d] done", v)
	}
	return nil
}

func m01_initial(db *sql.DB) error {
	statements := []string{
		`create table if not exists folders (
			id          bigint not null auto_increment primary key,
			title       varchar(255) not null,
			is_expanded boolean not null default false,
			unique key idx_folder_title (title)
		) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_unicode_ci`,

		`create table if not exists feeds (
			id          bigint not null auto_increment primary key,
			folder_id   bigint null,
			title       varchar(512) not null,
			description text,
			link        text,
			feed_link   varchar(512) not null,
			icon        longblob,
			unique key idx_feed_feed_link (feed_link),
			key idx_feed_folder_id (folder_id),
			constraint fk_feed_folder foreign key (folder_id)
				references folders(id) on delete set null
		) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_unicode_ci`,

		`create table if not exists items (
			id           bigint not null auto_increment primary key,
			guid         varchar(512) not null,
			feed_id      bigint not null,
			title        text,
			link         text,
			content      mediumtext,
			date         datetime(6),
			date_arrived datetime(6),
			last_arrived datetime(6),
			status       int,
			media_links  json,
			search       text,
			unique key idx_item_guid (feed_id, guid),
			key idx_item_feed_id (feed_id),
			key idx_item__date_id_status (date, id, status),
			constraint fk_item_feed foreign key (feed_id)
				references feeds(id) on delete cascade
		) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_unicode_ci`,

		"create table if not exists settings (`key` varchar(191) not null primary key, val json) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_unicode_ci",

		`create table if not exists feed_states (
			feed_id        bigint not null primary key,
			last_refreshed datetime(6) not null default '1970-01-01 00:00:00.000000',
			last_error     text not null,
			http_lmod      text not null,
			http_etag      text not null,
			constraint fk_feed_state_feed foreign key (feed_id)
				references feeds(id) on delete cascade
		) engine=InnoDB default charset=utf8mb4 collate=utf8mb4_unicode_ci`,
	}

	for _, stmt := range statements {
		if _, err := db.Exec(stmt); err != nil {
			return err
		}
	}
	return nil
}
