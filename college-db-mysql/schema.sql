CREATE TABLE Course (
    course_id INT NOT NULL AUTO_INCREMENT,
    course_name VARCHAR(50) NOT NULL,
    course_fee DECIMAL(10, 2) DEFAULT NULL,
    PRIMARY KEY (course_id)
);
DESCRIBE Course;

CREATE TABLE Students (
    student_id INT NOT NULL AUTO_INCREMENT,
    student_name VARCHAR(50) NULL,
    student_email VARCHAR(50) NULL,
    student_address VARCHAR(50) NULL,
    PRIMARY KEY (student_id)
);
DESCRIBE Students;

CREATE TABLE Enrollments (
    enrollment_id INT NOT NULL AUTO_INCREMENT,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    PRIMARY KEY (enrollment_id),
    KEY fk_enrollment_student (student_id),
    KEY fk_enrollment_course (course_id),
    CONSTRAINT fk_enrollment_course FOREIGN KEY (course_id) REFERENCES Course (course_id),
    CONSTRAINT fk_enrollment_student FOREIGN KEY (student_id) REFERENCES Students (student_id)
);
DESCRIBE Enrollments;
SHOW TABLES;

ALTER TABLE Enrollments
ADD enrollment_date DATE DEFAULT NULL;
DESCRIBE Enrollments;

INSERT INTO Course (course_name, course_fee) VALUES
('BCA', 625000.00),
('BITM', 550000.00),
('BSC.CSIT', 650000),
('MITM', NULL),
('BBA', NULL);

-- Insert 3 rows into Students
INSERT INTO Students (student_name, student_email, student_address) VALUES
('Aarav Sharma', 'aarav@example.com', 'Butwal'),
('Sita Thapa', 'sita@example.com', 'Kathmandu'),
('Rohan Gurung', NULL, NULL);

-- Insert 3 rows into Enrollments
INSERT INTO Enrollments (student_id, course_id, enrollment_date) VALUES
(1, 1, '2026-12-01'),
(2, 2, '2026-12-05'),
(3, 3, NULL);

SELECT * FROM Students;
SELECT * FROM Course;
SELECT * FROM Enrollments;

UPDATE Students 
SET student_name="Bidhan Chhetri", student_email="bidhanchhetri@gmail.com", student_address="Butwal"
WHERE student_id=1;
SELECT * FROM Students;

SELECT * FROM Enrollments; 

DELETE FROM Enrollments  

WHERE enrollment_id=3; 

SELECT * FROM Enrollments; 