const API = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

export async function fetchHealth() {
  const res = await fetch(`${API}/api/health`);
  if (!res.ok) throw new Error('Health check failed');
  return res.json();
}

export async function fetchCourses(category = '') {
  const query = category ? `?category=${encodeURIComponent(category)}` : '';
  const res = await fetch(`${API}/api/courses${query}`);
  if (!res.ok) throw new Error('Failed to load courses');
  return res.json();
}

export async function createCourse(course) {
  const res = await fetch(`${API}/api/courses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(course),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || 'Failed to create course');
  }
  return res.json();
}

export async function deleteCourse(id) {
  const res = await fetch(`${API}/api/courses/${id}`, {
    method: 'DELETE',
  });
  if (!res.ok) throw new Error('Failed to delete course');
  return res.json();
}

export async function enrollInCourse(course) {
  const res = await fetch(`${API}/api/courses/${course._id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ enrolledStudents: (course.enrolledStudents || 0) + 1 }),
  });
  if (!res.ok) throw new Error('Failed to enroll');
  return res.json();
}

export { API };
