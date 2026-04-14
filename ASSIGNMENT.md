
# Assignment Report | Krishna Gupta

## 1. Bugs Identified & Fixed 

* **Pagination Logic:** * *Issue:* The `getPaginated` function used `page * limit` as an offset, causing `page=1` to skip the first set of items.
    * *Fix:* Updated the formula to `(page - 1) * limit` for accurate zero-based indexing.
* **Status Filtering:** * *Issue:* Used `.includes()` for status checks, which led to partial match errors (e.g., 'todo' matching 'in_progress').
    * *Fix:* Changed to exact match (`===`) to ensure data integrity.
* **Task Completion Logic:** * *Issue:* Completing a task was hardcoding the priority to 'medium', losing the original user-set priority.
    * *Fix:* Removed the hardcoded assignment to preserve the task's original priority level.
* **Stats Accuracy:** * *Issue:* Overdue count was inconsistent.
    * *Fix:* Refined the logic to strictly count tasks that are **not** 'done' and have a `dueDate` before the current timestamp.

## 2. New Feature: Task Assignment 

* **Endpoint:** `PATCH /tasks/:id/assign`
* **Implementation:** * Added a new **`assignee`** field to the task model to store the assigned person's name.
    * Created a robust `assignTask` method in the service layer.
    * Added a route with strict validation to ensure the `assignee` is a non-empty string.
* **Design Decision:** I utilized the **PATCH** method for this feature as it represents a partial update to the resource, which is more REST-compliant than using PUT for a single field change.

## 3. Testing Suite 

* **Framework:** Developed using **Jest**.
* **Coverage:** * Unit tests for all core `taskService` functions.
    * Integration tests for the new assignment feature.
    * Validation tests for edge cases (e.g., empty strings, invalid pagination parameters).
* **Result:** All tests passed successfully, ensuring the API is production-ready.

---

