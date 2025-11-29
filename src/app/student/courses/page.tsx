"use client";

import { useEffect, useState } from "react";

interface Course {
  id: number;
  title: string;
  description: string;
  materialsCount: number;
  assignmentsCount: number;
}

export default function StudentCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("Не авторизован");
      setLoading(false);
      return;
    }

    fetch(`${process.env.NEXT_PUBLIC_API}/courses`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        if (!res.ok) {
          const data = await res.json();
          throw new Error(data.message || "Ошибка получения курсов");
        }
        return res.json();
      })
      .then((data: Course[]) => {
        setCourses(data);
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-4">Загрузка курсов...</p>;
  if (error) return <p className="p-4 text-red-600">{error}</p>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Мои курсы</h1>
      {courses.length === 0 && <p>Нет доступных курсов.</p>}
      <ul className="space-y-4">
        {courses.map((course) => (
          <li
            key={course.id}
            className="border p-4 rounded shadow hover:shadow-md transition cursor-pointer"
            onClick={() =>
              (window.location.href = `/student/courses/${course.id}`)
            }
          >
            <h2 className="text-xl font-semibold">{course.title}</h2>
            <p className="text-gray-600">{course.description}</p>
            <p className="text-sm text-gray-500">
              Материалов: {course.materialsCount}, Заданий: {course.assignmentsCount}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
