import { useEffect, useState } from 'react';
import {
  API,
  createCourse,
  deleteCourse,
  enrollInCourse,
  fetchCourses,
  fetchHealth,
} from './api';

const EMPTY_FORM = {
  title: '',
  description: '',
  instructorName: '',
  price: '',
  category: 'Web Development',
};

const CATEGORIES = [
  'All',
  'Web Development',
  'Data Science',
  'Cloud & DevOps',
  'Mobile Development',
  'Cybersecurity',
];

export default function App() {
  const [courses, setCourses] = useState([]);
  const [health, setHealth] = useState('checking');
  const [category, setCategory] = useState('All');
  const [form, setForm] = useState(EMPTY_FORM);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  async function loadData(selectedCategory = category) {
    setLoading(true);
    setError('');
    try {
      const data = await fetchCourses(selectedCategory === 'All' ? '' : selectedCategory);
      setCourses(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchHealth()
      .then((res) => setHealth(res.status === 'ok' ? 'online' : 'offline'))
      .catch(() => setHealth('offline'));
  }, []);

  useEffect(() => {
    loadData(category);
  }, [category]);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await createCourse({
        ...form,
        price: Number(form.price),
      });
      setForm(EMPTY_FORM);
      await loadData(category);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteCourse(id);
      setCourses((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleEnroll(course) {
    try {
      const updated = await enrollInCourse(course);
      setCourses((prev) => prev.map((c) => (c._id === course._id ? updated : c)));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="page">
      <header className="header">
        <div>
          <span className="eyebrow">CSE343 · Lab 10 Full-Stack Deployment</span>
          <h1>Course Management Hub</h1>
        </div>
        <div className={`status-badge ${health}`}>
          <span className="dot" />
          API: {health === 'online' ? 'Healthy' : health === 'checking' ? 'Checking...' : 'Offline'}
        </div>
      </header>

      <main className="layout">
        <section className="card form-card">
          <h2>Add a Course</h2>
          <form onSubmit={handleSubmit} className="form">
            <label>
              Title
              <input
                required
                placeholder="Complete Web Development Bootcamp"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </label>

            <label>
              Instructor
              <input
                required
                placeholder="Tarek Hassouna"
                value={form.instructorName}
                onChange={(e) => setForm({ ...form, instructorName: e.target.value })}
              />
            </label>

            <div className="row">
              <label>
                Category
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              <label>
                Price ($)
                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  placeholder="49.99"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                />
              </label>
            </div>

            <label>
              Description
              <textarea
                required
                rows="3"
                placeholder="What will students learn in this course?"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
            </label>

            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? 'Creating...' : 'Create Course'}
            </button>
          </form>
        </section>

        <section className="courses-section">
          <div className="toolbar">
            <h2>Courses ({courses.length})</h2>
            <div className="pills">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`pill ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {error && <div className="alert">{error}</div>}

          {loading ? (
            <p className="muted">Loading courses from {API}...</p>
          ) : courses.length === 0 ? (
            <div className="empty">
              No courses found yet. Add your first course using the form!
            </div>
          ) : (
            <div className="grid">
              {courses.map((course) => (
                <article key={course._id} className="card course-card">
                  <div className="course-top">
                    <span className="tag">{course.category}</span>
                    <span className="price">${Number(course.price).toFixed(2)}</span>
                  </div>
                  <h3>{course.title}</h3>
                  <p className="desc">{course.description}</p>
                  <div className="meta">
                    <span>By {course.instructorName}</span>
                    <span>{course.enrolledStudents || 0} enrolled</span>
                  </div>
                  <div className="actions">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => handleEnroll(course)}
                    >
                      + Enroll
                    </button>
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => handleDelete(course._id)}
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
