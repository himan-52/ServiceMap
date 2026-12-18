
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



### Activity 4: Frontend Quality and Usability Review

**Objective:** Identify frontend improvements in usability, responsiveness, validation and maintainability.

**Tool:** Frigga CodeZero AI IDE.

**Task performed:** Asked CodeZero to review the React frontend, including App.jsx, App.css and index.css.

**Key findings:**
- Improve client-side validation and loading indicators.
- Move the hard-coded API URL into environment configuration.
- Improve error handling and accessibility.
- Split the large App.jsx component into smaller reusable components.
- Improve mobile responsiveness and visual feedback.

**Independent verification:** Reviewed the recommendations against the existing frontend implementation.

**Outcome:** Identified practical improvements and prioritised validation, API configuration and component structure.


### Activity 5: Final Assessment-Readiness Review

**Objective:** Evaluate the completed application for bugs, security weaknesses and assessment readiness.

**Tool:** Frigga CodeZero AI IDE.

**Task performed:** Asked CodeZero to inspect the MERN application, backend APIs, MongoDB model, dependency validation, impact-analysis algorithm and tests.

**Key findings:**
- Recommended environment-based frontend API configuration.
- Identified unrestricted CORS and missing authentication as security considerations.
- Recommended improved loading states and error handling.
- Suggested dependency removal, update functionality and API integration tests.
- Recommended improving frontend component structure.

**Independent verification:** Compared CodeZero's findings against the latest implementation. Some findings were outdated because validation, deletion checks and additional unit tests had already been implemented.

**Outcome:** Established a final improvement checklist and prioritised submission readiness over unnecessary feature expansion.



## Application Screenshot

![ServiceMap Dashboard](screenshots/servicemap-dashboard.png)