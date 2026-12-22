package mysql

import (
	"log"

	"github.com/sangtd05/yarrss/src/storage/model"
)

func (s *MySQLStorage) CreateFolder(title string) *model.Folder {
	expanded := true
	result, err := s.db.Exec(`
		insert into folders (title, is_expanded) values (?, ?)
		on duplicate key update
			id = LAST_INSERT_ID(id),
			title = VALUES(title)`,
		title,
		expanded,
	)
	if err != nil {
		log.Print(err)
		return nil
	}
	id, err := result.LastInsertId()
	if err != nil {
		log.Print(err)
		return nil
	}
	return &model.Folder{Id: id, Title: title, IsExpanded: expanded}
}

func (s *MySQLStorage) DeleteFolder(folderId int64) bool {
	_, err := s.db.Exec(`delete from folders where id = ?`, folderId)
	if err != nil {
		log.Print(err)
	}
	return err == nil
}

func (s *MySQLStorage) UpdateFolder(folderId int64, params model.UpdateFolderParams) (bool, error) {
	_, err := s.db.Exec(`
		update folders set
			title       = coalesce(?, title),
			is_expanded = coalesce(?, is_expanded)
		where id = ?
	`,
		params.Title,
		params.IsExpanded,
		folderId,
	)
	if err != nil {
		log.Print(err)
		return false, err
	}
	return true, nil
}

func (s *MySQLStorage) ListFolders() []model.Folder {
	result := make([]model.Folder, 0)
	rows, err := s.db.Query(`
		select id, title, is_expanded
		from folders
		order by lower(title)
	`)
	if err != nil {
		log.Print(err)
		return result
	}
	defer rows.Close()

	for rows.Next() {
		var f model.Folder
		err = rows.Scan(&f.Id, &f.Title, &f.IsExpanded)
		if err != nil {
			log.Print(err)
			return result
		}
		result = append(result, f)
	}
	return result
}
