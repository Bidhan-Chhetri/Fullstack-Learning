CREATE DATABASE IF NOT EXISTS COLLEGDB;
USE COLLEGDB;

CREATE TABLE Course (
    course_id INT NOT NULL AUTO_INCREMENT,
    course_name VARCHAR(50) NOT NULL,
    course_fee DECIMAL(10, 2) DEFAULT NULL,
    PRIMARY KEY (course_id)
);

CREATE TABLE Students (
    student_id INT NOT NULL AUTO_INCREMENT,
    student_name VARCHAR(50) NOT NULL,
    student_email VARCHAR(50) DEFAULT NULL,
    student_address VARCHAR(50) DEFAULT NULL,
    PRIMARY KEY (student_id)
);

CREATE TABLE Enrollments (
    enrollment_id INT NOT NULL AUTO_INCREMENT,
    student_id INT NOT NULL,
    course_id INT NOT NULL,
    enrollment_date DATE DEFAULT NULL,
    PRIMARY KEY (enrollment_id),
    KEY fk_enrollment_student (student_id),
    KEY fk_enrollment_course (course_id),
    CONSTRAINT fk_enrollment_course FOREIGN KEY (course_id) REFERENCES Course (course_id),
    CONSTRAINT fk_enrollment_student FOREIGN KEY (student_id) REFERENCES Students (student_id)
);
