USE ecommerce_db;

-- Insert admin user
INSERT INTO users (email, password, first_name, last_name, phone, role) VALUES
('admin@demo.com', '$2b$12$IXyzlT7GcGk7IlGz5eKBfe0PranBysyFtRxbP9pqOesDOLAc3CnAK', 'Admin', 'Demo', '+33612345678', 'admin'),
('user@demo.com', '$2b$12$UZNvAiKfL6rVdDu8tAWq6uqljeBGTYTgxOSCr8k816bLtuiKiYHf2', 'Jean', 'Dupont', '+33687654321', 'user');

-- Insert categories
INSERT INTO categories (name, slug, description, image_url) VALUES
('Électronique', 'electronique', 'Appareils électroniques et gadgets', NULL),
('Mode', 'mode', 'Vêtements et accessoires de mode', NULL),
('Maison', 'maison', 'Décoration et articles pour la maison', NULL),
('Sports', 'sports', 'Équipements et vêtements de sport', NULL);

-- Insert products
INSERT INTO products (name, slug, description, price, compare_at_price, sku, stock, category_id, image_url, is_featured, meta_title, meta_description) VALUES
('Smartphone Pro Max', 'smartphone-pro-max', 'Le smartphone ultime avec écran OLED 6.7 pouces, processeur dernier cri et appareil photo 108MP', 999.99, 1199.99, 'SPM001', 50, 1, NULL, true, 'Smartphone Pro Max - Le meilleur smartphone', 'Découvrez le Smartphone Pro Max avec son écran OLED 6.7 pouces et son appareil photo 108MP'),
('Laptop Ultra', 'laptop-ultra', 'Ordinateur portable ultra-léger avec processeur Intel Core i7, 16GB RAM et SSD 512GB', 1299.99, 1499.99, 'LU002', 30, 1, NULL, true, 'Laptop Ultra - Performance maximale', 'Ordinateur portable ultra-léger avec Intel Core i7 et 16GB RAM'),
('Casque Bluetooth Premium', 'casque-bluetooth-premium', 'Casque sans fil avec réduction de bruit active et autonomie 30h', 199.99, 249.99, 'CBP003', 100, 1, NULL, false, 'Casque Bluetooth Premium', 'Casque sans fil avec réduction de bruit active'),
('Montre Connectée', 'montre-connectee', 'Smartwatch avec suivi fitness, GPS et notifications', 299.99, 349.99, 'MC004', 75, 1, NULL, false, 'Montre Connectée - Votre assistant personnel', 'Smartwatch avec suivi fitness, GPS et notifications'),
('Tablette Pro', 'tablette-pro', 'Tablette 10.5 pouces avec stylus et clavier inclus', 499.99, 599.99, 'TP005', 40, 1, NULL, false, 'Tablette Pro - Créativité sans limites', 'Tablette 10.5 pouces avec stylus et clavier inclus'),
('Enceinte Portable', 'enceinte-portable', 'Haut-parleur Bluetooth étanche avec son 360°', 79.99, 99.99, 'EP006', 150, 1, NULL, false, 'Enceinte Portable - Musique partout', 'Haut-parleur Bluetooth étanche avec son 360°'),
('Caméra Action', 'camera-action', 'Caméra 4K waterproof avec stabilisation', 249.99, 299.99, 'CA007', 60, 1, NULL, false, 'Caméra Action 4K', 'Caméra 4K waterproof avec stabilisation'),
('Chargeur Sans Fil', 'chargeur-sans-fil', 'Chargeur rapide Qi compatible tous les smartphones', 29.99, 39.99, 'CSF008', 200, 1, NULL, false, 'Chargeur Sans Fil Rapide', 'Chargeur rapide Qi compatible tous les smartphones'),
('T-Shirt Premium', 't-shirt-premium', 'T-shirt en coton bio de haute qualité', 29.99, 39.99, 'TSP009', 200, 2, NULL, true, 'T-Shirt Premium - Coton Bio', 'T-shirt en coton bio de haute qualité'),
('Jean Slim Fit', 'jean-slim-fit', 'Jean slim fit stretch confortable', 79.99, 99.99, 'JSF010', 150, 2, NULL, true, 'Jean Slim Fit - Confort absolu', 'Jean slim fit stretch confortable'),
('Veste en Cuir', 'veste-cuir', 'Veste en cuir véritable style vintage', 199.99, 249.99, 'VC011', 50, 2, NULL, false, 'Veste en Cuir Vintage', 'Veste en cuir véritable style vintage'),
('Sneakers Urban', 'sneakers-urban', 'Baskets urbaines confortables et stylées', 89.99, 109.99, 'SU012', 120, 2, NULL, false, 'Sneakers Urban - Style et confort', 'Baskets urbaines confortables et stylées'),
('Sac à Main', 'sac-main', 'Sac à main élégant en cuir synthétique', 59.99, 79.99, 'SM013', 80, 2, NULL, false, 'Sac à Main Élégant', 'Sac à main élégant en cuir synthétique'),
('Lunettes de Soleil', 'lunettes-soleil', 'Lunettes de soleil UV400 avec monture légère', 49.99, 69.99, 'LS014', 100, 2, NULL, false, 'Lunettes de Soleil UV400', 'Lunettes de soleil UV400 avec monture légère'),
('Montre Classique', 'montre-classique', 'Montre analogique avec bracelet en cuir', 149.99, 179.99, 'MC015', 70, 2, NULL, false, 'Montre Classique Élégante', 'Montre analogique avec bracelet en cuir'),
('Canapé Design', 'canape-design', 'Canapé 3 places design moderne', 599.99, 799.99, 'CD016', 20, 3, NULL, true, 'Canapé Design Moderne', 'Canapé 3 places design moderne'),
('Table Basse', 'table-basse', 'Table basse en bois massif avec rangement', 199.99, 249.99, 'TB017', 40, 3, NULL, false, 'Table Basse en Bois', 'Table basse en bois massif avec rangement'),
('Lampe LED', 'lampe-led', 'Lampe de bureau LED ajustable', 49.99, 69.99, 'LL018', 150, 3, NULL, false, 'Lampe LED Ajustable', 'Lampe de bureau LED ajustable'),
('Tapis Salon', 'tapis-salon', 'Tapis en laine 160x230cm', 129.99, 159.99, 'TS019', 60, 3, NULL, false, 'Tapis Salon en Laine', 'Tapis en laine 160x230cm'),
('Coussin Déco', 'coussin-deco', 'Set de 4 coussins décoratifs', 39.99, 49.99, 'CD020', 200, 3, NULL, false, 'Set de Coussins Déco', 'Set de 4 coussins décoratifs'),
('Vase Céramique', 'vase-ceramique', 'Vase en céramique artisanale', 29.99, 39.99, 'VC021', 100, 3, NULL, false, 'Vase Céramique Artisanal', 'Vase en céramique artisanale'),
('Vélo de Route', 'velo-route', 'Vélo de route carbone léger', 999.99, 1299.99, 'VR022', 15, 4, NULL, true, 'Vélo de Route Carbone', 'Vélo de route carbone léger'),
('Running Shoes', 'running-shoes', 'Chaussures de course légères et amortissantes', 129.99, 159.99, 'RS023', 80, 4, NULL, false, 'Running Shoes Performance', 'Chaussures de course légères et amortissantes'),
('Sac de Sport', 'sac-sport', 'Sac de sport spacieux avec compartiments', 39.99, 49.99, 'SS024', 120, 4, NULL, false, 'Sac de Sport Spacieux', 'Sac de sport spacieux avec compartiments'),
('Haltères Ajustables', 'haltieres-ajustables', 'Set d\'haltères ajustables 2-20kg', 149.99, 199.99, 'HA025', 50, 4, NULL, false, 'Haltères Ajustables Pro', 'Set d\'haltères ajustables 2-20kg'),
('Tapis de Yoga', 'tapis-yoga', 'Tapis de yoga antidérapant 6mm', 29.99, 39.99, 'TY026', 150, 4, NULL, false, 'Tapis de Yoga Premium', 'Tapis de yoga antidérapant 6mm'),
-- Additional Electronics
('Écouteurs Bluetooth', 'ecouteurs-bluetooth', 'Écouteurs intra-auriculaires Bluetooth avec réduction de bruit', 149.99, 179.99, 'EB027', 120, 1, NULL, false, 'Écouteurs Bluetooth Premium', 'Écouteurs intra-auriculaires Bluetooth avec réduction de bruit'),
('Clavier Mécanique', 'clavier-mecanique', 'Clavier gaming mécanique RGB', 89.99, 119.99, 'KM028', 80, 1, NULL, false, 'Clavier Mécanique RGB', 'Clavier gaming mécanique RGB'),
('Souris Gaming', 'souris-gaming', 'Souris gaming sans fil avec capteur 16000 DPI', 69.99, 89.99, 'SG029', 100, 1, NULL, false, 'Souris Gaming Pro', 'Souris gaming sans fil avec capteur 16000 DPI'),
('Moniteur 27 pouces', 'moniteur-27-pouces', 'Moniteur IPS 27 pouces 144Hz', 299.99, 349.99, 'M27P030', 40, 1, NULL, false, 'Moniteur IPS 27 pouces', 'Moniteur IPS 27 pouces 144Hz'),
('Disque SSD 1TB', 'disque-ssd-1tb', 'SSD NVMe 1TB ultra-rapide', 129.99, 149.99, 'DSSD031', 90, 1, NULL, false, 'SSD NVMe 1TB', 'SSD NVMe 1TB ultra-rapide'),
('Webcam HD', 'webcam-hd', 'Webcam 1080p avec micro intégré', 49.99, 69.99, 'WHD032', 150, 1, NULL, false, 'Webcam 1080p Pro', 'Webcam 1080p avec micro intégré'),
('Micro USB', 'micro-usb', 'Micro USB pour streaming et podcast', 79.99, 99.99, 'MUSB033', 70, 1, NULL, false, 'Micro USB Studio', 'Micro USB pour streaming et podcast'),
('Routeur WiFi 6', 'routeur-wifi6', 'Routeur WiFi 6 haute vitesse', 149.99, 179.99, 'RW6034', 60, 1, NULL, false, 'Routeur WiFi 6 Pro', 'Routeur WiFi 6 haute vitesse'),
('Batterie Externe', 'batterie-externe', 'Power bank 20000mAh USB-C', 39.99, 49.99, 'BE035', 180, 1, NULL, false, 'Power Bank 20000mAh', 'Power bank 20000mAh USB-C'),
-- Additional Fashion
('Robe Été', 'robe-ete', 'Robe d\'été légère et élégante', 59.99, 79.99, 'RE036', 100, 2, NULL, false, 'Robe d\'Été Élégante', 'Robe d\'été légère et élégante'),
('Pull Molleton', 'pull-molleton', 'Pull en molleton doux et chaud', 49.99, 69.99, 'PM037', 120, 2, NULL, false, 'Pull Molleton Confort', 'Pull en molleton doux et chaud'),
('Blouse Chic', 'blouse-chic', 'Blouse élégante pour bureau', 45.99, 59.99, 'BC038', 90, 2, NULL, false, 'Blouse Chic Bureau', 'Blouse élégante pour bureau'),
('Pantalon Chino', 'pantalon-chino', 'Pantalon chino confortable', 54.99, 74.99, 'PC039', 110, 2, NULL, false, 'Pantalon Chino Style', 'Pantalon chino confortable'),
('Veste Imperméable', 'veste-impermeable', 'Veste imperméable légère', 89.99, 109.99, 'VI040', 70, 2, NULL, false, 'Veste Imperméable Pro', 'Veste imperméable légère'),
('Écharpe Laine', 'echarpe-laine', 'Écharpe en laine mérinos', 34.99, 44.99, 'EL041', 130, 2, NULL, false, 'Écharpe Laine Mérinos', 'Écharpe en laine mérinos'),
('Gants Cuir', 'gants-cuir', 'Gants en cuir avec doublure', 29.99, 39.99, 'GC042', 140, 2, NULL, false, 'Gants Cuir Premium', 'Gants en cuir avec doublure'),
('Ceinture', 'ceinture', 'Ceinture en cuir véritable', 24.99, 34.99, 'C043', 160, 2, NULL, false, 'Ceinture Cuir Classique', 'Ceinture en cuir véritable'),
('Casquette', 'casquette', 'Casquette ajustable coton', 19.99, 24.99, 'C044', 200, 2, NULL, false, 'Casquette Sport', 'Casquette ajustable coton'),
('Chaussettes Pack', 'chaussettes-pack', 'Pack de 10 paires de chaussettes', 14.99, 19.99, 'CP045', 250, 2, NULL, false, 'Pack Chaussettes', 'Pack de 10 paires de chaussettes'),
-- Additional Home
('Chaise Bureau', 'chaise-bureau', 'Chaise de bureau ergonomique', 199.99, 249.99, 'CB046', 30, 3, NULL, false, 'Chaise Bureau Ergonomique', 'Chaise de bureau ergonomique'),
('Bureau Design', 'bureau-design', 'Bureau design avec rangements', 249.99, 299.99, 'BD047', 25, 3, NULL, false, 'Bureau Design Moderne', 'Bureau design avec rangements'),
('Étagère Murale', 'etagere-murale', 'Étagère murale flottante', 39.99, 49.99, 'EM048', 80, 3, NULL, false, 'Étagère Murale Style', 'Étagère murale flottante'),
('Miroir Décoratif', 'mirodecoratif', 'Miroir rond avec cadre bois', 69.99, 89.99, 'MD049', 60, 3, NULL, false, 'Miroir Décoratif Bois', 'Miroir rond avec cadre bois'),
('Plante Artificielle', 'plante-artificielle', 'Plante artificielle pot céramique', 29.99, 39.99, 'PA050', 100, 3, NULL, false, 'Plante Artificielle Déco', 'Plante artificielle pot céramique'),
('Horloge Murale', 'horloge-murale', 'Horloge murale moderne', 44.99, 59.99, 'HM051', 90, 3, NULL, false, 'Horloge Murale Design', 'Horloge murale moderne'),
('Porte-manteau', 'porte-manteau', 'Porte-manteau mural 5 crochets', 34.99, 44.99, 'PM052', 70, 3, NULL, false, 'Porte-manteau Pratique', 'Porte-manteau mural 5 crochets'),
('Coffre Jouets', 'coffre-jouets', 'Coffre à jouets rangement', 59.99, 79.99, 'CJ053', 50, 3, NULL, false, 'Coffre Jouets Rangement', 'Coffre à jouets rangement'),
('Tapis Entrée', 'tapis-entree', 'Tapis d\'entrée antidérapant', 24.99, 34.99, 'TE054', 120, 3, NULL, false, 'Tapis Entrée Pro', 'Tapis d\'entrée antidérapant'),
('Rideaux', 'rideaux', 'Paire de rideaux occultants', 49.99, 69.99, 'R055', 80, 3, NULL, false, 'Rideaux Occultants', 'Paire de rideaux occultants'),
-- Additional Sports
('Vélo VTT', 'velo-vtt', 'Vélo tout-terrain suspension', 699.99, 899.99, 'VV056', 20, 4, NULL, false, 'Vélo VTT Pro', 'Vélo tout-terrain suspension'),
('Roller', 'roller', 'Roller ajustable adultes', 89.99, 119.99, 'R057', 60, 4, NULL, false, 'Roller Ajustables', 'Roller ajustable adultes'),
('Skateboard', 'skateboard', 'Skateboard complet professionnel', 79.99, 99.99, 'S058', 70, 4, NULL, false, 'Skateboard Pro', 'Skateboard complet professionnel'),
('Ballon Football', 'ballon-football', 'Ballon football taille 5', 24.99, 34.99, 'BF059', 150, 4, NULL, false, 'Ballon Football Pro', 'Ballon football taille 5'),
('Raquette Tennis', 'raquette-tennis', 'Raquette tennis carbone', 149.99, 199.99, 'RT060', 40, 4, NULL, false, 'Raquette Tennis Pro', 'Raquette tennis carbone'),
('Maillot Sport', 'maillot-sport', 'Maillot sport respirant', 29.99, 39.99, 'MS061', 180, 4, NULL, false, 'Maillot Sport Tech', 'Maillot sport respirant'),
('Short Sport', 'short-sport', 'Short de sport élastique', 24.99, 34.99, 'SS062', 200, 4, NULL, false, 'Short Sport Flex', 'Short de sport élastique'),
('Chaussettes Sport', 'chaussettes-sport', 'Pack chaussettes sport', 12.99, 19.99, 'CS063', 250, 4, NULL, false, 'Pack Chaussettes Sport', 'Pack chaussettes sport'),
('Gourde Isotermique', 'gourde-isotermique', 'Gourde isotermique 750ml', 19.99, 29.99, 'GI064', 200, 4, NULL, false, 'Gourde Isotermique Pro', 'Gourde isotermique 750ml'),
('Brassard Sport', 'brassard-sport', 'Brassard téléphone sport', 14.99, 19.99, 'BS065', 220, 4, NULL, false, 'Brassard Sport Phone', 'Brassard téléphone sport');

-- Insert promotions
INSERT INTO promotions (code, description, discount_type, discount_value, min_purchase, valid_from, valid_until) VALUES
('BIENVENUE10', '10% de réduction pour les nouveaux clients', 'percentage', 10, 0, NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY)),
('LIVRAISONGRAT', 'Livraison gratuite', 'fixed', 9.99, 50, NOW(), DATE_ADD(NOW(), INTERVAL 60 DAY)),
('SUMMER20', '-20% sur tout le site', 'percentage', 20, 100, NOW(), DATE_ADD(NOW(), INTERVAL 15 DAY));
