package factories

import (
	"go.laravel.com/db"
	"go.laravel.com/factory"

	"app/models"
)

var Experience = factory.New(func(fake *factory.Faker) models.Experience {
	return models.Experience{
		Company:  fake.Company(),
		Role:     "Software Engineer",
		Period:   "2024 — Present",
		Points:   db.JSON[[]string]{V: []string{fake.Sentence()}},
		Tech:     db.JSON[[]string]{V: []string{"Go", "Laravel"}},
		Position: 1,
	}
})

var Link = factory.New(func(fake *factory.Faker) models.Link {
	return models.Link{Label: "GitHub", URL: fake.URL(), Position: 1}
})
