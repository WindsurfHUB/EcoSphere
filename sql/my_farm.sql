-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Oct 12, 2025 at 09:43 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `my_farm`
--

-- --------------------------------------------------------

--
-- Table structure for table `plants`
--

CREATE TABLE `plants` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `image_id` varchar(255) DEFAULT NULL,
  `image_url` varchar(1024) DEFAULT NULL,
  `light` varchar(50) DEFAULT NULL,
  `water_needs` varchar(50) DEFAULT NULL,
  `temp_min` int(11) DEFAULT NULL,
  `temp_max` int(11) DEFAULT NULL,
  `humidity_min` int(11) DEFAULT NULL,
  `humidity_max` int(11) DEFAULT NULL,
  `nutrients` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`nutrients`)),
  `funFact` text DEFAULT NULL,
  `growingTip` text DEFAULT NULL,
  `seasons` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`seasons`)),
  `created_at` datetime DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `plants`
--

INSERT INTO `plants` (`id`, `name`, `image_id`, `image_url`, `light`, `water_needs`, `temp_min`, `temp_max`, `humidity_min`, `humidity_max`, `nutrients`, `funFact`, `growingTip`, `seasons`, `created_at`) VALUES
(1, 'ผักบุ้ง', 'morning-glory', 'https://f.ptcdn.info/701/088/000/mdftdy18iuO1Eebs721-o.jpg', 'สูง', 'สูง', 20, 35, 60, 85, '[\"วิตามิน A\", \"วิตามิน C\", \"ธาตุเหล็ก\"]', 'ผักบุ้งสามารถเติบโตได้ทั้งบนบกและในน้ำ!', 'ชอบดินชุ่มน้ำและแสงแดดจัด ควรเก็บเกี่ยวตอนเช้าจะกรอบอร่อย', '[\"hot\", \"rainy\"]', '2025-10-11 20:23:45'),
(2, 'กะเพรา', 'holy-basil', 'https://lh3.googleusercontent.com/proxy/swJ8FhGFSBYMr4dZe21XPVn1s1B2eR6neH1142NV1fQKQHzc-Qq8NpBAHfJdLIcsoUv9OeVcxDpYPf99JtSmeepRIf-Y4hMO_-wGPNiapBOBZSvp1ViO2a9RdWwhUJPY65_cxuI', 'สูง', 'ปานกลาง', 20, 35, 50, 70, '[\"เบต้าแคโรทีน\", \"แคลเซียม\"]', 'ในศาสนาฮินดู กะเพราถือเป็นพืชศักดิ์สิทธิ์', 'ยิ่งเด็ดยอดบ่อยๆ ยิ่งแตกใบใหม่เยอะขึ้น ไม่ชอบน้ำขังแฉะ', '[\"hot\", \"rainy\", \"cool\"]', '2025-10-11 20:23:45'),
(3, 'พริกขี้หนู', 'chilli', 'https://thethaiger.com/th/wp-content/uploads/2023/10/Screenshot_26.jpg', 'สูง', 'ปานกลาง', 20, 35, 50, 70, '[\"วิตามิน C\", \"แคปไซซิน\"]', 'ความเผ็ดของพริกมีไว้เพื่อป้องกันไม่ให้สัตว์เลี้ยงลูกด้วยนมมากิน แต่สำหรับนกแล้วกลับไม่รู้สึกเผ็ดเลย!', 'ต้องการแสงแดดเต็มวันและดินที่ระบายน้ำได้ดี', '[\"hot\", \"cool\"]', '2025-10-11 20:23:45'),
(4, 'แตงกวา', 'cucumber', 'https://www.chiataigroup.com/imgadmins/detail_photo/Detail_th_1739958972.jpg', 'สูง', 'สูง', 18, 30, 60, 80, '[\"วิตามิน K\", \"โพแทสเซียม\"]', 'รู้หรือไม่ว่าแตงกวาจริงๆ แล้วเป็นผลไม้ ไม่ใช่ผัก!', 'ทำค้างให้ต้นเลื้อยขึ้นไปจะช่วยให้ผลสวยและไม่เน่าเสีย', '[\"rainy\", \"cool\"]', '2025-10-11 20:23:45'),
(5, 'ถั่วฝักยาว', 'long-bean', 'https://morkeaw.net/wp-content/uploads/2020/07/%E0%B8%96%E0%B8%B1%E0%B9%88%E0%B8%A7%E0%B8%9D%E0%B8%B1%E0%B8%81%E0%B8%A2%E0%B8%B2%E0%B8%A7.jpg', 'สูง', 'ปานกลาง', 20, 32, 60, 75, '[\"โปรตีน\", \"ไฟเบอร์\"]', 'ถั่วฝักยาวบางสายพันธุ์สามารถยาวได้ถึง 1 เมตรเลยทีเดียว!', 'เป็นพืชเถาเลื้อยที่ต้องการค้างให้ยึดเกาะ ควรเก็บฝักในขณะที่ยังอ่อน', '[\"rainy\", \"cool\"]', '2025-10-11 20:23:45'),
(6, 'ตะไคร้', 'lemongrass', 'https://img.kapook.com/u/2016/saranya/health/food/takrai.jpg', 'สูง', 'ปานกลาง', 22, 30, 70, 90, '[\"สารต้านอนุมูลอิสระ\"]', 'น้ำมันหอมระเหยจากตะไคร้สามารถไล่ยุงได้', 'ปลูกง่ายมาก แค่เอาเหง้าแก่ๆ ไปปักในดินชื้นๆ ก็เติบโตได้แล้ว', '[\"hot\", \"rainy\", \"cool\"]', '2025-10-11 20:23:45');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `plants`
--
ALTER TABLE `plants`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `plants`
--
ALTER TABLE `plants`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
