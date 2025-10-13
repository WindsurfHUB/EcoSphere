-- SQL update for plants to include direct image URLs
-- Import this file in phpMyAdmin or run: mysql -u root -p < update_plants.sql

USE `my_farm`;

-- Add image_url column if it doesn't exist
ALTER TABLE `plants`
ADD COLUMN IF NOT EXISTS `image_url` VARCHAR(1024) AFTER `image_id`;

-- Update existing plants with their image URLs
UPDATE `plants`
SET `image_url` = CASE
    WHEN `image_id` = 'morning-glory' THEN 'https://f.ptcdn.info/701/088/000/mdftdy18iuO1Eebs721-o.jpg'
    WHEN `image_id` = 'holy-basil' THEN 'https://lh3.googleusercontent.com/proxy/swJ8FhGFSBYMr4dZe21XPVn1s1B2eR6neH1142NV1fQKQHzc-Qq8NpBAHfJdLIcsoUv9OeVcxDpYPf99JtSmeepRIf-Y4hMO_-wGPNiapBOBZSvp1ViO2a9RdWwhUJPY65_cxuI'
    WHEN `image_id` = 'chilli' THEN 'https://thethaiger.com/th/wp-content/uploads/2023/10/Screenshot_26.jpg'
    WHEN `image_id` = 'cucumber' THEN 'https://www.chiataigroup.com/imgadmins/detail_photo/Detail_th_1739958972.jpg'
    WHEN `image_id` = 'long-bean' THEN 'https://morkeaw.net/wp-content/uploads/2020/07/%E0%B8%96%E0%B8%B1%E0%B9%88%E0%B8%A7%E0%B8%9D%E0%B8%B1%E0%B8%81%E0%B8%A2%E0%B8%B2%E0%B8%A7.jpg'
    WHEN `image_id` = 'lemongrass' THEN 'https://img.kapook.com/u/2016/saranya/health/food/takrai.jpg'
    ELSE 'https://picsum.photos/seed/plant-generic/200/150'
END;