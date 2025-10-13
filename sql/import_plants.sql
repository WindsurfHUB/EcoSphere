-- SQL import for plants from the project's lib/data.js
-- Import this file in phpMyAdmin or run: mysql -u root -p < import_plants.sql

-- Ensure UTF8 for Thai text
SET NAMES utf8mb4;
SET SESSION sql_mode='';

CREATE DATABASE IF NOT EXISTS `my_farm` CHARACTER SET = 'utf8mb4' COLLATE = 'utf8mb4_unicode_ci';
USE `my_farm`;

DROP TABLE IF EXISTS `plants`;
CREATE TABLE `plants` (
  `id` INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
  `name` VARCHAR(255) NOT NULL,
  `image_id` VARCHAR(255),
  `light` VARCHAR(50),
  `water_needs` VARCHAR(50),
  `temp_min` INT,
  `temp_max` INT,
  `humidity_min` INT,
  `humidity_max` INT,
  `nutrients` JSON,
  `funFact` TEXT,
  `growingTip` TEXT,
  `seasons` JSON,
  `created_at` DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Insert plant records (converted from lib/data.js)
INSERT INTO `plants` (`name`, `image_id`, `light`, `water_needs`, `temp_min`, `temp_max`, `humidity_min`, `humidity_max`, `nutrients`, `funFact`, `growingTip`, `seasons`) VALUES
('ผักบุ้ง', 'morning-glory', 'สูง', 'สูง', 20, 35, 60, 85, JSON_ARRAY('วิตามิน A','วิตามิน C','ธาตุเหล็ก'), 'ผักบุ้งสามารถเติบโตได้ทั้งบนบกและในน้ำ!', 'ชอบดินชุ่มน้ำและแสงแดดจัด ควรเก็บเกี่ยวตอนเช้าจะกรอบอร่อย', JSON_ARRAY('hot','rainy')),
('กะเพรา', 'holy-basil', 'สูง', 'ปานกลาง', 20, 35, 50, 70, JSON_ARRAY('เบต้าแคโรทีน','แคลเซียม'), 'ในศาสนาฮินดู กะเพราถือเป็นพืชศักดิ์สิทธิ์', 'ยิ่งเด็ดยอดบ่อยๆ ยิ่งแตกใบใหม่เยอะขึ้น ไม่ชอบน้ำขังแฉะ', JSON_ARRAY('hot','rainy','cool')),
('พริกขี้หนู', 'chilli', 'สูง', 'ปานกลาง', 20, 35, 50, 70, JSON_ARRAY('วิตามิน C','แคปไซซิน'), 'ความเผ็ดของพริกมีไว้เพื่อป้องกันไม่ให้สัตว์เลี้ยงลูกด้วยนมมากิน แต่สำหรับนกแล้วกลับไม่รู้สึกเผ็ดเลย!', 'ต้องการแสงแดดเต็มวันและดินที่ระบายน้ำได้ดี', JSON_ARRAY('hot','cool')),
('แตงกวา', 'cucumber', 'สูง', 'สูง', 18, 30, 60, 80, JSON_ARRAY('วิตามิน K','โพแทสเซียม'), 'รู้หรือไม่ว่าแตงกวาจริงๆ แล้วเป็นผลไม้ ไม่ใช่ผัก!', 'ทำค้างให้ต้นเลื้อยขึ้นไปจะช่วยให้ผลสวยและไม่เน่าเสีย', JSON_ARRAY('rainy','cool')),
('ถั่วฝักยาว', 'long-bean', 'สูง', 'ปานกลาง', 20, 32, 60, 75, JSON_ARRAY('โปรตีน','ไฟเบอร์'), 'ถั่วฝักยาวบางสายพันธุ์สามารถยาวได้ถึง 1 เมตรเลยทีเดียว!', 'เป็นพืชเถาเลื้อยที่ต้องการค้างให้ยึดเกาะ ควรเก็บฝักในขณะที่ยังอ่อน', JSON_ARRAY('rainy','cool')),
('ตะไคร้', 'lemongrass', 'สูง', 'ปานกลาง', 22, 30, 70, 90, JSON_ARRAY('สารต้านอนุมูลอิสระ'), 'น้ำมันหอมระเหยจากตะไคร้สามารถไล่ยุงได้', 'ปลูกง่ายมาก แค่เอาเหง้าแก่ๆ ไปปักในดินชื้นๆ ก็เติบโตได้แล้ว', JSON_ARRAY('hot','rainy','cool'));

-- End of import file
