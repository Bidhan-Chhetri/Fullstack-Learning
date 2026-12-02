
CREATE DATABASE IF NOT EXISTS `COLLEGDB`;

USE `COLLEGDB`;

CREATE TABLE `Course` (
  `course_id` int NOT NULL AUTO_INCREMENT,
  `course_name` varchar(50) NOT NULL,
  `course_fee` decimal(10,2) DEFAULT NULL,
  PRIMARY KEY (`course_id`)
);
 
CREATE TABLE `Students` (
  `student_id` int NOT NULL AUTO_INCREMENT,
  `student_name` varchar(50) NOT NULL,
  `student_email` varchar(50) DEFAULT NULL,
  `student_address` varchar(50) DEFAULT NULL,
  PRIMARY KEY (`student_id`)
);

CREATE TABLE `Enrollments` (
  `enrollment_id` int NOT NULL AUTO_INCREMENT,
  `student_id` int NOT NULL,
  `course_id` int NOT NULL,
  `enrollment_date` date DEFAULT NULL,
  PRIMARY KEY (`enrollment_id`),
  KEY `fk_enrollment_student` (`student_id`),
  KEY `fk_enrollment_course` (`course_id`),
  CONSTRAINT `fk_enrollment_course` FOREIGN KEY (`course_id`) REFERENCES `Course` (`course_id`),
  CONSTRAINT `fk_enrollment_student` FOREIGN KEY (`student_id`) REFERENCES `Students` (`student_id`)
);
