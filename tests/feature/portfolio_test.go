package feature_test

import (
	"testing"

	"app/tests"
)

func TestThePortfolioPageRenders(t *testing.T) {
	client := tests.New(t)

	client.Get("/").AssertOK().AssertInertia("Portfolio")
}
