POSTMAN URL LIST
1. List all tasks

GET

http://127.0.0.1:8000/api/tasks/

2. Create a new task

POST

http://127.0.0.1:8000/api/tasks/


Example JSON body:

{
  "title": "Study PySpark",
  "description": "finish the chapter about window functions",
  "points": 5,
  "completed": false
}

3. Get a specific task

GET

http://127.0.0.1:8000/api/tasks/1/


(Change 1 to any task ID)

4. Update a task
PUT (full update)
http://127.0.0.1:8000/api/tasks/1/


Body:

{
  "title": "Study Spark deeply",
  "description": "finish window + join optimization",
  "points": 8,
  "completed": true
}

PATCH (partial update)
http://127.0.0.1:8000/api/tasks/1/


Example:

{
  "completed": true
}

5. Delete a task

DELETE

http://127.0.0.1:8000/api/tasks/1/

⭐ 6. Get statistics for charts

GET

http://127.0.0.1:8000/api/stats/


Expected Response:

{
  "total_points": 20,
  "completed_points": 10,
  "remaining_points": 10,
  "points_per_day": [
    {
      "created_at__date": "2025-01-10",
      "points": 5
    },
    {
      "created_at__date": "2025-01-11",
      "points": 15
    }
  ]
}
