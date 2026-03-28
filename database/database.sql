--TO CREATE DATABASE
CREATE DATABASE IF NOT EXISTS fullstack_db;
USE fullstack_db;

--CREATE TABLES
CREATE TABLE auth_user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE,
    first_name VARCHAR(100),
    last_name VARCHAR(100),
    password VARCHAR(255)
);

CREATE TABLE teachers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT UNIQUE,
    university_name VARCHAR(255),
    gender VARCHAR(10),
    year_joined INT,
    FOREIGN KEY (user_id) REFERENCES auth_user(id) ON DELETE CASCADE
);

--SAMPLE DATA
INSERT INTO auth_user (email, first_name, last_name, password)
VALUES ('test@test.com','Steve','Smith','$2y$10$hashedpassword');
INSERT INTO teachers (user_id, university_name, gender, year_joined)
VALUES (1,'Waterloo University','Male',2022);