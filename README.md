
## AI Development Experience — Code0

### Activity 1: Repository Architecture Analysis

**Objective:** Understand the existing ServiceMap architecture and identify potential improvements.

**Tool:** Frigga CodeZero AI IDE (VS Code extension).

**Task performed:** Asked CodeZero to analyse the MERN architecture, service creation and retrieval, MongoDB data model, dependency representation, impact-analysis algorithm, potential bugs and possible improvements.

**Key findings:**
- Identified the frontend-to-backend-to-database request flow.
- Explained how MongoDB stores service dependencies.
- Traced the breadth-first search impact-analysis algorithm.
- Identified validation, error-handling and testing gaps.

**CodeZero outcome:** Provided an architecture overview and a list of practical improvements without modifying project files.

**Independent verification:** Pending — source-code findings will be checked manually before implementation.



### Activity 2: Expanding Impact Analysis Test Coverage

**Objective:** Improve confidence in the dependency impact-analysis algorithm.

**Tool:** Frigga CodeZero AI IDE.

**Task performed:** Asked CodeZero to identify missing test scenarios in the existing Vitest test suite.

**CodeZero suggestions:**
- Multiple direct dependents.
- Dependency chains with three or more levels.
- Branching dependency graphs.
- Circular dependency edge cases.
- Unknown service IDs (already covered).

**Implementation:** Added four new unit tests to `backend/tests/impactAnalysis.test.js`.

**Independent verification:** Ran `npm test` from the backend directory.

**Outcome:** All 7 tests passed successfully, including the four newly added scenarios.




### Activity 3: Backend Validation and Error Handling Review

**Objective:** Identify backend validation weaknesses and improve API reliability.

**Tool:** Frigga CodeZero AI IDE.

**Task performed:** Asked CodeZero to review service validation, duplicate handling, ObjectId validation, dependency creation, circular dependency prevention and HTTP error handling.

**Key findings:**
- Backend name and description length restrictions were missing.
- Description type validation needed improvement.
- Delete operations lacked explicit ObjectId validation.
- Case-insensitive duplicate names were not prevented.
- Error handling could be made more consistent.

**Independent verification:** Reviewed the identified model, controller and route implementations.

**Outcome:** Identified essential validation improvements to implement and test.
