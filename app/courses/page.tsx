import { getAllCourses } from '@/lib/markdown';
import Link from 'next/link';

export default async function Courses() {
  const courses = await getAllCourses();
  
  return (
    <div className="post">
      <header className="post-header">
        <h1 className="post-title">Courses</h1>
        <p className="post-description">Teaching and course materials</p>
      </header>

      <article>
        {courses.length === 0 ? (
          <div className="card mt-3 p-3">
            <p>No courses available yet.</p>
          </div>
        ) : (
          <div className="courses-list">
            {courses.map((course) => (
              <div key={course.slug} className="card mt-3 p-3">
                <h3>
                  <Link href={`/courses/${course.slug}`}>
                    {course.title}
                  </Link>
                </h3>
                <div className="course-info">
                  {course.instructor && (
                    <p><strong>Instructor:</strong> {course.instructor}</p>
                  )}
                  {course.term && (
                    <p><strong>Term:</strong> {course.term}</p>
                  )}
                  {course.location && (
                    <p><strong>Location:</strong> {course.location}</p>
                  )}
                  {course.time && (
                    <p><strong>Time:</strong> {course.time}</p>
                  )}
                </div>
                {course.description && (
                  <p className="mt-2">{course.description}</p>
                )}
                <Link href={`/courses/${course.slug}`} className="btn btn-sm btn-outline-primary mt-2">
                  View Course Details
                </Link>
              </div>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}
