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
-- Table structure for table `kommende_besoeg`
--

DROP TABLE IF EXISTS `kommende_besoeg`;
/*!40101 SET @saved_cs_client     = @@character_set_client */;
/*!50503 SET character_set_client = utf8mb4 */;
CREATE TABLE `kommende_besoeg` (
  `id` int NOT NULL AUTO_INCREMENT,
  `navn` varchar(100) NOT NULL,
  `by` varchar(50) NOT NULL,
  `stemmer` int NOT NULL DEFAULT '0',
  PRIMARY KEY (`id`),
  UNIQUE KEY `navn` (`navn`,`by`)
) ENGINE=InnoDB AUTO_INCREMENT=83 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;
/*!40101 SET character_set_client = @saved_cs_client */;

--
-- Dumping data for table `kommende_besoeg`
--

LOCK TABLES `kommende_besoeg` WRITE;
/*!40000 ALTER TABLE `kommende_besoeg` DISABLE KEYS */;
INSERT INTO `kommende_besoeg` VALUES (1,'The Living Room','Indre by',0),(2,'Café Fiol','Indre by',0),(3,'Kafferiet','Indre by',0),(4,'Apollo Bar','Indre by',1),(5,'Seks Bakery','Indre by',0),(6,'Det Vide Hus','Indre by',0),(7,'Another Aspect','Indre by',0),(8,'Segalls','Indre by',0),(9,'Kafeteria, SMK','Indre by',0),(10,'Democratic Coffee','Indre by',0),(11,'Baaden','Indre by',0),(12,'Kaffe- og vinbaren Hauser Plads','Indre by',0),(13,'Hverdagen','Vesterbro',0),(14,'Kaffeslaberasen','Vesterbro',0),(15,'Aamans Genbo, Carlsbergbyen','Vesterbro',0),(16,'Navnløs','Vesterbro',0),(17,'Props Coffee Shop','Nørrebro',0),(18,'My Corner','Nørrebro',0),(19,'Café au Leg','Nørrebro',0),(20,'Oberra','Nørrebro',0),(21,'Café Kaf','Nørrebro',0),(22,'Alis Bageri','Nørrebro',0),(23,'Et Cetera','Nørrebro',0),(24,'Lunden','Nørrebro',0),(25,'Heads Good Café','Nørrebro',0),(26,'Kølsters Café','Nørrebro',0),(27,'Selva','Nørrebro',0),(28,'Bager og Kuriosa','Østerbro',0),(29,'Jord til Bord','Østerbro',0),(30,'Gani\'s Kaffebord','Østerbro',0),(31,'Lagoni & Co.','Østerbro',0),(32,'Henckel','Frederiksberg',0),(33,'Kaffebiksen','Frederiksberg',0),(34,'Smurt','Frederiksberg',0),(35,'Auren\'s Deli','Frederiksberg',0),(36,'Den Goé Kaffebar','Frederiksberg',0),(37,'Kube','Frederiksberg',0),(38,'Engelhardt','Frederiksberg',0),(39,'Vagns','Frederiksberg',0),(40,'Svaneke Brød','Amager',0),(41,'Eriks Bageri','Amager',0),(42,'UMEUS','Amager',0),(43,'Copenhagen Coffee Lab','Amager',0),(44,'F15emten','Amager',0),(45,'Konsjos','Amager',0),(46,'Le Kaf','Amager',0),(47,'Nordisk BrødKasada','Amager',0),(48,'Locals Kaffebar, Vanløse','Ydre København',0),(49,'Essen, Brønshøj','Ydre København',0),(50,'Café Nabo, Ørestad','Ydre København',0),(51,'Kays, Ørestad','Ydre København',0),(52,'Bodenhoff','Kæder / flere lokationer',0),(53,'Rein Van Haun','Kæder / flere lokationer',0),(54,'Føtex','Kæder / flere lokationer',0),(55,'Emmerys','Kæder / flere lokationer',0),(56,'IKEA','Kæder / flere lokationer',0),(57,'Det Rene Brød, Kbh Ø eller Frederiksberg','Kæder / flere lokationer',0),(58,'Bagerdygtigt, Amager eller Valby','Kæder / flere lokationer',0),(59,'Ismejeriet, Amager eller kødbyen','Kæder / flere lokationer',0),(60,'Lynfabrikken','Århus',0),(61,'NYMA','Århus',0),(62,'Monk','Århus',0),(63,'Helenekilde Badehotel, Tisvildeleje','Sjælland',0),(64,'Bisgaard Bageri, Hillerød','Sjælland',0),(65,'R-Bakery, Hvidovre','Sjælland',0),(66,'Farumhus Konditori, Værløse eller Farum','Sjælland',0),(67,'Peter Lieps, Charlottenlund','Sjælland',0),(68,'Wild Bageri, Hornbæk','Sjælland',0),(69,'Elvis Newton, Hellerup','Sjælland',0),(70,'Det Høje Brød, Gilleleje station','Sjælland',0),(71,'The Coffee Station, Hellerup','Sjælland',0),(72,'Søly, Vedbæk','Sjælland',0),(73,'Michael H., Gentoftegade (sandwichboller)','Sjælland',0),(74,'Wiuff Bageri, Brøndby','Sjælland',0),(75,'Café Fjordliv, Roskilde','Sjælland',0),(76,'Café Sølle, Odense','Fyn',0),(77,'Grain Bakery, Odense','Fyn',0),(78,'Surdejsbageren, Aalborg','Jylland',0),(79,'Aiofe, Esbjerg','Jylland',0),(80,'Brødre Bageri, Bornholm','Øerne',0),(81,'Ø-bageren, Møn','Øerne',0),(82,'Àstaklokkan, Thorshavn','Udlandet',0);
/*!40000 ALTER TABLE `kommende_besoeg` ENABLE KEYS */;
UNLOCK TABLES;
/*!40103 SET TIME_ZONE=@OLD_TIME_ZONE */;

/*!40101 SET SQL_MODE=@OLD_SQL_MODE */;
/*!40014 SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS */;
/*!40014 SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
/*!40111 SET SQL_NOTES=@OLD_SQL_NOTES */;

-- Dump completed on 2026-12-14  9:29:27
