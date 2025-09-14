Feature: Validation In A Table Of Results

  Scenario: Verify top 3 finishers of the 2023 Las Vegas Grand Prix
    Given I am on the BBC Sport F1 results page for the 2023 Las Vegas Grand Prix
    Then the top 3 finishers should be:
      | Position | Driver                        |
      | 11       | Max VerstappenNORMcLarenMcLaren|
      | 22       | Lando NorrisNORMcLarenMcLaren |
      | 33       | Oscar PiastriPIAMcLarenMcLaren|