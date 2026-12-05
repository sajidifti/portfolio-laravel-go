package models

import (
	"context"
	"time"

	"go.laravel.com/db"
	"go.laravel.com/model"
)

type Profile struct {
	ID        int64     `json:"id"`
	Name      string    `json:"name"`
	Role      string    `json:"role"`
	Location  string    `json:"location"`
	Email     string    `json:"email"`
	Headline  string    `json:"headline"`
	Intro     string    `json:"intro"`
	Now       string    `json:"now"`
	OpenTo    *string   `json:"open_to"`
	Footer    *string   `json:"footer"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type Link struct {
	ID        int64     `json:"id"`
	Label     string    `json:"label"`
	URL       string    `json:"url"`
	Position  int64     `json:"position"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type Experience struct {
	ID        int64             `json:"id"`
	Company   string            `json:"company"`
	Role      string            `json:"role"`
	Note      *string           `json:"note"`
	Period    string            `json:"period"`
	Points    db.JSON[[]string] `json:"points"`
	Tech      db.JSON[[]string] `json:"tech"`
	Position  int64             `json:"position"`
	CreatedAt time.Time         `json:"created_at"`
	UpdatedAt time.Time         `json:"updated_at"`
}

type Project struct {
	ID          int64             `json:"id"`
	Title       string            `json:"title"`
	Description string            `json:"description"`
	URL         *string           `json:"url"`
	Tech        db.JSON[[]string] `json:"tech"`
	Position    int64             `json:"position"`
	CreatedAt   time.Time         `json:"created_at"`
	UpdatedAt   time.Time         `json:"updated_at"`
}

type SkillGroup struct {
	ID        int64             `json:"id"`
	Name      string            `json:"name"`
	Items     db.JSON[[]string] `json:"items"`
	Position  int64             `json:"position"`
	CreatedAt time.Time         `json:"created_at"`
	UpdatedAt time.Time         `json:"updated_at"`
}

type Degree struct {
	ID        int64     `json:"id"`
	Title     string    `json:"title"`
	School    string    `json:"school"`
	Period    string    `json:"period"`
	Grade     *string   `json:"grade"`
	Position  int64     `json:"position"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type Publication struct {
	ID        int64     `json:"id"`
	Title     string    `json:"title"`
	Venue     string    `json:"venue"`
	URL       *string   `json:"url"`
	Position  int64     `json:"position"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

// CurrentProfile returns the site's single profile row, or an empty one before it is first saved...
func CurrentProfile(ctx context.Context) (Profile, error) {
	profile, err := model.Query[Profile]().OrderBy("id").First(ctx)
	if db.IsNotFound(err) {
		return Profile{}, nil
	}

	return profile, err
}
