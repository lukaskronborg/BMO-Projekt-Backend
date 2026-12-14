-- MySQL dump 10.13  Distrib 8.0.46, for Win64 (x86_64)
--
-- Host: localhost    Database: bmo
-- ------------------------------------------------------
-- Server version	8.0.46

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!50503 SET NAMES utf8 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0 */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

--
-- Table structure for table `morgen_rutine`
--

DROP TABLE IF EXISTS `morgen_rutine`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `morgen_rutine` (
  `bageri_id` int NOT NULL,
  `sang` varchar(255) DEFAULT NULL,
  `drik` varchar(255) DEFAULT NULL,
  `gåtur` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`bageri_id`),
  CONSTRAINT `morgen_rutine_ibfk_1` FOREIGN KEY (`bageri_id`) REFERENCES `bollemedost` (`bageri_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `morgen_rutine`
--

LOCK TABLES `morgen_rutine` WRITE;
/*!40000 ALTER TABLE `morgen_rutine` DISABLE KEYS */;
INSERT INTO `morgen_rutine` VALUES (1,'Pink Moon - Nick Drake','Sort filterkaffe','Sjællandsgade og Assistens Kirkegård'),(3,'Re: Stacks - Bon Iver','Cortado','Frederiksberg Have'),(4,'A Calf Born in Winter - Khruangbin','Pour-over kaffe','Rentemestervej og Utterslev Mose'),(5,'Heartbeats - José González','Flat white','Nørrebrogade og Nørrebroparken'),(6,'Sea of Love - Cat Power','Cappuccino','Guldbergsgade og Assistens Kirkegård'),(7,'Nothing\'s Gonna Hurt You Baby - Cigarettes After Sex','Cortado','Mjølnerparken og Superkilen'),(8,'Featherstone - The Paper Kites','Pour-over kaffe','Latinerkvarteret og Graven'),(9,'Blue Ridge Mountains - Fleet Foxes','Flat white','Godsbanen og Mølleparken'),(12,'First Day of My Life - Bright Eyes','Café latte','Jægersborggade og Assistens Kirkegård'),(14,'Bloom - The Paper Kites','Cappuccino','Fælledparken'),(16,'Sunday Morning - The Velvet Underground & Nico','Varm cortado','Nordhavn og Sandkaj'),(17,'Cherry Wine (Live) - Hozier','Flat white','Østre Anlæg'),(18,'Open Season - High Highs','Espresso doppio','Møllegade og Assistens Kirkegård'),(19,'Alaska - Maggie Rogers','Cappuccino','Amagerbro og Amager Fælled'),(20,'Dreams - Fleetwood Mac','Flat white','Islands Brygge Havnepark'),(21,'Coffee - beabadoobee','Flat white','Landbohøjskolens Have'),(22,'Holocene - Bon Iver','Americano','Haraldsgade og Superkilen'),(23,'Pink + White - Frank Ocean','Flat white','Bispebjerg Kirkegård'),(24,'Holocene - Bon Iver','Cappuccino','Enghaveparken'),(25,'Riverside - Agnes Obel','Cortado','Kongens Have'),(26,'Coffee - Sylvan Esso','Cappuccino','Nørrebroparken og Stefansgade'),(27,'Banana Pancakes - Jack Johnson','Cappuccino','Kildevældsparken'),(28,'Coastline - Hollow Coves','Café latte','Amager Strandpark'),(29,'La femme d\'argent - Air','Espresso','Islands Brygge og havnefronten'),(31,'A Walk - Tycho','Stærk sort kaffe','Nørrebrogade og Assistens Kirkegård'),(32,'The Book of Love - Peter Gabriel','Cappuccino','Botanisk Have'),(33,'To Build a Home - The Cinematic Orchestra','Cortado','Den Sorte Plads og Superkilen'),(34,'To Be Alone With You - Sufjan Stevens','Cortado','Søndermarken'),(35,'Dream a Little Dream of Me - Ella Fitzgerald & Louis Armstrong','Espresso','Nyboder og Kastellet'),(36,'Tadow - Masego & FKJ','Flat white','Kødbyen og Halmtorvet'),(37,'Show Me How - Men I Trust','Flat white','Rantzausgade og Nørrebroparken'),(39,'Beyond - Leon Bridges','Americano','Nyhavn og havnefronten'),(40,'Breezeblocks - alt-J','Espresso macchiato','Østre Anlæg og Søerne'),(41,'Coffee and TV - Blur','Kaffe to-go','Fælledparken'),(43,'Misty - Ella Fitzgerald','Café latte','Sankt Peders Stræde og Rådhuspladsen'),(44,'The Only Thing - Sufjan Stevens','Cappuccino','Botanisk Have'),(46,'The Stable Song - Gregory Alan Isakov','Cortado','Latinerkvarteret og Aarhus Domkirke'),(47,'Open - Rhye','Flat white','Nordhavn og Sandkaj'),(49,'Old Pine - Ben Howard','Café latte','Fælledparken'),(50,'Like Real People Do - Hozier','Cappuccino','Kastellet og Langelinie'),(52,'Sweet Disposition - The Temper Trap','Iskaffe','Stefansgade og Jægersborggade'),(53,'Anchor - Novo Amor','Cortado','Utterslev Mose'),(54,'Home - Edward Sharpe & The Magnetic Zeros','Café latte','Frederiksberg Have og Frederiksberg Allé'),(55,'Wait - M83','Cappuccino','Bispebjerg Kirkegård og Grundtvigs Kirke'),(56,'Cherry Wine (Live) - Hozier','Flat white','Østre Anlæg'),(57,'Pink + White - Frank Ocean','Cappuccino','Landbohøjskolens Have'),(58,'Weightless - Arlo Parks','Americano','Østre Anlæg'),(59,'Sunset - The xx','Cortado','Kongens Have'),(60,'Sweet Pea - Amos Lee','Café latte','Fælledparken'),(61,'Nuvole Bianche - Ludovico Einaudi','Espresso macchiato','Søndermarken'),(62,'Better Together - Jack Johnson','Americano','Frederiksberg Have'),(65,'A Moment Apart - ODESZA','Espresso','Kastellet og Langelinie'),(67,'Lua - Bright Eyes','Cappuccino','Assistens Kirkegård og Nørrebroparken'),(68,'Heart of Gold - Neil Young','Americano','Enghaveparken'),(69,'Japanese Denim - Daniel Caesar','Matcha latte','Kongens Have og Botanisk Have'),(70,'The Breeze - Dr. Dog','Filterkaffe','Carlsberg Byen'),(71,'Get You - Daniel Caesar feat. Kali Uchis','Iskaffe','Sønder Boulevard'),(72,'Tadow - Masego & FKJ','Espresso','Ryesgade og Sortedams Sø'),(74,'Banana Pancakes - Jack Johnson','Friskpresset juice','Amager Fælled'),(76,'La Vie En Rose - Daniela Andrade','Cortado','Østre Anlæg'),(77,'Tenerife Sea - Ed Sheeran','Espresso tonic','Vesterbrogade og Søerne'),(80,'Garden Song - Phoebe Bridgers','Cappuccino','Sortedams Sø og Fælledparken'),(83,'The Sweetest Taboo - Sade','Cappuccino','Strøget og Christiansborg Slotsplads'),(84,'Mykonos - Fleet Foxes','Varm cortado','Blågårdsgade og Assistens Kirkegård'),(85,'Come On, Let\'s Go - Broadcast','Flat white','Nyhavn og Kongens Nytorv'),(86,'Pink Moon - Nick Drake','Sort filterkaffe','Sjællandsgade og Assistens Kirkegård'),(87,'Clair de Lune - Claude Debussy','Cappuccino','Kongens Have'),(88,'Golden - Harry Styles','Flat white','Amager Strandpark'),(89,'Riverside - Agnes Obel','Café latte','Nørrebroparken og Stefansgade'),(92,'The Night We Met - Lord Huron','Cappuccino','Superkilen og Mimersgade'),(93,'First Breath After Coma - Explosions in the Sky','Americano','Marselisborgskovene'),(94,'Come Away With Me - Norah Jones','Cappuccino','Christianshavns Vold'),(95,'Good Days - SZA','Matcha latte','Christianshavns Vold'),(96,'Sparks - Coldplay','Flat white','Jægersborggade og Assistens Kirkegård'),(97,'Mystery of Love - Sufjan Stevens','Chai latte','Blågårds Plads og Assistens Kirkegård'),(105,'Sweet Disposition - The Temper Trap','Café latte','Godsbanen og Aarhus Å'),(106,'Rivers and Roads - The Head and the Heart','Cortado','Amager Fælled'),(107,'La Mer - Charles Trenet','Espresso macchiato','Nyhavn og Amalienborg'),(109,'Sunset Lover - Petit Biscuit','Americano','Nørrebroparken og Superkilen'),(110,'A Moment Apart - ODESZA','Iskaffe','Aarhus Ø og havnepromenaden'),(111,'Sweet Thing - Van Morrison','Chai latte','Kongens Have'),(113,'K. - Cigarettes After Sex','Flat white','Nordhavn og Sandkaj'),(115,'Moon Song - Phoebe Bridgers','Chai latte','Landbohøjskolens Have'),(116,'The Stable Song - Gregory Alan Isakov','Cortado','Assistens Kirkegård og Jægersborggade'),(117,'Tides - The xx','Iskaffe','Utterslev Mose'),(118,'Kerala - Bonobo','Pour-over kaffe','Nordhavn og Orientkaj'),(119,'Fade Into You - Mazzy Star','Cappuccino','Søndermarken'),(120,'The Only Living Boy in New York - Simon & Garfunkel','Varm kakao','Fælledparken og Østre Anlæg'),(121,'Aruarian Dance - Nujabes','Pour-over kaffe','Christianshavns Kanal');
/*!40000 ALTER TABLE `morgen_rutine` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-14  9:29:26
