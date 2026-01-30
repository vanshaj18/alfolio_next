import { getAllCourses, getCourseBySlug } from '@/lib/markdown';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export async function generateStaticParams() {
  const courses = await getAllCourses();
  return courses.map((course) => ({
    slug: course.slug,
  }));
}

export default async function CoursePage({ params }: { params: { slug: string } }) {
  const course = await getCourseBySlug(params.slug);
  
  if (!course) {
    notFound();
  }

  return (
    <div className="post">
      <header className="post-header">
        <h1 className="post-title">{course.title}</h1>
        {course.description && (
          <p className="post-description" dangerouslySetInnerHTML={{ __html: course.description }} />
        )}
      </header>

      <article>
        <div className="course">
          {(course.instructor || course.term || course.location || course.time) && (
            <div className="course-info card mt-3 p-3">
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
          )}

          {course.content && (
            <div className="course-content mt-3" dangerouslySetInnerHTML={{ __html: course.content }} />
          )}

          {course.schedule && Array.isArray(course.schedule) && course.schedule.length > 0 && (
            <div className="card mt-3 p-3">
              <h2>Schedule</h2>
              <div className="table-responsive">
                <table className="table table-sm">
                  <thead>
                    <tr>
                      <th>Week</th>
                      <th>Date</th>
                      <th>Topic</th>
                      <th>Materials</th>
                    </tr>
                  </thead>
                  <tbody>
                    {course.schedule.map((entry: any, idx: number) => (
                      <tr key={idx}>
                        <td>{entry.week || '-'}</td>
                        <td>{entry.date || '-'}</td>
                        <td>
                          {entry.topic && (
                            <strong>{entry.topic}</strong>
                          )}
                          {entry.description && (
                            <div className="schedule-description mt-1" dangerouslySetInnerHTML={{ __html: entry.description }} />
                          )}
                        </td>
                        <td>
                          {entry.materials && Array.isArray(entry.materials) && entry.materials.length > 0 && (
                            <ul className="schedule-materials" style={{ margin: 0, paddingLeft: '1.25rem' }}>
                              {entry.materials.map((material: any, matIdx: number) => (
                                <li key={matIdx}>
                                  {material.url ? (
                                    <a 
                                      href={material.url.startsWith('http') ? material.url : material.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                    >
                                      {material.name || material.url}
                                    </a>
                                  ) : (
                                    material.name || '-'
                                  )}
                                </li>
                              ))}
                            </ul>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}
