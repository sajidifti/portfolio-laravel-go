package feature_test

import (
	"strconv"
	"testing"

	"app/database/factories"
	"app/models"
	"app/tests"
)

func TestThePortfolioPageRenders(t *testing.T) {
	client := tests.New(t)

	client.Get("/").AssertOK().AssertInertia("Portfolio")
}

func TestThePortfolioShowsSavedExperience(t *testing.T) {
	client := tests.New(t)
	client.Create(factories.Experience, func(e *models.Experience) { e.Company = "Banglalink" })

	client.Get("/").AssertOK().AssertProp("experience.0.company", "Banglalink")
}

func itoa(id int64) string {
	return strconv.FormatInt(id, 10)
}
