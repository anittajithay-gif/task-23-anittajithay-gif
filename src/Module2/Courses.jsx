import React, { useState } from 'react'

function Course() {

    const [search, setSearch] = useState("")

    const courses = ["React", "Node", "JavaScript", "Python"]

    const filteredCourses = courses.filter((course) =>
        course.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div>
            <h1>Course Search System</h1>

            <input
                type="text"
                placeholder="Search course..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {
                filteredCourses.map((course, index) => (
                    <h3 key={index}>{course}</h3>
                ))
            }

        </div>
    )
}

export default Course