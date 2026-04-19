create database LoginAndRegistration;
use LoginAndRegistration;
show databases;

select * from users;

drop table users;

describe users;

SHOW TABLES;

ALTER USER 'root'@'localhost' IDENTIFIED WITH mysql_native_password BY 'MySql1234';
FLUSH PRIVILEGES;


ALTER TABLE users 
ADD COLUMN verification_token VARCHAR(255) NULL,
ADD COLUMN reset_token VARCHAR(255) NULL,
ADD COLUMN reset_token_expires DATETIME NULL;