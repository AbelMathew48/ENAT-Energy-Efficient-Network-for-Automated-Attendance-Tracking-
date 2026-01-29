-- Sample data for testing
INSERT INTO users (email, name, role) VALUES
('student1@example.com', 'Student One', 'student'),
('teacher1@example.com', 'Teacher One', 'teacher'),
('admin1@example.com', 'Admin One', 'admin');

INSERT INTO attendance (user_id, date, status) VALUES
(1, '2024-01-29', 'present'),
(1, '2024-01-28', 'present'),
(1, '2024-01-27', 'absent');
